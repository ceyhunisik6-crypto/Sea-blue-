extends Node

signal changed
signal notification_added(text: String)

const STORY = preload("res://data/story_season1.gd")
const SAVE_VERSION := 3
const SAVE_DIR := "user://yerin_alti"
var slot := 1
var data: Dictionary = {}

const DEFAULT_CHARACTERS := [
 {"id":"baran","name":"Baran Demir","role":"Çocukluk arkadaşı","trust":62,"loyalty":70,"fear":12,"ambition":58,"interest":48,"goal":"Kendi ailesini güvenceye almak","secret":"Nihat'ın son görüşmelerinden birini biliyor","alive":true},
 {"id":"derya","name":"Derya Arslan","role":"Gazeteci / geçmişten gelen bağ","trust":56,"loyalty":42,"fear":8,"ambition":74,"interest":72,"goal":"Nihat'ın hikâyesini doğrulamak","secret":"Kayıttaki ikinci sesi tanıyor","alive":true},
 {"id":"tahir","name":"Tahir Sancak","role":"Yeraltı lideri","trust":35,"loyalty":30,"fear":22,"ambition":88,"interest":55,"goal":"Şehirdeki eski uzlaşmayı korumak","secret":"Rıza ile geçmişte ortak karar aldı","alive":true},
 {"id":"riza","name":"Rıza Akkaya","role":"İş insanı / danışman","trust":50,"loyalty":38,"fear":18,"ambition":79,"interest":66,"goal":"Yeni güç dengesinde yerini korumak","secret":"Tahir ile geçmişten gelen anlaşmazlığı var","alive":true},
 {"id":"veysel","name":"Veysel Koral","role":"Rakip grubun temsilcisi","trust":22,"loyalty":25,"fear":10,"ambition":91,"interest":53,"goal":"Kendi çevresinin nüfuzunu büyütmek","secret":"Nihat'ın ölümünden sonra bir ittifak arıyor","alive":true},
 {"id":"bora","name":"Bora Demir","role":"Sağ kol / ekip yöneticisi","trust":82,"loyalty":88,"fear":16,"ambition":44,"interest":62,"goal":"Ekibin dağılmasını önlemek","secret":"Baran'ın kardeşine yardım ediyor","alive":true},
 {"id":"ezgi","name":"Ezgi Yalçın","role":"İstihbarat ağı / analiz","trust":68,"loyalty":72,"fear":10,"ambition":64,"interest":75,"goal":"Yanlış bilgiyle karar alınmasını engellemek","secret":"Aylin'in dosyasındaki bir ismi tanıyor","alive":true},
 {"id":"yavuz","name":"Yavuz Karaca","role":"Kıdemli ekip üyesi","trust":45,"loyalty":50,"fear":20,"ambition":83,"interest":48,"goal":"Emeğinin karşılığını almak","secret":"Kendi geleceği için başka bir grupla konuştu","alive":true},
 {"id":"selin","name":"Selin Kaya","role":"Kız kardeş","trust":66,"loyalty":82,"fear":28,"ambition":34,"interest":50,"goal":"Aileyi bir arada tutmak","secret":"Nermin'in geçmişten sakladığı kararı biliyor","alive":true},
 {"id":"nermin","name":"Nermin Kaya","role":"Anne","trust":78,"loyalty":95,"fear":48,"ambition":10,"interest":40,"goal":"Ailesini kaybetmemek","secret":"Eski masadaki kişileri tanıyor","alive":true},
 {"id":"aylin","name":"Aylin Erdem","role":"İstihbarat analisti","trust":31,"loyalty":25,"fear":5,"ambition":70,"interest":83,"goal":"Y-417 dosyasındaki çelişkileri çözmek","secret":"Dosyanın tamamına erişimi yok","alive":true},
 {"id":"ferhat","name":"Ferhat Acar","role":"Organize suçlar komiseri","trust":24,"loyalty":30,"fear":5,"ambition":50,"interest":63,"goal":"Dosyada doğrulanabilir bilgi toplamak","secret":"Tanıklardan biriyle geçmişte çalıştı","alive":true},
 {"id":"mert","name":"Mert Aydın","role":"Avukat","trust":59,"loyalty":62,"fear":4,"ambition":52,"interest":61,"goal":"Müvekkillerinin haklarını korumak","secret":"Eski dosyanın bir kararını incelemişti","alive":true},
 {"id":"orhan","name":"Orhan Koral","role":"Siyasi arabulucu","trust":28,"loyalty":20,"fear":14,"ambition":86,"interest":52,"goal":"Şehir platformunda güç kazanmak","secret":"Veysel ile akrabalık bağı var","alive":true},
 {"id":"kaan","name":"Kaan Yılmaz","role":"Genç ekip üyesi","trust":62,"loyalty":64,"fear":24,"ambition":67,"interest":58,"goal":"Kendi hayatını düzene koymak","secret":"Ailevi sorununu ekipten saklıyor","alive":true}
]

