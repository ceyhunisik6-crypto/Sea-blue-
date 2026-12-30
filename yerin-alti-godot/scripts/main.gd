extends Control

const ACCENT := Color("#c72d38")
const GOLD := Color("#d8b45e")
const PANEL := Color("#15151c")
const PANEL_ALT := Color("#202027")
const TEXT := Color("#eee9e7")
const MUTED := Color("#aaa6aa")

var screen := "home"
var team_tab := "members"
var developments_tab := "intel"
var story_feedback := ""
var player_name_input: LineEdit
var surname_input: LineEdit
var past_input: OptionButton
var skill_input: OptionButton
var scroll_content: VBoxContainer
var resources_bar: HBoxContainer
var nav_buttons: Dictionary = {}

func _ready() -> void:
	GameState.changed.connect(_on_state_changed)
	GameState.notification_added.connect(_on_notification)
	_build_shell()
	_render()

func _build_shell() -> void:
	var bg := ColorRect.new()
	bg.color = Color("#08090d")
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)

	var glow := ColorRect.new()
	glow.color = Color(0.38, 0.025, 0.045, 0.12)
	glow.position = Vector2(0, 0)
	glow.size = Vector2(720, 250)
	glow.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(glow)

	var safe := MarginContainer.new()
	safe.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	safe.add_theme_constant_override("margin_left", 22)
	safe.add_theme_constant_override("margin_right", 22)
	safe.add_theme_constant_override("margin_top", 22)
	safe.add_theme_constant_override("margin_bottom", 18)
	add_child(safe)

	var root := VBoxContainer.new()
	root.add_theme_constant_override("separation", 12)
	safe.add_child(root)

	var header := HBoxContainer.new()
	header.alignment = BoxContainer.ALIGNMENT_CENTER
	root.add_child(header)

	var brand := Label.new()
	brand.text = "YERİN ALTI"
	brand.add_theme_font_size_override("font_size", 27)
	brand.add_theme_color_override("font_color", TEXT)
	brand.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	header.add_child(brand)

	var season_label := Label.new()
	season_label.text = "İSTANBUL  •  SEZON 1"
	season_label.add_theme_font_size_override("font_size", 11)
	season_label.add_theme_color_override("font_color", ACCENT)
	season_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	header.add_child(season_label)

	resources_bar = HBoxContainer.new()
	resources_bar.add_theme_constant_override("separation", 7)
	root.add_child(resources_bar)

	var separator := ColorRect.new()
	separator.color = Color("#53252b")
	separator.custom_minimum_size.y = 2
	root.add_child(separator)

	var scroll := ScrollContainer.new()
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	root.add_child(scroll)

	scroll_content = VBoxContainer.new()
	scroll_content.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	scroll_content.add_theme_constant_override("separation", 13)
	scroll.add_child(scroll_content)

	var bottom_line := ColorRect.new()
	bottom_line.color = Color("#3c2529")
	bottom_line.custom_minimum_size.y = 1
	root.add_child(bottom_line)

	var nav := HBoxContainer.new()
	nav.add_theme_constant_override("separation", 5)
	root.add_child(nav)
	var entries := [
		["home","⌂","Ana Sayfa"],
		["map","◎","Harita"],
		["team","♟","Ekip"],
		["companies","▦","Şirketler"],
		["developments","◉","Gelişmeler"]
	]
	for entry in entries:
		var b := Button.new()
		b.text = entry[1]+"\n"+entry[2]
		b.custom_minimum_size = Vector2(0, 64)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.add_theme_font_size_override("font_size", 12)
		b.add_theme_color_override("font_color", MUTED)
		b.flat = true
		b.pressed.connect(func(): _set_screen(entry[0]))
		nav.add_child(b)
		nav_buttons[entry[0]]=b

func _panel_style(bg: Color = PANEL, border: Color = Color("#38343a"), width := 1) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = border
	s.set_border_width_all(width)
	s.set_corner_radius_all(11)
	s.content_margin_left = 14
	s.content_margin_right = 14
	s.content_margin_top = 12
	s.content_margin_bottom = 12
	return s

