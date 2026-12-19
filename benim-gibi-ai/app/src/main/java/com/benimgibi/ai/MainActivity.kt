package com.benimgibi.ai

import android.app.Activity
import android.app.AlertDialog
import android.content.ComponentName
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.provider.Settings
import android.text.Editable
import android.text.TextWatcher
import android.view.Gravity
import android.view.View
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class MainActivity : Activity() {
    private val bg = Color.rgb(13, 16, 24)
    private val panel = Color.rgb(25, 30, 43)
    private val panel2 = Color.rgb(33, 39, 54)
    private val purple = Color.rgb(167, 139, 250)
    private val white = Color.rgb(245, 246, 250)
    private val muted = Color.rgb(162, 169, 185)
    private lateinit var content: LinearLayout

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = bg
        window.navigationBarColor = bg
        render()
    }

    override fun onResume() {
        super.onResume()
        if (::content.isInitialized) render()
    }

    private fun render() {
        val scroll = ScrollView(this).apply { setBackgroundColor(bg); isFillViewport = true }
        content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(22), dp(20), dp(30))
        }
        scroll.addView(content)
        setContentView(scroll)

        addText("BENİM GİBİ AI", 25, white, true)
        addText("Kişisel WhatsApp cevap asistanın", 14, muted)
        space(18)

        val enabled = isNotificationAccessEnabled()
        card {
            row(parent = this) {
                addText("WhatsApp bağlantısı", 17, white, true, this)
                val status = if (enabled) "ERİŞİM AÇIK" else "İZİN GEREKLİ"
                addText(status, 11, if (enabled) Color.rgb(74, 222, 128) else Color.rgb(251, 191, 36), true, this)
            }
            space(7, this)
            addText(
                if (enabled) "Bildirim erişimi açık. Yeni WhatsApp bildirimleri geldiğinde burada görünecek."
                else "Mesajları algılamak için Android bildirim erişimini açmalısın.",
                13, muted, parent = this
            )
            space(12, this)
            addButton(if (enabled) "İzin ayarlarını aç" else "WhatsApp bildirim erişimini aç", purple, this) {
                startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
            }
        }

        space(14)
        row {
            metric("${LocalStore.pending(this@MainActivity).size}", "Bekleyen cevap", this)
            metric("${LocalStore.examples(this@MainActivity).size}", "Öğrenilen örnek", this)
        }
        space(14)
        card {
            addText("Senin konuşma tarzın", 17, white, true, this)
            space(5, this)
            addText("Örnek konuşmalar ve onayladığın cevaplar telefonda saklanır. Dışarı gönderilmez.", 13, muted, parent = this)
            space(11, this)
            addButton("Örnek konuşma ekle", panel2, this) { showAddExampleDialog() }
        }
        space(18)
        row {
            addText("Bekleyen mesajlar", 19, white, true, this)
            addButton("Yenile", panel2, this) { render() }
        }

        val messages = LocalStore.pending(this)
        if (messages.isEmpty()) {
            card {
                addText("Henüz mesaj yok", 16, white, true, this)
                space(5, this)
                addText("WhatsApp'ta bildirimleri açık bir mesaj geldiğinde taslak burada oluşacak.", 13, muted, parent = this)
            }
        } else {
            messages.forEach { item -> messageCard(item) }
        }
        space(16)
        addText("Güvenlik notu", 14, white, true)
        addText("Uygulama hiçbir mesajı kendiliğinden göndermez. Gönderim yalnızca sen ‘Onayla ve gönder’ düğmesine bastığında denenir. Telefon yeniden başlatılırsa veya uygulama kapanıp bellek temizlenirse eski hızlı yanıt eylemi geçersiz olabilir; yeni bildirim beklemen gerekebilir.", 12, muted)
    }

    private fun messageCard(item: PendingMessage) {
        card {
            row(parent = this) {
                addText(item.sender, 16, white, true, this)
                addText(SimpleDateFormat("HH:mm", Locale.getDefault()).format(Date(item.timestamp)), 11, muted, parent = this)
            }
            space(8, this)
            addText(item.message, 14, white, parent = this)
            space(10, this)
            addText("Önerilen cevap · göndermeden önce düzenle", 11, purple, true, this)
            val input = EditText(this@MainActivity).apply {
                setText(item.draft)
                setTextColor(white)
                setHintTextColor(muted)
                textSize = 14f
                minLines = 2
                maxLines = 5
                gravity = Gravity.TOP
                setPadding(dp(12), dp(10), dp(12), dp(10))
                background = rounded(panel2, 12)
            }
            addView(input, LinearLayout.LayoutParams(-1, -2).apply { topMargin = dp(7) })
            input.addTextChangedListener(object : TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) = Unit
                override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                    LocalStore.updateDraft(this@MainActivity, item.id, s?.toString().orEmpty())
                }
                override fun afterTextChanged(s: Editable?) = Unit
            })
            space(10, this)
            if (!item.canReply) {
                addText("Bu bildirimde WhatsApp hızlı yanıt eylemi bulunamadı. Taslağı kopyalayıp WhatsApp'ta elle gönderebilirsin.", 12, Color.rgb(251, 191, 36), parent = this)
                space(8, this)
            }
            row(parent = this) {
                addButton("Kopyala", panel2, this) {
                    val clipboard = getSystemService(CLIPBOARD_SERVICE) as android.content.ClipboardManager
                    clipboard.setPrimaryClip(android.content.ClipData.newPlainText("Cevap", input.text.toString()))
                    Toast.makeText(this@MainActivity, "Cevap kopyalandı", Toast.LENGTH_SHORT).show()
                }
                addButton("Onayla ve gönder", if (item.canReply) Color.rgb(110, 82, 210) else panel2, this, enabled = item.canReply) {
                    val response = input.text.toString().trim()
                    if (response.isBlank()) {
                        Toast.makeText(this@MainActivity, "Önce bir cevap yaz", Toast.LENGTH_SHORT).show()
                    } else {
                        val sent = ReplyActionStore.send(this@MainActivity, item.id, response)
                        if (sent) {
                            LocalStore.learnApprovedReply(this@MainActivity, item.message, response)
                            LocalStore.remove(this@MainActivity, item.id)
                            Toast.makeText(this@MainActivity, "WhatsApp'a yanıt gönderildi", Toast.LENGTH_SHORT).show()
                            render()
                        } else {
                            Toast.makeText(this@MainActivity, "Hızlı yanıt bağlantısı artık geçerli değil. Yeni WhatsApp bildirimi geldiğinde tekrar dene.", Toast.LENGTH_LONG).show()
                        }
                    }
                }
            }
        }
        space(12)
    }

    private fun showAddExampleDialog() {
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(8), dp(20), dp(4))
        }
        val incoming = EditText(this).apply {
            hint = "Karşı tarafın mesajı"
            minLines = 2
            setTextColor(Color.BLACK)
        }
        val reply = EditText(this).apply {
            hint = "Senin verdiğin cevap"
            minLines = 2
            setTextColor(Color.BLACK)
        }
        box.addView(incoming)
        box.addView(reply)
        AlertDialog.Builder(this)
            .setTitle("Konuşma örneği ekle")
            .setMessage("Bu örnekler yalnızca cihazında saklanır.")
            .setView(box)
            .setNegativeButton("Vazgeç", null)
            .setPositiveButton("Kaydet") { _, _ ->
                val a = incoming.text.toString().trim()
                val b = reply.text.toString().trim()
                if (a.isBlank() || b.isBlank()) {
                    Toast.makeText(this, "İki alanı da doldur", Toast.LENGTH_SHORT).show()
                } else {
                    LocalStore.addExample(this, a, b)
                    Toast.makeText(this, "Örnek kaydedildi", Toast.LENGTH_SHORT).show()
                    render()
                }
            }.show()
    }

    private fun isNotificationAccessEnabled(): Boolean {
        val flat = Settings.Secure.getString(contentResolver, "enabled_notification_listeners") ?: return false
        val component = ComponentName(this, WhatsAppNotificationListener::class.java).flattenToString()
        return flat.split(":").any { it.equals(component, ignoreCase = true) }
    }

    private fun card(block: LinearLayout.() -> Unit) {
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(15), dp(15), dp(15), dp(15))
            background = rounded(panel, 18)
        }
        content.addView(layout, LinearLayout.LayoutParams(-1, -2))
        layout.block()
    }

    private fun row(parent: LinearLayout = content, block: LinearLayout.() -> Unit) {
        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        parent.addView(layout, LinearLayout.LayoutParams(-1, -2))
        layout.block()
    }

    private fun metric(value: String, label: String, parent: LinearLayout) {
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(14), dp(13), dp(14), dp(13))
            background = rounded(panel, 16)
        }
        parent.addView(box, LinearLayout.LayoutParams(0, -2, 1f).apply { marginEnd = dp(7) })
        addText(value, 23, white, true, box)
        addText(label, 11, muted, parent = box)
    }

    private fun addText(text: String, size: Int, color: Int, bold: Boolean = false, parent: LinearLayout = content) {
        val view = TextView(this).apply {
            this.text = text
            textSize = size.toFloat()
            setTextColor(color)
            if (bold) setTypeface(typeface, Typeface.BOLD)
            includeFontPadding = true
        }
        parent.addView(view, LinearLayout.LayoutParams(-1, -2))
    }

    private fun addButton(
        label: String, color: Int, parent: LinearLayout, enabled: Boolean = true, action: () -> Unit
    ) {
        val button = android.widget.Button(this).apply {
            text = label
            isAllCaps = false
            textSize = 12f
            setTextColor(white)
            backgroundTintList = android.content.res.ColorStateList.valueOf(color)
            isEnabled = enabled
            alpha = if (enabled) 1f else 0.45f
            setOnClickListener { action() }
        }
        parent.addView(button, LinearLayout.LayoutParams(0, dp(48), 1f).apply { marginEnd = dp(5) })
    }

    private fun space(height: Int, parent: LinearLayout = content) {
        parent.addView(View(this), LinearLayout.LayoutParams(1, dp(height)))
    }

    private fun rounded(color: Int, radius: Int) = GradientDrawable().apply {
        setColor(color)
        cornerRadius = dp(radius).toFloat()
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