const DISTRICT_NAMES := ["Beyoğlu","Kağıthane","Beşiktaş","Fatih","Şişli","Kadıköy","Eyüp","Zeytinburnu"]

func _ready() -> void:
	DirAccess.make_dir_recursive_absolute(SAVE_DIR)
	if not load_slot(1):
		_reset_state()

func _reset_state() -> void:
	data = {
	 "save_version":SAVE_VERSION,"player":{"name":"","surname":"","past":"Sokaklarda büyüdü","skill":"Strateji ve liderlik","level":1},
	 "season":1,"episode":0,"scene":0,"day":1,"cash":275000,"reputation":18,"suspicion":12,
	 "heat":8,"influence":35,"energy":100,"flags":{},"history":[],"delayed_events":[],
	 "messages":[{"from":"Bilinmeyen Numara","time":"00:14","text":"Şehre döndüğünü duydum. Nihat'ın ardından konuşmamız gereken şeyler var.","read":false}],
	 "characters":DEFAULT_CHARACTERS.duplicate(true),"districts":{},"social_links":{},"businesses":[
	  {"name":"Kuzey Kahve","kind":"Kafe","value":85000,"income":4200,"upkeep":1200,"reputation":4},
	  {"name":"Sahil Etkinlik","kind":"Organizasyon şirketi","value":160000,"income":7800,"upkeep":2600,"reputation":6},
	  {"name":"Kaya Danışmanlık","kind":"Danışmanlık","value":120000,"income":5600,"upkeep":1800,"reputation":5}
	 ],
	 "team":["bora","ezgi","yavuz","kaan"],"inbox":[],"ending":"","last_event":"Yeni kariyer için hazır."
	}
	for i in DISTRICT_NAMES.size():
		data.districts[DISTRICT_NAMES[i]]={"influence":int([60,38,35,44,55,20,40,30][i]),"pressure":int([30,45,22,50,32,18,24,27][i]),"owner":"Dengeli"}
	for pair in ["baran>riza","bora>ezgi","tahir>riza","veysel>orhan","derya>aylin","yavuz>bora"]:
		data.social_links[pair]=48
	emit_signal("changed")

func has_career() -> bool:
	return not String(data.get("player",{}).get("name","")).is_empty()

func player_name() -> String:
	var p: Dictionary=data.get("player",{})
	return (String(p.get("name",""))+" "+String(p.get("surname",""))).strip_edges()

func start_new_career(first: String, last: String, past: String, skill: String) -> void:
	_reset_state()
	data.player.name=first
	data.player.surname=last
	data.player.past=past
	data.player.skill=skill
	data.history.append({"day":1,"type":"career_started","text":"Yeni hayat başladı: "+player_name(),"chapter":1})
	data.messages.append({"from":"Baran Demir","time":"00:17","text":"İskeledeyim. Bu gece konuşmamız gerekiyor.","read":false})
	save_slot(slot)
	emit_signal("changed")

func current_episode() -> Dictionary:
	return STORY.episode(int(data.get("episode",0)))

func current_scene() -> Dictionary:
	var ep=current_episode()
	if ep.is_empty(): return {}
	var scenes: Array=ep.get("scenes",[])
	var i=int(data.get("scene",0))
	if i<0 or i>=scenes.size(): return {}
	return scenes[i]

func current_choice() -> Dictionary:
	return current_episode().get("choice",{})

func advance_scene() -> void:
	var ep=current_episode()
	if ep.is_empty(): return
	var scenes: Array=ep.get("scenes",[])
	if int(data.scene)<scenes.size()-1:
		data.scene+=1
		emit_signal("changed")
	else:
		data.scene=scenes.size()
		emit_signal("changed")