func _button_style(primary := false) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = Color("#701d27") if primary else PANEL_ALT
	s.border_color = ACCENT if primary else Color("#504b53")
	s.set_border_width_all(2 if primary else 1)
	s.set_corner_radius_all(9)
	s.content_margin_left = 12
	s.content_margin_right = 12
	s.content_margin_top = 8
	s.content_margin_bottom = 8
	return s

func _button(label: String, callback: Callable, primary := false, min_height := 52) -> Button:
	var b := Button.new()
	b.text = label
	b.custom_minimum_size = Vector2(0, min_height)
	b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b.add_theme_font_size_override("font_size", 15)
	b.add_theme_color_override("font_color", TEXT)
	b.add_theme_stylebox_override("normal", _button_style(primary))
	var hover := _button_style(primary)
	hover.bg_color = Color("#8d2632") if primary else Color("#2a2931")
	b.add_theme_stylebox_override("hover", hover)
	b.add_theme_stylebox_override("pressed", _button_style(true))
	b.pressed.connect(callback)
	return b

func _label(text: String, size := 15, color := TEXT, bold := false) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_shadow_color", Color("#000000"))
	l.add_theme_constant_override("shadow_offset_x", 1)
	l.add_theme_constant_override("shadow_offset_y", 1)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	if bold: l.add_theme_color_override("font_color", Color("#fff6f4"))
	return l

func _card(title: String, subtitle := "") -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", _panel_style())
	var box := VBoxContainer.new()
	box.add_theme_constant_override("separation", 7)
	p.add_child(box)
	box.add_child(_label(title, 17, GOLD, true))
	if not subtitle.is_empty():
		box.add_child(_label(subtitle, 13, MUTED))
	return p

func _card_body(card: PanelContainer) -> VBoxContainer:
	return card.get_child(0) as VBoxContainer

func _clear() -> void:
	for child in scroll_content.get_children():
		child.queue_free()

func _refresh_resources() -> void:
	for child in resources_bar.get_children():
		child.queue_free()
	var items := [
		["▣  NAKİT","₺"+_format_money(int(GameState.data.get("cash",0)))],
		["★  İTİBAR",str(GameState.data.get("reputation",0))+"/100"],
		["⬟  ŞÜPHE",str(GameState.data.get("suspicion",0))+"%"]
	]
	for item in items:
		var p := PanelContainer.new()
		p.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		p.add_theme_stylebox_override("panel",_panel_style(Color("#17171d"),Color("#39343b"),1))
		var v := VBoxContainer.new()
		v.add_theme_constant_override("separation",2)
		v.add_child(_label(item[0],10,MUTED))
		v.add_child(_label(item[1],15,TEXT,true))
		p.add_child(v)
		resources_bar.add_child(p)

func _format_money(value: int) -> String:
	var s := str(value)
	var out := ""
	var counter := 0
	for i in range(s.length()-1,-1,-1):
		out=s[i]+out
		counter+=1
		if counter%3==0 and i>0: out="."+out
	return out

func _set_screen(next_screen: String) -> void:
	screen=next_screen
	_render()

func _on_state_changed() -> void:
	_refresh_resources()
	if is_inside_tree():
		_render()

func _on_notification(text: String) -> void:
	story_feedback=text
	if is_inside_tree():
		_render()

func _render() -> void:
	if scroll_content==null: return
	_refresh_resources()
	for key in nav_buttons:
		var b: Button=nav_buttons[key]
		b.add_theme_color_override("font_color",ACCENT if key==screen else MUTED)
	_clear()
	match screen:
		"home": _render_home()
		"create": _render_character_creation()
		"story": _render_story()
		"map": _render_map()
		"team": _render_team()
		"companies": _render_companies()
		"developments": _render_developments()
		"relations": _render_relations()
		"operations": _render_operations()
		"history": _render_history()
		_: _render_home()

