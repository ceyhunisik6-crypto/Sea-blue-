import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/+esm";

const CONFIG = window.CICEK_CONFIG || {};
const configured = Boolean(CONFIG.supabaseUrl && CONFIG.supabasePublishableKey);
const supabase = configured ? createClient(CONFIG.supabaseUrl, CONFIG.supabasePublishableKey) : null;
const screen = document.querySelector("#screen");

let currentGarden = null;
let currentSession = null;
let message = "";
let messageType = "error";
let pollTimer = null;

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function showMessage(text, type = "error") {
  message = text;
  messageType = type;
  const node = document.querySelector("#notice");
  if (node) {
    node.textContent = text;
    node.className = "notice" + (type === "success" ? " success" : "");
    node.hidden = false;
  }
}

function clearMessage() {
  message = "";
  const node = document.querySelector("#notice");
  if (node) node.hidden = true;
}

function setupNote() {
  return `<div class="setup-note">Bu bahçenin iki telefonda ortak çalışması için önce Supabase bağlantısı kurulmalı. GitHub deposundaki <b>cicek-ortak-bahce/config.js</b> dosyasına proje URL'i ve publishable key eklendiğinde sulama kayıtları çevrimiçi senkronize olur.</div>`;
}

function renderLoading(text = "Bahçen hazırlanıyor…") {
  screen.innerHTML = `<div class="loading-card"><span class="loading-flower">✿</span><p>${escapeHtml(text)}</p></div>`;
}

function renderGate(open = false, inviteCode = "") {
  screen.innerHTML = `
    <section class="panel gate-panel center">
      <p class="eyebrow">küçük bir ortak hikâye</p>
      <h1>Birlikte büyüyen<br>bir çiçek. 🌱</h1>
      <p class="lead">Bir gün sen, ertesi gün sevdiğin kişi… Her sulamada biraz daha büyüyen tek bir çiçek.</p>
      <div class="gate-scene">
        <span class="gate-sun"></span><span class="gate-cloud">☁</span>
        <div class="gate-path"></div><div class="gate-flowers">✿　✿　✿</div>
        <div class="gate-open-text">Sizin küçük bahçeniz burada…</div>
        <div class="gate ${open ? "open" : ""}" aria-hidden="true">
          <div class="gate-leaf left"><i class="gate-cross one"></i><i class="gate-cross two"></i><i class="gate-handle"></i></div>
          <div class="gate-leaf right"><i class="gate-cross one"></i><i class="gate-cross two"></i><i class="gate-handle"></i></div>
        </div>
      </div>
      ${open ? `
        <p class="lead">${inviteCode ? "Sana bir bahçe daveti geldi. İsmini yazıp bu ortak bahçeye katıl." : "Kapı açıldı. Kendi bahçeni kur ve davet bağlantısını diğer kişiye gönder."}</p>
        <div class="actions">
          <button class="primary" data-action="${inviteCode ? "go-join" : "go-create"}">${inviteCode ? "Bahçeye Katıl" : "Bahçeyi Kur"} <span>→</span></button>
        </div>
      ` : inviteCode ? `
        <button class="primary" data-action="open-gate">Davetini aç <span>→</span></button>
      ` : `
        <div class="actions">
          <button class="primary" data-action="go-create">Yeni bahçe oluştur <span>✿</span></button>
          <button class="secondary" data-action="open-gate">Bahçe kapısını aç <span>→</span></button>
        </div>
      `}
      ${!configured ? setupNote() : ""}
      <div id="notice" class="notice" hidden></div>
    </section>`;
}

