package com.benimgibi.ai

import android.app.Notification
import android.app.PendingIntent
import android.app.RemoteInput
import android.content.Context
import android.content.Intent
import android.os.Bundle
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.ConcurrentHashMap

data class PendingMessage(
    val id: String,
    val sender: String,
    val message: String,
    val draft: String,
    val timestamp: Long,
    val canReply: Boolean
)

data class StyleExample(val incoming: String, val reply: String)

/** Local-only storage. Message drafts and style examples stay in app-private preferences. */
object LocalStore {
    private const val PREFS = "benim_gibi_local"
    private const val PENDING = "pending_messages"
    private const val EXAMPLES = "style_examples"

    private fun prefs(context: Context) = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    @Synchronized fun pending(context: Context): List<PendingMessage> {
        val array = runCatching { JSONArray(prefs(context).getString(PENDING, "[]")) }.getOrElse { JSONArray() }
        return buildList {
            for (i in 0 until array.length()) {
                val o = array.optJSONObject(i) ?: continue
                add(PendingMessage(
                    id = o.optString("id"), sender = o.optString("sender"),
                    message = o.optString("message"), draft = o.optString("draft"),
                    timestamp = o.optLong("timestamp"), canReply = o.optBoolean("canReply")
                ))
            }
        }.sortedByDescending { it.timestamp }
    }

    @Synchronized fun upsert(context: Context, item: PendingMessage) {
        val all = pending(context).filterNot { it.id == item.id }.toMutableList()
        all.add(item)
        savePending(context, all.take(80))
    }

    @Synchronized fun updateDraft(context: Context, id: String, draft: String) {
        savePending(context, pending(context).map { if (it.id == id) it.copy(draft = draft) else it })
    }

    @Synchronized fun remove(context: Context, id: String) {
        savePending(context, pending(context).filterNot { it.id == id })
    }

    private fun savePending(context: Context, items: List<PendingMessage>) {
        val array = JSONArray()
        items.forEach { item ->
            array.put(JSONObject().apply {
                put("id", item.id); put("sender", item.sender); put("message", item.message)
                put("draft", item.draft); put("timestamp", item.timestamp); put("canReply", item.canReply)
            })
        }
        prefs(context).edit().putString(PENDING, array.toString()).apply()
    }

    @Synchronized fun examples(context: Context): List<StyleExample> {
        val array = runCatching { JSONArray(prefs(context).getString(EXAMPLES, "[]")) }.getOrElse { JSONArray() }
        return buildList {
            for (i in 0 until array.length()) {
                val o = array.optJSONObject(i) ?: continue
                add(StyleExample(o.optString("incoming"), o.optString("reply")))
            }
        }
    }

    @Synchronized fun addExample(context: Context, incoming: String, reply: String) {
        val all = examples(context).toMutableList()
        all.add(StyleExample(incoming.trim(), reply.trim()))
        saveExamples(context, all.takeLast(100))
    }

    fun learnApprovedReply(context: Context, incoming: String, reply: String) {
        if (incoming.isNotBlank() && reply.isNotBlank()) addExample(context, incoming, reply)
    }

    private fun saveExamples(context: Context, examples: List<StyleExample>) {
        val array = JSONArray()
        examples.forEach { array.put(JSONObject().apply { put("incoming", it.incoming); put("reply", it.reply) }) }
        prefs(context).edit().putString(EXAMPLES, array.toString()).apply()
    }
}

/** Live quick-reply action is held in memory; Android PendingIntent cannot be reconstructed later. */
object ReplyActionStore {
    private val actions = ConcurrentHashMap<String, Notification.Action>()

    fun put(id: String, action: Notification.Action) { actions[id] = action }

    fun send(context: Context, id: String, text: String): Boolean {
        val action = actions[id] ?: return false
        val remoteInputs = action.remoteInputs ?: return false
        if (remoteInputs.isEmpty()) return false
        return try {
            val fillIn = Intent()
            val results = Bundle().apply { putCharSequence(remoteInputs[0].resultKey, text) }
            RemoteInput.addResultsToIntent(remoteInputs, fillIn, results)
            action.actionIntent.send(context, 0, fillIn)
            actions.remove(id)
            true
        } catch (_: PendingIntent.CanceledException) {
            false
        } catch (_: Exception) {
            false
        }
    }
}

/** Offline rule-based starter, transparently not a full language model. */
object LocalReplyEngine {
    fun suggest(incoming: String, examples: List<StyleExample>): String {
        val message = incoming.lowercase()
        val learnedReplies = examples.joinToString(" ") { it.reply.lowercase() }

        var reply = when {
            listOf("nasılsın", "naber", "ne haber", "nasilsin").any(message::contains) ->
                "İyiyim, çok şükür. Sen nasılsın?"
            listOf("müsait", "musait", "kahve", "buluş", "bulus", "akşam", "aksam").any(message::contains) ->
                "Olur, ne zaman düşünüyorsun?"
            listOf("teşekkür", "tesekkur", "sağ ol", "sag ol", "eyvallah").any(message::contains) ->
                "Rica ederim, ne demek."
            listOf("neredesin", "nerdesin", "kaçta", "kacta").any(message::contains) ->
                "Birazdan netleştirip sana haber vereyim."
            listOf("gelebilir misin", "geliyor musun", "gelir misin").any(message::contains) ->
                "Duruma bakıp sana haber vereyim."
            message.contains("acil") ->
                "Mesajını gördüm. İlk fırsatta dönüş yapacağım."
            message.contains("?") ->
                "Bir bakayım, sana net cevap vereyim."
            else ->
                "Tamamdır, mesajını gördüm. Sana birazdan dönüş yapayım."
        }

        if (learnedReplies.contains("kardeşim") && !reply.lowercase().contains("kardeşim") &&
            listOf("müsait", "kahve", "akşam", "aksam", "geliyor musun").any(message::contains)) {
            reply = "Kardeşim, " + reply.replaceFirstChar { it.lowercase() }
        }
        if ((learnedReplies.contains("🙂") || learnedReplies.contains("😊")) &&
            !message.contains("acil") && !reply.contains("🙂") && !reply.contains("😊")) {
            reply += " 🙂"
        }
        return reply
    }
}