func _render_home() -> void:
	var cover := TextureRect.new()
	cover.custom_minimum_size=Vector2(0,390)
	cover.size_flags_horizontal=Control.SIZE_EXPAND_FILL
	cover.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	cover.stretch_mode=TextureRect.STRETCH_KEEP_ASPECT_COVERED
	if ResourceLoader.exists("res://assets/yerin_alti_cover.jpg"):
		cover.texture=load("res://assets/yerin_alti_cover.jpg")
	else:
		cover.texture=load("res://assets/cover_placeholder.svg")
	scroll_content.add_child(cover)

	var slogan := _label("GÜÇ  •  İSTİHBARAT  •  YERALTI  •  İHANET",12,ACCENT,true)
	slogan.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER
	scroll_content.add_child(slogan)
	if not GameState.has_career():
		scroll_content.add_child(_label("Şehir kimseyi beklemez.",22,TEXT,true))
		scroll_content.add_child(_label("Bir hayat. On beş bölüm. Her kararın bir bedeli var.",14,MUTED))
		scroll_content.add_child(_button("YENİ KARİYER",func(): _set_screen("create"),true,58))
		for i in range(1,4):
			var txt="KAYIT "+str(i)+"  •  "+("MEVCUT" if GameState.slot_exists(i) else "BOŞ")
			scroll_content.add_child(_button(txt,func(): _load_slot(i)))
	else:
		var ep: Dictionary=GameState.current_episode()
		var card=_card("KARİYER DOSYASI",GameState.player_name()+"  •  "+str(GameState.data.day)+". gün")
		var body=_card_body(card)
		body.add_child(_label("SEZON 1  /  BÖLÜM "+str(int(GameState.data.episode)+1)+" — "+String(ep.get("title","")),19,TEXT,true))
		body.add_child(_label(String(ep.get("subtitle","")),13,MUTED))
		var progress=ProgressBar.new()
		progress.max_value=StorySeason1.EPISODES.size()
		progress.value=int(GameState.data.episode)+1
		progress.show_percentage=false
		progress.custom_minimum_size.y=10
		body.add_child(progress)
		body.add_child(_button("HİKÂYEYE DEVAM ET",func(): _set_screen("story"),true))
		scroll_content.add_child(card)
		var two=HBoxContainer.new()
		two.add_child(_button("KAYITLAR",func(): _show_slots()))
		two.add_child(_button("KARAKTER DURUMU",func(): _set_screen("history")))
		scroll_content.add_child(two)
		var quick=_card("ŞEHRİN DURUMU","Güncel kaynaklar ve riskler")
		var qbody=_card_body(quick)
		qbody.add_child(_label("Bölgesel nüfuz  "+str(GameState.data.influence)+"%  •  Enerji  "+str(GameState.data.energy)+"/100",13))
		qbody.add_child(_button("GÜNÜ TAMAMLA",func(): GameState.advance_day(),false,45))
		qbody.add_child(_button("KRİTİK KARARLAR",func(): _set_screen("story")))
		scroll_content.add_child(quick)
		if not story_feedback.is_empty():
			var notice=_card("SON GELİŞME")
			_card_body(notice).add_child(_label(story_feedback,14))
			scroll_content.add_child(notice)