function renderCreateForm() {
  screen.innerHTML = `
    <section class="panel form-panel center">
      <p class="eyebrow">yeni bir başlangıç</p>
      <h2>Bahçeyi birlikte kuralım.</h2>
      <p class="lead">Önce kendi ismini yaz. Bahçen kurulduğunda arkadaşına gönderebileceğin özel bir bağlantı vereceğiz.</p>
      <form id="create-form">
        <label class="field"><span>Senin adın</span><input id="create-name" name="name" maxlength="24" placeholder="Örn. Ceyhun" autocomplete="nickname" required /></label>
        <button class="primary" type="submit" ${configured ? "" : "disabled"}>Bahçemi oluştur <span>✿</span></button>
      </form>
      ${!configured ? setupNote() : ""}
      <div id="notice" class="notice" hidden></div>
      <button class="quiet-button" data-action="back-gate">← Kapıya dön</button>
    </section>`;
}

function renderJoinForm(code) {
  screen.innerHTML = `
    <section class="panel form-panel center">
      <p class="eyebrow">sana bir davet geldi</p>
      <div class="complete-mark">✿</div>
      <h2>Bu çiçek artık ikinizin.</h2>
      <p class="lead">Bahçe kodu <b>${escapeHtml(code)}</b>. İsmini yaz, arkadaşının kurduğu bahçeye katıl.</p>
      <form id="join-form" data-code="${escapeHtml(code)}">
        <label class="field"><span>Senin adın</span><input id="join-name" name="name" maxlength="24" placeholder="Adını yaz" autocomplete="nickname" required /></label>
        <button class="primary" type="submit" ${configured ? "" : "disabled"}>Bahçeye katıl <span>→</span></button>
      </form>
      ${!configured ? setupNote() : ""}
      <div id="notice" class="notice" hidden></div>
    </section>`;
}

function flowerSvg(count) {
  const progress = Math.max(0, Math.min(30, Number(count) || 0));
  const stemHeight = 14 + progress * 4.15;
  const top = 220 - stemHeight;
  const open = progress >= 30;
  const bud = progress >= 18;
  const leaves = progress >= 5;
  const leafY = 220 - stemHeight * 0.56;
  const petals = open ? 10 : progress >= 25 ? 8 : progress >= 22 ? 5 : 0;
  const petalMarkup = Array.from({ length: petals }, (_, i) => {
    const angle = i * (360 / Math.max(1, petals));
    return `<ellipse cx="0" cy="-22" rx="${open ? 9 : 7}" ry="${open ? 21 : 15}" transform="rotate(${angle})" fill="${i % 2 ? "#fffdf3" : "#fff8df"}" stroke="#e6dcae" stroke-width="1.2"/>`;
  }).join("");
  const bloom = open
    ? `<g transform="translate(120,${top})">${petalMarkup}<circle r="11" fill="#f3c94f" stroke="#d8a936" stroke-width="2"/><circle r="3.5" fill="#fff4c8"/></g>`
    : bud
      ? `<g transform="translate(120,${top})"><ellipse cx="0" cy="-6" rx="9" ry="15" fill="#e6b94c" stroke="#c99536" stroke-width="2"/><path d="M-5 4 Q0 -1 5 4" fill="none" stroke="#74966e" stroke-width="3"/></g>`
      : progress > 0
        ? `<g transform="translate(120,${top})"><ellipse cx="0" cy="-3" rx="5" ry="8" fill="#8db27b"/><path d="M0 3 L0 9" stroke="#6d9669" stroke-width="3"/></g>`
        : "";
  return `
  <svg class="flower-svg" viewBox="0 0 240 270" role="img" aria-label="Çiçeğin ${progress}. gün büyüme aşaması">
    <ellipse cx="120" cy="226" rx="76" ry="9" fill="#b6c2a5" opacity=".34"/>
    <path d="M80 224 L91 260 Q120 270 149 260 L160 224 Z" fill="#c98670" stroke="#ae715e" stroke-width="3"/>
    <path d="M77 221 Q120 229 163 221 L160 232 Q120 240 80 232 Z" fill="#e0a08a"/>
    <path d="M120 222 Q120 ${top + 22} 120 ${top + 5}" stroke="#5f9367" stroke-width="7" stroke-linecap="round" fill="none"/>
    ${leaves ? `<path d="M119 ${leafY} Q85 ${leafY - 28} 72 ${leafY - 8} Q84 ${leafY + 18} 119 ${leafY}" fill="#83ad78" stroke="#5f9367" stroke-width="2"/><path d="M121 ${leafY + 23} Q154 ${leafY - 3} 169 ${leafY + 17} Q156 ${leafY + 43} 121 ${leafY + 23}" fill="#90b77d" stroke="#5f9367" stroke-width="2"/>` : ""}
    ${bloom}
    ${progress === 0 ? `<ellipse cx="120" cy="219" rx="9" ry="4" fill="#a88853"/><path d="M120 216 Q112 204 106 211 Q112 219 120 216" fill="#91b17c"/>` : ""}
  </svg>`;
}

