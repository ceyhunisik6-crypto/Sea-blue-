extends Control

const SAVE_PATH := "user://yerin_alti_save.json"

var state := {
	"version": 1,
	"player_name": "",
	"chapter": 1,
	"cash": 25000,
	"reputation": 0,
	"suspicion": 0,
	"flags": {},
	"relationships": {},
	"history": []
}

var root: VBoxContainer
var content: VBoxContainer
var status_label: Label

func _ready() -> void:
	_load_game()
	_build_shell()
	_show_main_menu()

func _build_shell() -> void:
	var bg := ColorRect.new()
	bg.color = Color("#09090d")
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)

	var margin := MarginContainer.new()
	margin.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	margin.add_theme_constant_override("margin_left", 28)
	margin.add_theme_constant_override("margin_right", 28)
	margin.add_theme_constant_override("margin_top", 32)
	margin.add_theme_constant_override("margin_bottom", 28)
	add_child(margin)

	root = VBoxContainer.new()
	root.add_theme_constant_override("separation", 18)
	margin.add_child(root)

	var brand := Label.new()
	brand.text = "YERİN ALTI"
	brand.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	brand.add_theme_font_size_override("font_size", 38)
	brand.add_theme_color_override("font_color", Color("#e8e0dc"))
	root.add_child(brand)

	var tagline := Label.new()
	tagline.text = "GÜÇ  •  İSTİHBARAT  •  YERALTI  •  İHANET"
	tagline.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	tagline.add_theme_font_size_override("font_size", 13)
	tagline.add_theme_color_override("font_color", Color("#c64a4a"))
	root.add_child(tagline)

	var line := HSeparator.new()
	root.add_child(line)

	status_label = Label.new()
	status_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	status_label.add_theme_color_override("font_color", Color("#d7b36a"))
	root.add_child(status_label)

	content = VBoxContainer.new()
	content.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_theme_constant_override("separation", 14)
	root.add_child(content)

func _clear_content() -> void:
	for child in content.get_children():
		child.queue_free()

func _button(label: String, callback: Callable, primary := false) -> Button:
	var button := Button.new()
	button.text = label
	button.custom_minimum_size = Vector2(0, 62)
	button.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	button.add_theme_font_size_override("font_size", 19)
	var normal := StyleBoxFlat.new()
	normal.bg_color = Color("#651b22") if primary else Color("#19191f")
	normal.border_color = Color("#b83a43") if primary else Color("#45454e")
	normal.set_border_width_all(2 if primary else 1)
	normal.set_corner_radius_all(9)
	normal.content_margin_left = 16
	normal.content_margin_right = 16
	normal.content_margin_top = 10
	normal.content_margin_bottom = 10
	button.add_theme_stylebox_override("normal", normal)
	var hover := normal.duplicate()
	hover.bg_color = Color("#84232c") if primary else Color("#292932")
	button.add_theme_stylebox_override("hover", hover)
	button.pressed.connect(callback)
	return button

func _show_main_menu() -> void:
	_clear_content()
	status_label.text = "KARİYER DOSYASI  •  " + ("KAYIT BULUNDU" if not String(state.player_name).is_empty() else "YENİ HAYAT")
	var spacer := Control.new()
	spacer.custom_minimum_size.y = 80
	content.add_child(spacer)
	var title := Label.new()
	title.text = "Şehir kimseyi beklemez."
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 25)
	content.add_child(title)
	var subtitle := Label.new()
	subtitle.text = "Her kararın bir bedeli, her sırrın bir sahibi var."
	subtitle.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	subtitle.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	subtitle.add_theme_color_override("font_color", Color("#aaaab3"))
	content.add_child(subtitle)
	var gap := Control.new()
	gap.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(gap)
	content.add_child(_button("YENİ KARİYER", _show_character_creation, true))
	content.add_child(_button("DEVAM ET", _continue_game))
	content.add_child(_button("KAYITLAR / DURUM", _show_status))
	content.add_child(_button("HAKKINDA", _show_about))