func _render_character_creation() -> void:
	scroll_content.add_child(_label("KARAKTER OLUŞTURMA",21,TEXT,true))
	scroll_content.add_child(_label("Bu şehirde seni ne tanımlar?",14,MUTED))
	var form=_card("KİMLİK","Adını, geçmişini ve güçlü yanını belirle.")
	var body=_card_body(form)
	player_name_input=LineEdit.new()
	player_name_input.placeholder_text="Ad"
	player_name_input.text="Arda"
	player_name_input.custom_minimum_size.y=48
	body.add_child(player_name_input)
	surname_input=LineEdit.new()
	surname_input.placeholder_text="Soyad"
	surname_input.text="Kaya"
	surname_input.custom_minimum_size.y=48
	body.add_child(surname_input)
	body.add_child(_label("GEÇMİŞ",12,GOLD,true))
	past_input=OptionButton.new()
	for option in ["Sokaklarda büyüdü","Ailesini korumaya çalıştı","Eski bir düzenin içinden geldi","Hayatını yeniden kuruyor"]:
		past_input.add_item(option)
	past_input.custom_minimum_size.y=48
	body.add_child(past_input)
	body.add_child(_label("UZMANLIK",12,GOLD,true))
	skill_input=OptionButton.new()
	for option in ["Strateji ve liderlik","İnsan ilişkileri","Soğukkanlılık","Analiz ve sezgi"]:
		skill_input.add_item(option)
	skill_input.custom_minimum_size.y=48
	body.add_child(skill_input)
	scroll_content.add_child(form)
	scroll_content.add_child(_label("Seçtiğin geçmiş ve uzmanlık, bazı diyalogları ve başlangıç ilişkilerini değiştirecek.",13,MUTED))
	scroll_content.add_child(_button("KARİYERİ BAŞLAT",func():
		var first=player_name_input.text.strip_edges()
		var last=surname_input.text.strip_edges()
		if first.is_empty() or last.is_empty():
			story_feedback="Ad ve soyad alanlarını doldur."
			_render()
			return
		GameState.start_new_career(first,last,past_input.get_item_text(past_input.selected),skill_input.get_item_text(skill_input.selected))
		_set_screen("story"),true,58))
	scroll_content.add_child(_button("ANA MENÜ",func(): _set_screen("home")))

func _render_story() -> void:
	if not GameState.has_career():
		scroll_content.add_child(_label("Önce karakterini oluştur.",18))
		scroll_content.add_child(_button("KARAKTER OLUŞTUR",func(): _set_screen("create"),true))
		return
	var ep: Dictionary=GameState.current_episode()
	if ep.is_empty(): return
	var idx=int(GameState.data.episode)+1
	var scenes: Array=ep.get("scenes",[])
	var scene_idx=int(GameState.data.scene)
	scroll_content.add_child(_label("SEZON 1  •  BÖLÜM "+str(idx)+" / "+str(StorySeason1.EPISODES.size()),11,ACCENT,true))
	scroll_content.add_child(_label(String(ep.get("title","")),24,TEXT,true))
	scroll_content.add_child(_label(String(ep.get("subtitle",""))+"  ·  "+String(ep.get("location","İstanbul")),13,GOLD))
	var progress=ProgressBar.new()
	progress.max_value=scenes.size()+1
	progress.value=scene_idx+1
	progress.show_percentage=false
	progress.custom_minimum_size.y=8
	scroll_content.add_child(progress)
	if scene_idx<scenes.size():
		var scene: Dictionary=scenes[scene_idx]
		var card=_card(String(scene.get("title","")), "SAHNE "+str(scene_idx+1)+" / "+str(scenes.size()))
		_card_body(card).add_child(_label(String(scene.get("body","")),16,TEXT))
		scroll_content.add_child(card)
		scroll_content.add_child(_button("SONRAKİ SAHNE",func(): GameState.advance_scene(),true,56))
		scroll_content.add_child(_button("KAYDI KAYDET",func(): GameState.save_slot(GameState.slot)))
	else:
		var choice: Dictionary=GameState.current_choice()
		var card=_card("KRİTİK KARAR",String(choice.get("prompt","Ne yapacaksın?")))
		var body=_card_body(card)
		body.add_child(_label("Bu karar karakterlerin hafızasına ve sonraki bölümlere işlenecek.",13,Color("#e1a85c")))
		for option in choice.get("options",[]):
			var option_card=_card(String(option.get("label","Karar")),String(option.get("detail","")))
			var option_body=_card_body(option_card)
			var blocked=false
			var req: Dictionary=option.get("requires",{})
			if req.has("reputation") and int(GameState.data.reputation)<int(req.reputation): blocked=true
			if req.has("flag") and not bool(GameState.data.flags.get(String(req.flag),false)): blocked=true
			var b=_button("BU KARARI VER",func(): GameState.choose(option),not blocked,48)
			b.disabled=blocked
			if blocked: option_body.add_child(_label("Bu kararın koşulu henüz tamamlanmadı.",12,Color("#d47a71")))
			option_body.add_child(b)
			body.add_child(option_card)
		scroll_content.add_child(card)
		scroll_content.add_child(_button("KARARLARIN GEÇMİŞİ",func(): _set_screen("history")))
	scroll_content.add_child(_button("ANA SAYFA",func(): _set_screen("home")))