function renderGarden(data) {
  currentGarden = data;
  const count = Math.min(30, Number(data.watering_count || 0));
  const first = data.p1_name || "Birinci kişi";
  const second = data.p2_name || "Davet bekleniyor";
  const todayWatered = Boolean(data.today_watered);
  const nextSlot = data.next_slot;
  const nextName = nextSlot === 1 ? first : nextSlot === 2 ? second : "Çiçek açtı";
  const myTurn = nextSlot === data.my_slot;
  const canWater = configured && !data.is_complete && !todayWatered && myTurn && (nextSlot !== 2 || Boolean(data.p2_name));
  const actionText = data.is_complete
    ? "30 günlük emek tamamlandı. Çiçeğiniz tamamen açtı! 💗"
    : todayWatered
      ? "Bugünün sulaması tamamlandı. Yarın tekrar buluşun."
      : !data.p2_name && nextSlot === 2
        ? "Davet ettiğin kişinin bahçeye katılması bekleniyor."
        : myTurn
          ? "Bugün sıra sende. Çiçeğin biraz su bekliyor."
          : "Bugün sıra arkadaşında. Sulama hakkı onda.";
  const history = Array.isArray(data.waterings) ? [...data.waterings].reverse() : [];
  const inviteUrl = new URL(window.location.href);
  inviteUrl.searchParams.set("bahce", data.invite_code);
  inviteUrl.hash = "";
  screen.innerHTML = `
    <section class="panel garden-panel">
      <div class="garden-head">
        <div><p class="eyebrow">sizin ortak bahçeniz</p><h2>${data.is_complete ? "Başardınız!" : "Her gün biraz daha."}</h2></div>
        <span class="garden-code">#${escapeHtml(data.invite_code)}</span>
      </div>
      <div class="member-chips">
        <span class="member-chip">🌿 ${escapeHtml(first)} ${data.my_slot === 1 ? "· sen" : ""}</span>
        <span class="member-chip">${data.p2_name ? "🌱 " + escapeHtml(second) + (data.my_slot === 2 ? " · sen" : "") : "✉️ ikinci kişi bekleniyor"}</span>
      </div>
      <div class="flower-stage">${flowerSvg(count)}</div>
      <div class="progress-wrap">
        <div class="progress-meta"><span>Çiçeğin büyümesi</span><strong>${count} / 30 sulama</strong></div>
        <div class="progress-track"><div class="progress-fill" style="width:${count / 30 * 100}%"></div></div>
      </div>
      <div class="status-card">
        <div class="status-item"><span>Sıradaki sulama</span><strong>${escapeHtml(nextName)}</strong></div>
        <div class="status-item"><span>Senin sıran</span><strong>${data.my_slot === 1 ? "1. kişi" : "2. kişi"}</strong></div>
      </div>
      <div class="action-box">
        <p>${escapeHtml(actionText)}</p>
        <button class="primary" data-action="water" ${canWater ? "" : "disabled"}>${data.is_complete ? "🌸 Çiçek açtı" : todayWatered ? "✓ Bugün sulandı" : "💧 Çiçeği sula"}</button>
      </div>
      ${!data.p2_name ? `
        <h3 class="section-title">Arkadaşını davet et</h3>
        <p class="lead" style="margin:0 0 10px;font-size:12px">Bu bağlantıyı yalnızca birlikte büyüteceğiniz kişiye gönder. İkinci kişi katılınca sırayla sulamaya başlayabilirsiniz.</p>
        <div class="share-row"><input id="invite-link" readonly value="${escapeHtml(inviteUrl.toString())}" /><button class="secondary" data-action="copy-invite">Bağlantıyı kopyala</button></div>
      ` : `
        <div class="share-row"><input id="invite-link" readonly value="${escapeHtml(inviteUrl.toString())}" /><button class="secondary" data-action="copy-invite">Davet bağlantısını kopyala</button></div>
      `}
      <h3 class="section-title">Sulama günlüğü</h3>
      <div class="history">
        ${history.length ? history.map((item) => {
          const name = Number(item.watered_by) === 1 ? first : second;
          const date = item.water_date ? new Date(item.water_date + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) : "";
          return `<div class="history-row"><span><strong>Gün ${item.watering_number}</strong> · ${escapeHtml(name)}</span><span>${escapeHtml(date)}</span></div>`;
        }).join("") : `<p class="empty-history">İlk sulamayı yaptığınızda burada görünecek.</p>`}
      </div>
      <div class="connection-line"><span class="live-dot"></span> kayıtlar çevrimiçi eşitleniyor</div>
      <div class="center" style="margin-top:18px"><button class="quiet-button" data-action="leave">Bu bahçeden çık</button></div>
      <div id="notice" class="notice" ${message ? "" : "hidden"}>${escapeHtml(message)}</div>
    </section>`;
}

