-- Birlikte Büyütelim: iki kişilik ortak çiçek bahçesi
-- Bu SQL'i yeni Supabase projesinin SQL Editor bölümünde bir kez çalıştırın.
-- Tarayıcı tarafında yalnızca publishable key kullanılmalıdır.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.gardens (
  id uuid primary key default gen_random_uuid(),
  invite_code text not null unique,
  p1_name text not null,
  p1_token_hash text not null,
  p2_name text,
  p2_token_hash text,
  watering_count integer not null default 0 check (watering_count between 0 and 30),
  last_watered_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.garden_waterings (
  id uuid primary key default gen_random_uuid(),
  garden_id uuid not null references public.gardens(id) on delete cascade,
  water_date date not null,
  watering_number integer not null check (watering_number between 1 and 30),
  watered_by integer not null check (watered_by in (1, 2)),
  watered_at timestamptz not null default now(),
  constraint garden_waterings_one_per_day unique (garden_id, water_date),
  constraint garden_waterings_one_per_step unique (garden_id, watering_number)
);

create index if not exists garden_waterings_garden_date_idx
  on public.garden_waterings (garden_id, water_date desc);

alter table public.gardens enable row level security;
alter table public.garden_waterings enable row level security;

-- İstemciler tablolara doğrudan erişemez; tüm işlemler aşağıdaki token doğrulamalı RPC'lerden geçer.
revoke all on table public.gardens from public, anon, authenticated;
revoke all on table public.garden_waterings from public, anon, authenticated;
grant usage on schema public to anon, authenticated;

create or replace function public.create_garden(p_name text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_code text;
  v_token text;
  v_garden public.gardens%rowtype;
begin
  if p_name is null or length(trim(p_name)) < 1 or length(trim(p_name)) > 24 then
    raise exception 'İsim 1 ile 24 karakter arasında olmalı.';
  end if;

  loop
    v_code := upper(encode(extensions.gen_random_bytes(10), 'hex'));
    exit when not exists (select 1 from public.gardens where invite_code = v_code);
  end loop;

  v_token := encode(extensions.gen_random_bytes(32), 'hex');

  insert into public.gardens (invite_code, p1_name, p1_token_hash)
  values (
    v_code,
    trim(p_name),
    encode(extensions.digest(convert_to(v_token, 'UTF8'), 'sha256'), 'hex')
  )
  returning * into v_garden;

  return jsonb_build_object(
    'invite_code', v_garden.invite_code,
    'participant_token', v_token,
    'my_slot', 1
  );
end;
$$;

create or replace function public.join_garden(p_code text, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_token text;
  v_garden public.gardens%rowtype;
begin
  if p_name is null or length(trim(p_name)) < 1 or length(trim(p_name)) > 24 then
    raise exception 'İsim 1 ile 24 karakter arasında olmalı.';
  end if;

  select * into v_garden
  from public.gardens
  where invite_code = upper(trim(p_code))
  for update;

  if not found then
    raise exception 'Bu davet koduyla bir bahçe bulunamadı.';
  end if;

  if v_garden.p2_token_hash is not null then
    raise exception 'Bu bahçede iki kişi zaten var.';
  end if;

  v_token := encode(extensions.gen_random_bytes(32), 'hex');

  update public.gardens
  set p2_name = trim(p_name),
      p2_token_hash = encode(extensions.digest(convert_to(v_token, 'UTF8'), 'sha256'), 'hex')
  where id = v_garden.id;

  return jsonb_build_object(
    'invite_code', v_garden.invite_code,
    'participant_token', v_token,
    'my_slot', 2
  );
end;
$$;

create or replace function public.get_garden(p_code text, p_token text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_garden public.gardens%rowtype;
  v_hash text;
  v_slot integer;
  v_today date;
  v_next_slot integer;
  v_waterings jsonb;
begin
  if p_token is null or length(p_token) < 32 then
    raise exception 'Bahçe oturumu geçersiz.';
  end if;

  v_hash := encode(extensions.digest(convert_to(p_token, 'UTF8'), 'sha256'), 'hex');

  select * into v_garden
  from public.gardens
  where invite_code = upper(trim(p_code));

  if not found then
    raise exception 'Bahçe bulunamadı.';
  end if;

  if v_hash = v_garden.p1_token_hash then
    v_slot := 1;
  elsif v_garden.p2_token_hash is not null and v_hash = v_garden.p2_token_hash then
    v_slot := 2;
  else
    raise exception 'Bu bahçeye erişim iznin yok.';
  end if;

  v_today := (now() at time zone 'Europe/Istanbul')::date;
  v_next_slot := case
    when v_garden.watering_count >= 30 then null
    when mod(v_garden.watering_count, 2) = 0 then 1
    else 2
  end;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'water_date', w.water_date,
        'watering_number', w.watering_number,
        'watered_by', w.watered_by,
        'watered_at', w.watered_at
      ) order by w.watering_number
    ),
    '[]'::jsonb
  )
  into v_waterings
  from public.garden_waterings w
  where w.garden_id = v_garden.id;

  return jsonb_build_object(
    'id', v_garden.id,
    'invite_code', v_garden.invite_code,
    'p1_name', v_garden.p1_name,
    'p2_name', v_garden.p2_name,
    'watering_count', v_garden.watering_count,
    'last_watered_date', v_garden.last_watered_date,
    'today', v_today,
    'today_watered', v_garden.last_watered_date = v_today,
    'my_slot', v_slot,
    'next_slot', v_next_slot,
    'is_complete', v_garden.watering_count >= 30,
    'waterings', v_waterings
  );
end;
$$;

create or replace function public.water_garden(p_code text, p_token text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_garden public.gardens%rowtype;
  v_hash text;
  v_slot integer;
  v_expected_slot integer;
  v_today date;
  v_new_count integer;
begin
  if p_token is null or length(p_token) < 32 then
    raise exception 'Bahçe oturumu geçersiz.';
  end if;

  v_hash := encode(extensions.digest(convert_to(p_token, 'UTF8'), 'sha256'), 'hex');

  select * into v_garden
  from public.gardens
  where invite_code = upper(trim(p_code))
  for update;

  if not found then
    raise exception 'Bahçe bulunamadı.';
  end if;

  if v_hash = v_garden.p1_token_hash then
    v_slot := 1;
  elsif v_garden.p2_token_hash is not null and v_hash = v_garden.p2_token_hash then
    v_slot := 2;
  else
    raise exception 'Bu bahçeye erişim iznin yok.';
  end if;

  if v_garden.watering_count >= 30 then
    raise exception 'Çiçeğiniz zaten tamamen açtı.';
  end if;

  v_today := (now() at time zone 'Europe/Istanbul')::date;

  if v_garden.last_watered_date = v_today then
    raise exception 'Bugün sulama yapıldı. Yeni sulama hakkı yarın açılacak.';
  end if;

  v_expected_slot := case when mod(v_garden.watering_count, 2) = 0 then 1 else 2 end;

  if v_expected_slot = 2 and v_garden.p2_token_hash is null then
    raise exception 'Önce davet ettiğin kişi bahçeye katılmalı.';
  end if;

  if v_slot <> v_expected_slot then
    raise exception 'Bugün sulama sırası diğer kişide.';
  end if;

  v_new_count := v_garden.watering_count + 1;

  insert into public.garden_waterings (garden_id, water_date, watering_number, watered_by)
  values (v_garden.id, v_today, v_new_count, v_slot);

  update public.gardens
  set watering_count = v_new_count,
      last_watered_date = v_today
  where id = v_garden.id;

  return public.get_garden(p_code, p_token);
end;
$$;

-- Varsayılan PUBLIC fonksiyon izinlerini kapat ve yalnızca uygulamanın anonim/oturumlu rolüne aç.
revoke all on function public.create_garden(text) from public, anon, authenticated;
revoke all on function public.join_garden(text, text) from public, anon, authenticated;
revoke all on function public.get_garden(text, text) from public, anon, authenticated;
revoke all on function public.water_garden(text, text) from public, anon, authenticated;

grant execute on function public.create_garden(text) to anon, authenticated;
grant execute on function public.join_garden(text, text) to anon, authenticated;
grant execute on function public.get_garden(text, text) to anon, authenticated;
grant execute on function public.water_garden(text, text) to anon, authenticated;

notify pgrst, 'reload schema';