func _render_map() -> void:
	scroll_content.add_child(_label("ŞEHİR HARİTASI",22,TEXT,true))
	scroll_content.add_child(_label("İstanbul'daki sekiz bölgenin nüfuzu ve kamu baskısı.",13,MUTED))
	var map=TextureRect.new()
	map.custom_minimum_size=Vector2(0,200)
	map.expand_mode=TextureRect.EXPAND_IGNORE_SIZE
	map.stretch_mode=TextureRect.STRETCH_KEEP_ASPECT_COVERED
	if ResourceLoader.exists("res://assets/istanbul_map.svg"):
		map.texture=load("res://assets/istanbul_map.svg")
	scroll_content.add_child(map)
	var grid=GridContainer.new()
	grid.columns=2
	grid.add_theme_constant_override("h_separation",8)
	grid.add_theme_constant_override("v_separation",8)
	for district in GameState.data.districts:
		var d: Dictionary=GameState.data.districts[district]
		var card=_card(String(district), "NÜFUZ  "+str(d.influence)+"%")
		var body=_card_body(card)
		var bar=ProgressBar.new()
		bar.max_value=100
		bar.value=d.influence
		bar.show_percentage=false
		bar.custom_minimum_size.y=9
		body.add_child(bar)
		body.add_child(_label("Baskı  "+str(d.pressure)+"%",11,MUTED))
		grid.add_child(card)
	scroll_content.add_child(grid)
	scroll_content.add_child(_button("GÜNÜ TAMAMLA",func(): GameState.advance_day(),true))

func _render_team() -> void:
	scroll_content.add_child(_label("KARARGÂH / EKİBİM",22,TEXT,true))
	var tabs=HBoxContainer.new()
	tabs.add_child(_button("EKİP",func(): team_tab="members";_render()))
	tabs.add_child(_button("AJANLAR",func(): team_tab="agents";_render()))
	tabs.add_child(_button("İLİŞKİLER",func(): _set_screen("relations")))
	scroll_content.add_child(tabs)
	if team_tab=="agents":
		for id in ["ezgi","aylin","mert","ferhat"]:
			var c=GameState.character_by_id(id)
			_add_character_card(c,true)
	else:
		for id in GameState.data.team:
			var c=GameState.character_by_id(String(id))
			_add_character_card(c,false)
	scroll_content.add_child(_button("YENİ GÖREV PLANLA",func(): _set_screen("operations"),true))
	scroll_content.add_child(_button("GELİŞMELER / İSTİHBARAT",func(): _set_screen("developments")))

func _add_character_card(c: Dictionary, agent: bool) -> void:
	if c.is_empty(): return
	var card=_card(String(c.name),String(c.role))
	var body=_card_body(card)
	var row=HBoxContainer.new()
	row.add_child(_label("Güven  "+str(c.trust)+"%",12))
	row.add_child(_label("Sadakat  "+str(c.loyalty)+"%",12,GOLD))
	body.add_child(row)
	var bar=ProgressBar.new()
	bar.max_value=100
	bar.value=c.trust
	bar.show_percentage=false
	bar.custom_minimum_size.y=8
	body.add_child(bar)
	body.add_child(_label("Korku "+str(c.fear)+"  •  Hırs "+str(c.ambition),11,MUTED))
	body.add_child(_label("Hedef: "+String(c.goal),12))
	if agent: body.add_child(_label("Gizli bilgi: "+String(c.secret),11,Color("#d08b75")))
	scroll_content.add_child(card)