function getSession(code) {
  try { return JSON.parse(localStorage.getItem("cicek_session_" + code) || "null"); }
  catch { return null; }
}

function saveSession(session) {
  localStorage.setItem("cicek_session_" + session.code, JSON.stringify(session));
  localStorage.setItem("cicek_last_code", session.code);
}

function clearSession() {
  if (currentSession?.code) localStorage.removeItem("cicek_session_" + currentSession.code);
  localStorage.removeItem("cicek_last_code");
  currentSession = null;
  currentGarden = null;
  stopPolling();
}

function startPolling() {
  stopPolling();
  pollTimer = window.setInterval(refreshGarden, 12000);
}
function stopPolling() {
  if (pollTimer) window.clearInterval(pollTimer);
  pollTimer = null;
}

async function refreshGarden() {
  if (!currentSession || !supabase) return;
  try {
    const { data, error } = await supabase.rpc("get_garden", {
      p_code: currentSession.code,
      p_token: currentSession.token
    });
    if (error) throw error;
    message = "";
    renderGarden(data);
  } catch (error) {
    showMessage(error.message || "Bahçe bilgileri yenilenemedi.");
  }
}

async function enterGarden(session) {
  if (!configured) {
    renderGate(false, "");
    showMessage("Önce config.js dosyasına Supabase bağlantısı eklenmeli.");
    return;
  }
  currentSession = session;
  renderLoading("Ortak çiçeğiniz bulunuyor…");
  try {
    const { data, error } = await supabase.rpc("get_garden", {
      p_code: session.code,
      p_token: session.token
    });
    if (error) throw error;
    message = "";
    renderGarden(data);
    startPolling();
  } catch (error) {
    clearSession();
    renderGate(false, "");
    showMessage(error.message || "Bahçe açılamadı. Davet bağlantısını kontrol edin.");
  }
}

async function createGarden(name) {
  if (!configured) return;
  renderLoading("Bahçeniz kuruluyor…");
  try {
    const { data, error } = await supabase.rpc("create_garden", { p_name: name });
    if (error) throw error;
    const session = { code: data.invite_code, token: data.participant_token, slot: 1 };
    saveSession(session);
    const url = new URL(window.location.href);
    url.searchParams.set("bahce", session.code);
    window.history.replaceState({}, "", url.toString());
    await enterGarden(session);
  } catch (error) {
    renderCreateForm();
    showMessage(error.message || "Bahçe oluşturulamadı. Tekrar deneyin.");
  }
}