func _show_character_creation() -> void:
	_clear_content()
	status_label.text = "KARAKTER OLUŞTURMA"
	var heading := Label.new()
	heading.text = "Bu şehirde seni ne tanımlar?"
	heading.add_theme_font_size_override("font_size", 23)
	content.add_child(heading)
	var name_input := LineEdit.new()
	name_input.placeholder_text = "Karakter adı"
	name_input.text = "Arda"
	name_input.custom_minimum_size.y = 56
	content.add_child(name_input)
	var surname_input := LineEdit.new()
	surname_input.placeholder_text = "Soyadı"
	surname_input.text = "Kaya"
	surname_input.custom_minimum_size.y = 56
	content.add_child(surname_input)
	var past := OptionButton.new()
	past.add_item("Sokaklarda büyüdü")
	past.add_item("Ailesini korumaya çalıştı")
	past.add_item("Eski bir düzenin içinden geldi")
	past.add_item("Hayatını yeniden kuruyor")
	past.custom_minimum_size.y = 56
	content.add_child(past)
	var strength := OptionButton.new()
	strength.add_item("Strateji ve liderlik")
	strength.add_item("İnsan ilişkileri")
	strength.add_item("Soğukkanlılık")
	strength.add_item("Analiz ve sezgi")
	strength.custom_minimum_size.y = 56
	content.add_child(strength)
	var note := Label.new()
	note.text = "Geçmişin bazı kapıları açacak; bazılarıysa peşini bırakmayacak."
	note.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	note.add_theme_color_override("font_color", Color("#b5a6a6"))
	content.add_child(note)
	var gap := Control.new()
	gap.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(gap)
	content.add_child(_button("KARİYERİ BAŞLAT", func():
		state.player_name = (name_input.text.strip_edges() + " " + surname_input.text.strip_edges()).strip_edges()
		state.flags["past"] = past.get_item_text(past.selected)
		state.flags["strength"] = strength.get_item_text(strength.selected)
		state.chapter = 1
		state.history.append({"event":"career_started","past":state.flags.past,"strength":state.flags.strength})
		_save_game()
		_show_story(), true))
	content.add_child(_button("GERİ", _show_main_menu))

func _show_story() -> void:
	_clear_content()
	status_label.text = "SEZON 1  •  BÖLÜM 1  •  İLK TEMAS"
	var heading := Label.new()
	heading.text = "Gece yarısından sonra"
	heading.add_theme_font_size_override("font_size", 25)
	content.add_child(heading)
	var body := Label.new()
	body.text = "Yağmur, eski apartmanın camına ince çizgiler bırakıyordu. Telefonun üçüncü kez titrediğinde ekranda Baran'ın adı belirdi.\n\n“Bu gece konuşmamız gerekiyor. Yalnız gel. Sana anlatacağım şey, yarın sabah hiçbirimizin aynı hayata uyanmamasına neden olabilir.”\n\nBaran çocukluğundan beri yanındaydı. Ama son haftalarda bazı sorulara cevap vermiyor, bazı insanlarla senden habersiz görüşüyordu. Bu gece ilk kez ondan şüphe etmek için gerçek bir nedenin vardı."
	body.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	body.add_theme_font_size_override("font_size", 19)
	body.add_theme_color_override("font_color", Color("#e0dce0"))
	body.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(body)
	content.add_child(_button("BARAN'IN ÇAĞRISINA GİT", func(): _choose("meet_baran"), true))
	content.add_child(_button("ÖNCE NEDENİNİ ÖĞRENMEYE ÇALIŞ", func(): _choose("ask_first")))
	content.add_child(_button("BU GECE GİTME", func(): _choose("stay_away")))