func _render_relations() -> void:
	scroll_content.add_child(_label("İLİŞKİLER VE İTTİFAKLAR",21,TEXT,true))
	scroll_content.add_child(_label("Karakterler kendi hedeflerine ve birbirleriyle ilişkilerine göre hareket eder.",13,MUTED))
	for c in GameState.data.characters:
		var card=_card(String(c.name),String(c.role))
		var body=_card_body(card)
		body.add_child(_label("Güven "+str(c.trust)+"   Sadakat "+str(c.loyalty)+"   Korku "+str(c.fear),12))
		var bar=ProgressBar.new()
		bar.max_value=100
		bar.value=c.trust
		bar.show_percentage=false
		bar.custom_minimum_size.y=8
		body.add_child(bar)
		body.add_child(_label("Kişisel hedef: "+String(c.goal),12,MUTED))
		scroll_content.add_child(card)
	scroll_content.add_child(_button("EKİBE DÖN",func(): _set_screen("team")))

func _render_companies() -> void:
	scroll_content.add_child(_label("ŞİRKETLER VE EKONOMİ",21,TEXT,true))
	var top=_card("FİNANSAL DURUM","Nakit, yasal gelir ve işletme giderleri")
	var body=_card_body(top)
	var net=0
	for biz in GameState.data.businesses: net+=int(biz.income)-int(biz.upkeep)
	body.add_child(_label("Toplam varlık: ₺"+_format_money(int(GameState.data.cash)),18,GOLD,true))
	body.add_child(_label("Günlük net gelir: ₺"+_format_money(net),13))
	body.add_child(_button("GELİRLERİ TAHSİL ET",func(): GameState.collect_business_income(),true))
	scroll_content.add_child(top)
	for biz in GameState.data.businesses:
		var card=_card(String(biz.name),String(biz.kind))
		var cb=_card_body(card)
		cb.add_child(_label("Değer ₺"+_format_money(int(biz.value)),13))
		cb.add_child(_label("Gelir ₺"+_format_money(int(biz.income))+"  •  Gider ₺"+_format_money(int(biz.upkeep)),12,MUTED))
		scroll_content.add_child(card)
	scroll_content.add_child(_label("İşletmeler oyunsal kaynak yönetimi içindir; gerçek hayattaki suç faaliyetlerine yönelik talimat içermez.",11,MUTED))

func _render_developments() -> void:
	scroll_content.add_child(_label("GELİŞMELER",21,TEXT,true))
	var tabs=HBoxContainer.new()
	tabs.add_child(_button("İSTİHBARAT",func(): developments_tab="intel";_render()))
	tabs.add_child(_button("TELEFON",func(): developments_tab="phone";_render()))
	tabs.add_child(_button("OPERASYON",func(): developments_tab="ops";_render()))
	scroll_content.add_child(tabs)
	match developments_tab:
		"phone": _render_messages()
		"ops": _render_operations()
		_: _render_intelligence()

func _render_messages() -> void:
	scroll_content.add_child(_label("TELEFON / MESAJLAR",18,GOLD,true))
	for msg in GameState.data.messages:
		var card=_card(String(msg.get("from","Bilinmeyen")),String(msg.get("time","")))
		_card_body(card).add_child(_label(String(msg.get("text","")),14,TEXT))
		scroll_content.add_child(card)
	scroll_content.add_child(_button("MESAJLARI OKUNDU İŞARETLE",func(): GameState.mark_messages_read()))