async function joinGarden(code, name) {
  if (!configured) return;
  renderLoading("Arkadaşının bahçesine katılıyorsun…");
  try {
    const { data, error } = await supabase.rpc("join_garden", {
      p_code: code,
      p_name: name
    });
    if (error) throw error;
    const session = { code: data.invite_code, token: data.participant_token, slot: 2 };
    saveSession(session);
    await enterGarden(session);
  } catch (error) {
    renderJoinForm(code);
    showMessage(error.message || "Bahçeye katılınamadı. Bağlantıyı kontrol edin.");
  }
}

async function waterGarden() {
  if (!currentSession || !currentGarden || !configured) return;
  const button = document.querySelector('[data-action="water"]');
  if (button) { button.disabled = true; button.textContent = "Sulama kaydediliyor…"; }
  try {
    const { data, error } = await supabase.rpc("water_garden", {
      p_code: currentSession.code,
      p_token: currentSession.token
    });
    if (error) throw error;
    message = "Sulama kaydedildi. Çiçeğiniz bir adım daha büyüdü! 🌱";
    renderGarden(data);
    showMessage(message, "success");
  } catch (error) {
    await refreshGarden();
    showMessage(error.message || "Sulama kaydedilemedi. Bağlantını kontrol et.");
  }
}

async function copyInvite() {
  const input = document.querySelector("#invite-link");
  const value = input?.value;
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    showMessage("Davet bağlantısı kopyalandı. Arkadaşına gönderebilirsin. 💌", "success");
  } catch {
    input.focus(); input.select();
    showMessage("Bağlantı seçildi. Kopyalamak için üzerine basılı tut.", "success");
  }
}

document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "open-gate") {
    const code = new URLSearchParams(location.search).get("bahce");
    renderGate(true, code || "");
  } else if (action === "go-create") {
    if (!configured) { showMessage("Supabase bağlantısı henüz kurulmadı."); return; }
    renderCreateForm();
  } else if (action === "go-join") {
    const code = new URLSearchParams(location.search).get("bahce");
    renderJoinForm(code || "");
  } else if (action === "back-gate") {
    renderGate(false, "");
  } else if (action === "water") {
    await waterGarden();
  } else if (action === "copy-invite") {
    await copyInvite();
  } else if (action === "leave") {
    clearSession();
    const url = new URL(location.href);
    url.searchParams.delete("bahce");
    history.replaceState({}, "", url.toString());
    renderGate(false, "");
  }
});

document.addEventListener("submit", async (event) => {
  if (event.target.id === "create-form") {
    event.preventDefault();
    const name = document.querySelector("#create-name")?.value.trim();
    if (!name) return;
    if (name.length > 24) { showMessage("İsim en fazla 24 karakter olabilir."); return; }
    await createGarden(name);
  }
  if (event.target.id === "join-form") {
    event.preventDefault();
    const code = event.target.dataset.code;
    const name = document.querySelector("#join-name")?.value.trim();
    if (!name) return;
    if (name.length > 24) { showMessage("İsim en fazla 24 karakter olabilir."); return; }
    await joinGarden(code, name);
  }
});

window.addEventListener("focus", refreshGarden);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshGarden();
});

async function boot() {
  if (!configured) {
    const invite = new URLSearchParams(location.search).get("bahce");
    renderGate(false, invite || "");
    return;
  }
  const params = new URLSearchParams(location.search);
  const invite = params.get("bahce");

  // Only a garden-specific URL may restore a garden session.
  // The public root URL always opens a clean landing page, even on a device
  // that previously used another garden.
  if (invite) {
    const saved = getSession(invite);
    if (saved?.token) {
      await enterGarden(saved);
      return;
    }
    renderGate(false, invite);
    return;
  }

  renderGate(false, "");
}
boot();