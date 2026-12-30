extends SceneTree

const STORY = preload("res://data/story_season1.gd")

func _initialize() -> void:
	var episodes: Array = STORY.EPISODES
	assert(episodes.size() == 17, "Season 1 must contain 17 authored episodes.")
	var total_scenes := 0
	var total_options := 0
	var seen_titles := {}
	for index in range(episodes.size()):
		var episode: Dictionary = episodes[index]
		assert(episode.has("title") and not String(episode.title).is_empty(), "Episode title missing.")
		assert(not seen_titles.has(episode.title), "Duplicate episode title: " + String(episode.title))
		seen_titles[episode.title] = true
		var scenes: Array = episode.get("scenes", [])
		assert(scenes.size() >= 4, "Episode needs at least four scenes: " + String(episode.title))
		total_scenes += scenes.size()
		for scene in scenes:
			assert(not String(scene.get("body", "")).is_empty(), "Empty narrative scene.")
		var choice: Dictionary = episode.get("choice", {})
		var options: Array = choice.get("options", [])
		assert(options.size() >= 3, "Critical decision needs at least three options.")
		total_options += options.size()
		for option in options:
			assert(not String(option.get("label", "")).is_empty(), "Decision option label missing.")
	print("YERIN_ALTI_STORY_TEST_OK episodes=%d scenes=%d options=%d" % [episodes.size(), total_scenes, total_options])
	quit(0)