func _render_intelligence() -> void:
	scroll_content.add_child(_label("İSTİHBARAT DOSYASI  •  Y-417",18,GOLD,true))
	var card=_card("AKTİF SORUŞTURMA","Dosyanın kapsamı ve kanıtlar değişebilir.")
	var body=_card_body(card)
	var bar=ProgressBar.new()
	bar.max_value=100
	bar.value=GameState.data.suspicion
	bar.show_percentage=false
	bar.custom_minimum_size.y=14
	body.add_child(bar)
	body.add_child(_label("Şüphe seviyesi  "+str(GameState.data.suspicion)+"%",18,ACCENT,true))
	body.add_child(_label("Isı: "+str(GameState.data.heat)+"  •  Sonraki değerlendirme: "+str(7-(int(GameState.data.day)%7))+" gün",12,MUTED))
	body.add_child(_button("GÜNLÜK GELİŞMELERİ İNCELE",func(): GameState.advance_day(),true))
	scroll_content.add_child(card)
	for item in GameState.data.inbox:
		var report=_card(String(item.get("title","Rapor")),"Gün "+str(item.get("day",0)))
		_card_body(report).add_child(_label(String(item.get("text","")),13))
		scroll_content.add_child(report)

func _render_operations() -> void:
	scroll_content.add_child(_label("GÖREV VE OPERASYON PLANI",18,GOLD,true))
	scroll_content.add_child(_label("Ekip yönetimi, hukuki süreç, arabuluculuk ve destek görevleri.",13,MUTED))
	var tasks=[
		["Mahalle toplantısı","Yerel güveni ve bölgesel desteği artır.",func():
			GameState.data.cash=maxi(0,int(GameState.data.cash)-4000)
			GameState.data.reputation=mini(100,int(GameState.data.reputation)+3)
			GameState.advance_day()],
		["Ekip değerlendirmesi","Sadakat ve ekip içi iletişimi gözden geçir.",func():
			GameState.data.energy=maxi(0,int(GameState.data.energy)-5)
			GameState.advance_day()],
		["Hukuki dosya incelemesi","Y-417 dosyasındaki doğrulanabilir bilgileri değerlendir.",func():
			GameState.data.cash=maxi(0,int(GameState.data.cash)-6000)
			GameState.data.suspicion=maxi(0,int(GameState.data.suspicion)-3)
			GameState.advance_day()]
	]
	for task in tasks:
		var card=_card(task[0],task[1])
		_card_body(card).add_child(_button("GÖREVİ UYGULA",task[2],false,46))
		scroll_content.add_child(card)

func _render_history() -> void:
	scroll_content.add_child(_label("KARARLAR VE KAYIT GEÇMİŞİ",21,TEXT,true))
	for item in GameState.data.history:
		var card=_card("Gün "+str(item.get("day",0))+"  •  "+String(item.get("type","Olay")),String(item.get("choice","")))
		_card_body(card).add_child(_label(String(item.get("text",item.get("choice","Karar kaydedildi."))),13))
		scroll_content.add_child(card)
	if GameState.data.history.is_empty():
		scroll_content.add_child(_label("Henüz kayıtlı karar yok.",14,MUTED))
	scroll_content.add_child(_button("ANA SAYFA",func(): _set_screen("home")))

func _show_slots() -> void:
	_clear()
	scroll_content.add_child(_label("KAYIT DOSYALARI",21,TEXT,true))
	for i in range(1,4):
		var exists=GameState.slot_exists(i)
		var label="KAYIT "+str(i)+"  •  "+("DEVAM ET" if exists else "BOŞ SLOT")
		scroll_content.add_child(_button(label,func(): _load_slot(i),i==GameState.slot))
		if exists:
			scroll_content.add_child(_button("BU SLOTU AÇ",func(): _load_slot(i)))
	scroll_content.add_child(_button("YENİ KARİYER",func(): _set_screen("create"),true))
	scroll_content.add_child(_button("GERİ",func(): _set_screen("home")))

func _load_slot(slot_id: int) -> void:
	if GameState.load_slot(slot_id):
		_set_screen("home")
	else:
		GameState.notify("Bu kayıt slotu boş veya okunamıyor.")
		_set_screen("home")