func choose(option: Dictionary) -> void:
	if option.is_empty(): return
	var req: Dictionary=option.get("requires",{})
	if req.has("reputation") and int(data.reputation)<int(req.reputation):
		notify("İtibarın bu karar için yeterli değil.")
		return
	if req.has("flag") and not bool(data.flags.get(String(req.flag),false)):
		notify("Önce bu kararın koşulunu tamamlamalısın.")
		return
	var before={"cash":data.cash,"reputation":data.reputation,"suspicion":data.suspicion}
	var effects: Dictionary=option.get("effects",{})
	data.cash=maxi(0,int(data.cash)+int(effects.get("cash",0)))
	data.reputation=clampi(int(data.reputation)+int(effects.get("reputation",0)),0,100)
	data.suspicion=clampi(int(data.suspicion)+int(effects.get("suspicion",0)),0,100)
	for key in option.get("flags",{}):
		data.flags[key]=option.flags[key]
	for id in option.get("relations",{}):
		change_relation(String(id),option.relations[id])
	for district in option.get("districts",{}):
		if data.districts.has(district):
			data.districts[district].influence=clampi(int(data.districts[district].influence)+int(option.districts[district]),0,100)
	var delayed: Dictionary=option.get("delay",{})
	if not delayed.is_empty():
		data.delayed_events.append({"due_day":int(data.day)+int(delayed.get("days",3)),"type":delayed.get("type","story_event"),"text":delayed.get("text","Yeni bir gelişme var.")})
	var ep=current_episode()
	data.history.append({"day":data.day,"type":"critical_choice","episode":data.episode+1,"choice":option.get("label","Karar"),"before":before,"after":{"cash":data.cash,"reputation":data.reputation,"suspicion":data.suspicion}})
	var is_final=bool(current_choice().get("final",false))
	if is_final:
		_set_ending(String(data.flags.get("ending","independent")))
	else:
		data.episode=mini(int(data.episode)+1,STORY.EPISODES.size()-1)
		data.scene=0
	advance_day(false)
	save_slot(slot)
	emit_signal("changed")

func _set_ending(ending: String) -> void:
	data.ending=ending
	var title={"leader":"Şehrin Yeni Lideri","independent":"Bağımsız Düzen","lawful":"Yeni Bir Hayat","fall":"Kırık Yemin"} .get(ending,"Açık Son")
	data.last_event="Sezon finali: "+title
	data.history.append({"day":data.day,"type":"season_ending","ending":ending})
	notify(data.last_event)

func change_relation(id: String, changes: Dictionary) -> void:
	for c in data.characters:
		if String(c.id)==id:
			for key in changes:
				c[key]=clampi(int(c.get(key,50))+int(changes[key]),0,100)
			c.memory.append({"day":data.day,"text":"Oyuncunun kararı: "+String(data.history.back().get("choice",""))}) if c.has("memory") else c.set("memory",[{"day":data.day,"text":"Oyuncunun kararı ilişkisini etkiledi."}])
			return

func advance_day(simulate := true) -> void:
	data.day=int(data.day)+1
	# Şirketlerin yasal gelirleri ve işletme giderleri; değerler oyunsal kaynaklardır.
	var cash_flow=0
	for business in data.businesses:
		cash_flow+=int(business.income)-int(business.upkeep)
	data.cash=maxi(0,int(data.cash)+cash_flow)
	if simulate:
		_simulate_agents()
		_update_investigation()
	_process_delayed_events()
	save_slot(slot)
	emit_signal("changed")

func _simulate_agents() -> void:
	# Her karakter hedef, güven, sadakat, korku ve çıkarına göre davranır.
	for c in data.characters:
		if not bool(c.get("alive",true)): continue
		var trust=int(c.get("trust",50))
		var loyalty=int(c.get("loyalty",50))
		var ambition=int(c.get("ambition",50))
		var fear=int(c.get("fear",10))
		if ambition>72 and loyalty<48 and int(data.day)%3==0:
			var risk=ambition-loyalty+int(data.suspicion)/4
			if risk>38:
				data.reputation=maxi(0,int(data.reputation)-1)
				data.messages.append({"from":String(c.name),"time":"Gün "+str(data.day),"text":String(c.name)+" kendi geleceği için başka bir grupla görüşmeyi düşünüyor.","read":false})
				c.loyalty=maxi(0,loyalty-1)
		elif trust>72 and loyalty>70 and int(data.day)%4==0:
			data.messages.append({"from":String(c.name),"time":"Gün "+str(data.day),"text":String(c.name)+" ekibin yanında durduğunu belirtti.","read":false})
	# Karakterler arası sosyal bağlar bağımsız olarak değişir.
	for pair in data.social_links:
		var v=int(data.social_links[pair])
		if int(data.day)%5==0:
			data.social_links[pair]=clampi(v+(1 if v>=50 else -1),0,100)
	if data.messages.size()>80:
		data.messages=data.messages.slice(data.messages.size()-80)

