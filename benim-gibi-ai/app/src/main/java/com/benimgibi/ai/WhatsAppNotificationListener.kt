package com.benimgibi.ai

import android.app.Notification
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification

class WhatsAppNotificationListener : NotificationListenerService() {
    override fun onNotificationPosted(sbn: StatusBarNotification) {
        if (sbn.packageName != "com.whatsapp" && sbn.packageName != "com.whatsapp.w4b") return

        val notification = sbn.notification ?: return
        val extras = notification.extras ?: return
        val sender = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString()?.trim().orEmpty()
        val message = (extras.getCharSequence(Notification.EXTRA_BIG_TEXT)
            ?: extras.getCharSequence(Notification.EXTRA_TEXT))?.toString()?.trim().orEmpty()
        if (sender.isBlank() || message.isBlank()) return

        val replyAction = notification.actions
            ?.firstOrNull { action -> !action.remoteInputs.isNullOrEmpty() }
        if (replyAction != null) ReplyActionStore.put(sbn.key, replyAction)

        val old = LocalStore.pending(this).firstOrNull { it.id == sbn.key }
        val draft = old?.draft?.takeIf { it.isNotBlank() }
            ?: LocalReplyEngine.suggest(message, LocalStore.examples(this))
        LocalStore.upsert(this, PendingMessage(
            id = sbn.key,
            sender = sender,
            message = message,
            draft = draft,
            timestamp = sbn.postTime,
            canReply = replyAction != null
        ))
    }
}