func _choose(choice: String) -> void:
	state.flags["chapter1_choice"] = choice
	state.history.append({"event":"choice","chapter":1,"choice":choice})
	match choice:
		"meet_baran":
			state.relationships["baran_trust"] = 5
			state.flags["baran_met"] = true
		"ask_first":
			state.relationships["baran_trust"] = -2
			state.flags["baran_suspicious"] = true
		"stay_away":
			state.relationships["baran_trust"] = -5
			state.flags["missed_first_meeting"] = true
	_save_game()
	_show_consequence(choice)

func _show_consequence(choice: String) -> void:
	_clear_content()
	status_label.text = "KARAR KAYDEDİLDİ"
	var heading := Label.new()
	heading.text = "Bu karar dosyana işlendi."
	heading.add_theme_font_size_override("font_size", 24)
	content.add_child(heading)
	var result := Label.new()
	match choice:
		"meet_baran":
			result.text = "Baran'la buluşmayı seçtin. Aranızdaki bağ tamamen kopmadı; fakat bu gece öğreneceğin şey, ona eskisi gibi güvenip güvenemeyeceğini belirleyecek."
		"ask_first":
			result.text = "Önce açıklama istedin. Baran cevap vermekte gecikti. Bu tereddüt ileride aranızdaki güveni etkileyebilir."
		_:
			result.text = "Bu gece gitmedin. Baran bunu unutmayacak. Kaçırdığın görüşmenin sonuçlarını henüz bilmiyorsun."
	result.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	result.add_theme_font_size_override("font_size", 19)
	content.add_child(result)
	var gap := Control.new()
	gap.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(gap)
	content.add_child(_button("KARİYERE DÖN", _show_status, true))
	content.add_child(_button("ANA MENÜ", _show_main_menu))

func _continue_game() -> void:
	if String(state.player_name).is_empty():
		_show_character_creation()
	elif state.flags.has("chapter1_choice"):
		_show_status()
	else:
		_show_story()

func _show_status() -> void:
	_clear_content()
	status_label.text = "KAYITLI KARİYER"
	var heading := Label.new()
	heading.text = state.player_name if not String(state.player_name).is_empty() else "Henüz kariyer oluşturulmadı"
	heading.add_theme_font_size_override("font_size", 24)
	content.add_child(heading)
	var details := Label.new()
	details.text = "Bölüm: %s\nNakit: ₺%s\nİtibar: %s\nŞüphe: %s\n\nKarar geçmişi: %s kayıt" % [state.chapter, state.cash, state.reputation, state.suspicion, state.history.size()]
	details.add_theme_font_size_override("font_size", 19)
	details.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	content.add_child(details)
	var gap := Control.new()
	gap.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(gap)
	content.add_child(_button("HİKÂYEYE DEVAM ET", _show_story, true))
	content.add_child(_button("ANA MENÜ", _show_main_menu))

func _show_about() -> void:
	_clear_content()
	status_label.text = "PROJE BİLGİSİ"
	var info := Label.new()
	info.text = "YERİN ALTI\n\nMİRAS Android projesinin korunarak dönüştürülmesi için hazırlanan Godot 4 tabanlı motor geçiş prototipi. Bu dal, mevcut Android sürümünü değiştirmez.\n\nBu ilk iskelet; nihai kapak görseli, tam sezon senaryosu, ajan simülasyonu ve eski kayıt aktarımı henüz eklenmemiştir."
	info.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	info.add_theme_font_size_override("font_size", 18)
	content.add_child(info)
	var gap := Control.new()
	gap.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(gap)
	content.add_child(_button("GERİ", _show_main_menu))

func _save_game() -> void:
	var file := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if file:
		file.store_string(JSON.stringify(state))

func _load_game() -> void:
	if not FileAccess.file_exists(SAVE_PATH):
		return
	var file := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if not file:
		return
	var parsed = JSON.parse_string(file.get_as_text())
	if parsed is Dictionary and int(parsed.get("version", 0)) == 1:
		state = parsed