func _update_investigation() -> void:
	var heat=int(data.heat)
	var suspicion=int(data.suspicion)
	var pressure=1 if heat>65 else 0
	if suspicion>60: pressure+=1
	data.suspicion=clampi(suspicion+pressure,0,100)
	if int(data.day)%7==0:
		var stage="Ön değerlendirme"
		if data.suspicion>=70: stage="Genişletilmiş soruşturma"
		elif data.suspicion>=40: stage="Aktif takip"
		data.inbox.append({"day":data.day,"title":"Y-417 durum güncellemesi","text":"Soruşturma seviyesi: "+stage+". Yeni bilgiler doğrulanıyor."})

func _process_delayed_events() -> void:
	var remaining: Array=[]
	for event in data.delayed_events:
		if int(event.due_day)<=int(data.day):
			data.messages.append({"from":"Sistem bildirimi","time":"Gün "+str(data.day),"text":String(event.text),"read":false})
			data.history.append({"day":data.day,"type":"delayed_event","event":event.type,"text":event.text})
			notify(String(event.text))
		else:
			remaining.append(event)
	data.delayed_events=remaining

func collect_business_income() -> int:
	var total=0
	for business in data.businesses:
		total+=int(business.income)-int(business.upkeep)
	data.cash=maxi(0,int(data.cash)+total)
	data.history.append({"day":data.day,"type":"economy","text":"Şirketlerin net geliri tahsil edildi.","amount":total})
	save_slot(slot)
	emit_signal("changed")
	return total

func mark_messages_read() -> void:
	for m in data.messages: m.read=true
	save_slot(slot)
	emit_signal("changed")

func notify(text: String) -> void:
	emit_signal("notification_added",text)

func save_slot(slot_id: int) -> bool:
	slot=clampi(slot_id,1,3)
	DirAccess.make_dir_recursive_absolute(SAVE_DIR)
	var path=SAVE_DIR+"/slot_"+str(slot)+".json"
	var f=FileAccess.open(path,FileAccess.WRITE)
	if f==null: return false
	f.store_string(JSON.stringify(data))
	return true

func load_slot(slot_id: int) -> bool:
	slot=clampi(slot_id,1,3)
	var path=SAVE_DIR+"/slot_"+str(slot)+".json"
	if not FileAccess.file_exists(path): return false
	var f=FileAccess.open(path,FileAccess.READ)
	if f==null: return false
	var parsed=JSON.parse_string(f.get_as_text())
	if not parsed is Dictionary: return false
	if int(parsed.get("save_version",0))>SAVE_VERSION: return false
	data=parsed
	if not data.has("characters"): data.characters=DEFAULT_CHARACTERS.duplicate(true)
	if not data.has("history"): data.history=[]
	if not data.has("flags"): data.flags={}
	if not data.has("delayed_events"): data.delayed_events=[]
	if not data.has("messages"): data.messages=[]
	emit_signal("changed")
	return true

func slot_exists(slot_id: int) -> bool:
	return FileAccess.file_exists(SAVE_DIR+"/slot_"+str(clampi(slot_id,1,3))+".json")

func export_save_json() -> String:
	return JSON.stringify(data,"\t")

func import_save_json(text: String) -> bool:
	var parsed=JSON.parse_string(text)
	if not parsed is Dictionary: return false
	if not parsed.has("player") or not parsed.has("episode"): return false
	data=parsed
	data.save_version=SAVE_VERSION
	save_slot(slot)
	emit_signal("changed")
	return true

func character_by_id(id: String) -> Dictionary:
	for c in data.characters:
		if String(c.id)==id: return c
	return {}

func unread_messages() -> int:
	var count=0
	for m in data.messages:
		if not bool(m.get("read",false)): count+=1
	return count
