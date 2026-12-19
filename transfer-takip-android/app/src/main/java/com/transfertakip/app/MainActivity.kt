package com.transfertakip.app

import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.Rect
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.provider.MediaStore
import android.text.InputType
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.CheckBox
import android.widget.EditText
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.Text
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs

private data class ProductLine(
    val code: String,
    val name: String,
    var quantity: Int,
    val checkedUnits: MutableList<Boolean>
) {
    val completedUnits: Int get() = checkedUnits.count { it }
    val missingUnits: Int get() = (quantity - completedUnits).coerceAtLeast(0)
    val isCompleted: Boolean get() = missingUnits == 0
}

private data class TransferRecord(
    val id: Long,
    val direction: String,
    val storeName: String,
    val photoPath: String?,
    val createdAt: Long,
    val products: MutableList<ProductLine>,
    var closed: Boolean
) {
    val totalUnits: Int get() = products.sumOf { it.quantity }
    val completedUnits: Int get() = products.sumOf { it.completedUnits }
    val missingUnits: Int get() = products.sumOf { it.missingUnits }
    val completedProducts: Int get() = products.count { it.isCompleted }
    val allProductsChecked: Boolean get() = products.isNotEmpty() && products.all { it.isCompleted }
}

private data class OcrLine(val value: String, val bounds: Rect)

class MainActivity : Activity() {
    private val transfers = mutableListOf<TransferRecord>()
    private var selectedTab = "Gelen"
    private var pendingPhotoPath: String? = null
    private val detectedProducts = mutableListOf<ProductLine>()
    private var photoLabel: TextView? = null
    private var previewContainer: LinearLayout? = null
    private var previewCount: TextView? = null
    private var saveRecordButton: Button? = null
    private var storeNameInput: EditText? = null

    private val recognizer by lazy {
        TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)
    }

    private val ink = Color.rgb(25, 43, 66)
    private val inkSoft = Color.rgb(91, 108, 129)
    private val teal = Color.rgb(16, 170, 186)
    private val tealDark = Color.rgb(8, 133, 151)
    private val green = Color.rgb(18, 162, 103)
    private val red = Color.rgb(208, 75, 77)
    private val canvas = Color.rgb(244, 247, 251)
    private val border = Color.rgb(229, 235, 241)
    private val white = Color.WHITE

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.rgb(17, 157, 174)
        window.navigationBarColor = Color.rgb(226, 244, 247)
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
        loadTransfers()
        renderMainScreen()
    }

    override fun onDestroy() {
        recognizer.close()
        super.onDestroy()
    }

    // MARK: Main dashboard

    private fun renderMainScreen() {
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(canvas)
            setPadding(dp(16), dp(13), dp(16), dp(12))
        }

        val hero = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(18), dp(20), dp(18))
            background = gradient(
                intArrayOf(Color.rgb(21, 50, 75), Color.rgb(14, 124, 144)),
                22
            )
            elevation = dp(3).toFloat()
        }
        hero.addView(TextView(this).apply {
            text = "MAĞAZALAR ARASI"
            textSize = 10f
            letterSpacing = 0.16f
            setTextColor(Color.rgb(174, 226, 233))
            typeface = Typeface.DEFAULT_BOLD
        })
        hero.addView(TextView(this).apply {
            text = "Transfer Takip"
            textSize = 25f
            setTextColor(white)
            typeface = Typeface.create("sans-serif", Typeface.BOLD)
            setPadding(0, dp(3), 0, dp(3))
        })
        hero.addView(TextView(this).apply {
            text = "Ürünleri say, tek tek onayla, eksikleri takip et."
            textSize = 12f
            setTextColor(Color.rgb(222, 239, 243))
        })
        root.addView(hero, LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(15)
        })

        val incomingCount = transfers.count { it.direction == "Gelen" && !it.closed }
        val outgoingCount = transfers.count { it.direction == "Giden" && !it.closed }
        val completedCount = transfers.count { it.closed }

        val tabsCard = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(dp(5), dp(5), dp(5), dp(5))
            background = rounded(white, 16)
            elevation = dp(2).toFloat()
        }

        val incoming = tabButton("Gelen", incomingCount)
        val outgoing = tabButton("Giden", outgoingCount)
        val completed = tabButton("Tamamlanan", completedCount)

        tabsCard.addView(incoming, tabWeight())
        tabsCard.addView(outgoing, tabWeight())
        tabsCard.addView(completed, tabWeight())
        listOf(
            incoming to "Gelen",
            outgoing to "Giden",
            completed to "Tamamlanan"
        ).forEach { (button, tab) ->
            styleTab(button, selectedTab == tab)
            button.setOnClickListener {
                selectedTab = tab
                renderMainScreen()
            }
        }
        root.addView(tabsCard, LinearLayout.LayoutParams(-1, dp(57)).apply {
            bottomMargin = dp(13)
        })

        val headerRow = horizontalRow()
        headerRow.addView(TextView(this).apply {
            text = when (selectedTab) {
                "Gelen" -> "Gelen transferler"
                "Giden" -> "Giden transferler"
                else -> "Tamamlanan transferler"
            }
            textSize = 17f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(ink)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        headerRow.addView(TextView(this).apply {
            text = when (selectedTab) {
                "Gelen" -> "$incomingCount bekliyor"
                "Giden" -> "$outgoingCount bekliyor"
                else -> "$completedCount kayıt"
            }
            textSize = 11f
            setTextColor(inkSoft)
            gravity = Gravity.CENTER_VERTICAL
        })
        root.addView(headerRow, LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(10)
            leftMargin = dp(3)
            rightMargin = dp(3)
        })

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            clipToPadding = false
            setPadding(0, dp(2), 0, dp(6))
        }
        val cards = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        scroll.addView(cards)
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))

        val visible = when (selectedTab) {
            "Tamamlanan" -> transfers.filter { it.closed }
            else -> transfers.filter { it.direction == selectedTab && !it.closed }
        }.sortedByDescending { it.createdAt }

        if (visible.isEmpty()) {
            cards.addView(emptyState())
        } else {
            visible.forEach { cards.addView(transferCard(it)) }
        }

        val addButton = premiumButton(
            if (selectedTab == "Gelen") "+  Yeni Gelen Transfer" else if (selectedTab == "Giden") "+  Yeni Giden Transfer" else "+  Yeni Transfer",
            tealDark
        ).apply {
            textSize = 15f
            setOnClickListener {
                if (selectedTab == "Tamamlanan") {
                    AlertDialog.Builder(this@MainActivity)
                        .setTitle("Transfer yönü")
                        .setItems(arrayOf("Gelen Transfer", "Giden Transfer")) { _, which ->
                            showAddDialog(if (which == 0) "Gelen" else "Giden")
                        }
                        .setNegativeButton("Vazgeç", null)
                        .show()
                } else {
                    showAddDialog(selectedTab)
                }
            }
        }
        root.addView(addButton, LinearLayout.LayoutParams(-1, dp(54)).apply {
            topMargin = dp(8)
        })

        setContentView(root)
    }

    private fun emptyState(): View {
        val empty = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(dp(20), dp(34), dp(20), dp(34))
            background = rounded(white, 20)
        }
        empty.addView(TextView(this).apply {
            text = "▤"
            textSize = 35f
            setTextColor(teal)
            gravity = Gravity.CENTER
        })
        empty.addView(TextView(this).apply {
            text = when (selectedTab) {
                "Gelen" -> "Gelen transfer bulunmuyor"
                "Giden" -> "Giden transfer bulunmuyor"
                else -> "Henüz tamamlanan transfer yok"
            }
            textSize = 15f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(ink)
            gravity = Gravity.CENTER
            setPadding(0, dp(7), 0, dp(4))
        })
        empty.addView(TextView(this).apply {
            text = "Mağaza adını yazıp ürün listesinin fotoğrafını ekleyerek başlayabilirsin."
            textSize = 12f
            setTextColor(inkSoft)
            gravity = Gravity.CENTER
        })
        return empty
    }

    private fun transferCard(record: TransferRecord): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), dp(15), dp(16), dp(14))
            background = rounded(white, 19)
            elevation = dp(2).toFloat()
            isClickable = true
            isFocusable = true
        }

        val top = horizontalRow()
        val avatar = TextView(this).apply {
            text = record.storeName.take(1).uppercase(Locale("tr", "TR"))
            textSize = 17f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(tealDark)
            gravity = Gravity.CENTER
            background = rounded(Color.rgb(229, 247, 249), 14)
        }
        top.addView(avatar, LinearLayout.LayoutParams(dp(46), dp(46)))

        val nameBlock = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(11), 0, 0, 0)
        }
        nameBlock.addView(TextView(this).apply {
            text = record.storeName
            textSize = 16f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(ink)
        })
        nameBlock.addView(TextView(this).apply {
            text = if (record.direction == "Gelen") "GELEN TRANSFER" else "GİDEN TRANSFER"
            textSize = 9f
            letterSpacing = 0.08f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(if (record.direction == "Gelen") tealDark else Color.rgb(91, 116, 176))
        })
        top.addView(nameBlock, LinearLayout.LayoutParams(0, -2, 1f))

        val statusText = when {
            record.closed && record.missingUnits > 0 -> "EKSİKLİ"
            record.closed -> "TAMAMLANDI"
            else -> "DEVAM EDİYOR"
        }
        val statusColor = when {
            record.closed && record.missingUnits > 0 -> red
            record.closed -> green
            else -> tealDark
        }
        top.addView(statusPill(statusText, statusColor))
        card.addView(top)

        val productCount = record.products.size
        card.addView(TextView(this).apply {
            text = "$productCount ürün satırı   •   ${record.completedUnits}/${record.totalUnits} adet onaylandı"
            textSize = 12f
            setTextColor(inkSoft)
            setPadding(0, dp(15), 0, dp(8))
        })

        val percent = if (record.totalUnits == 0) 0 else (record.completedUnits * 100 / record.totalUnits)
        val progressTrack = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            background = rounded(border, 20)
            clipToOutline = true
        }
        if (percent > 0) {
            progressTrack.addView(View(this).apply {
                background = rounded(green, 20)
            }, LinearLayout.LayoutParams(0, dp(7), percent.toFloat()))
        }
        if (percent < 100) {
            progressTrack.addView(View(this), LinearLayout.LayoutParams(0, dp(7), (100 - percent).coerceAtLeast(1).toFloat()))
        }
        card.addView(progressTrack, LinearLayout.LayoutParams(-1, dp(7)).apply {
            bottomMargin = dp(10)
        })

        val bottom = horizontalRow()
        bottom.addView(TextView(this).apply {
            text = SimpleDateFormat("dd.MM.yyyy  •  HH:mm", Locale("tr", "TR")).format(Date(record.createdAt))
            textSize = 11f
            setTextColor(inkSoft)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        bottom.addView(TextView(this).apply {
            text = if (record.closed && record.missingUnits > 0) "Eksik ${record.missingUnits} adet  ›" else "Ürün Listesi  ›"
            textSize = 12f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(if (record.closed && record.missingUnits > 0) red else tealDark)
        })
        card.addView(bottom)
        card.setOnClickListener { renderProductList(record.id) }
        card.layoutParams = LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(12)
        }
        return card
    }

    // MARK: Product checklist

    private fun renderProductList(transferId: Long) {
        val record = transfers.firstOrNull { it.id == transferId } ?: run {
            renderMainScreen()
            return
        }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(canvas)
            setPadding(dp(15), dp(13), dp(15), dp(12))
        }

        val header = horizontalRow()
        val back = premiumButton("‹", white).apply {
            textSize = 27f
            setTextColor(ink)
            setPadding(0, 0, 0, dp(3))
            setOnClickListener { renderMainScreen() }
        }
        header.addView(back, LinearLayout.LayoutParams(dp(47), dp(45)))
        val title = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(9), 0, 0, 0)
        }
        title.addView(TextView(this).apply {
            text = "Ürün Listesi"
            textSize = 20f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(ink)
        })
        title.addView(TextView(this).apply {
            text = record.storeName
            textSize = 11f
            setTextColor(inkSoft)
        })
        header.addView(title, LinearLayout.LayoutParams(0, -2, 1f))
        header.addView(statusPill(
            if (record.closed && record.missingUnits > 0) "EKSİKLİ" else if (record.closed) "TAMAMLANDI" else "AÇIK",
            if (record.closed && record.missingUnits > 0) red else if (record.closed) green else tealDark
        ))
        root.addView(header, LinearLayout.LayoutParams(-1, dp(51)).apply {
            bottomMargin = dp(12)
        })

        val summary = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), dp(15), dp(16), dp(15))
            background = gradient(
                intArrayOf(Color.rgb(23, 54, 78), Color.rgb(16, 126, 144)),
                18
            )
        }
        summary.addView(TextView(this).apply {
            text = "TRANSFER İLERLEMESİ"
            textSize = 9f
            letterSpacing = 0.14f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(Color.rgb(185, 227, 231))
        })
        summary.addView(TextView(this).apply {
            text = "${record.completedUnits} / ${record.totalUnits} adet"
            textSize = 23f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(white)
            setPadding(0, dp(3), 0, dp(2))
        })
        summary.addView(TextView(this).apply {
            text = if (record.closed && record.missingUnits > 0) {
                "Eksik ürün: ${record.missingUnits} adet"
            } else if (record.closed) {
                "Tüm ürün adetleri tamamlandı."
            } else {
                "${record.products.count { it.isCompleted }} / ${record.products.size} ürün satırı tamamlandı"
            }
            textSize = 12f
            setTextColor(Color.rgb(226, 243, 245))
        })
        root.addView(summary, LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(13)
        })

        val sectionLabel = TextView(this).apply {
            text = "ÜRÜN KONTROLÜ"
            textSize = 10f
            letterSpacing = 0.13f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(inkSoft)
            setPadding(dp(4), 0, 0, dp(8))
        }
        root.addView(sectionLabel)

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            clipToPadding = false
        }
        val products = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }
        scroll.addView(products)
        record.products.forEachIndexed { index, product ->
            products.addView(productCard(record.id, index, product, record.closed))
        }
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))

        val footer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(0, dp(9), 0, 0)
        }
        if (record.closed) {
            if (record.missingUnits > 0) {
                footer.addView(TextView(this).apply {
                    text = "Eksik adetler kaydedildi. Transfer tamamlandı olarak arşivlendi."
                    textSize = 11f
                    setTextColor(red)
                    gravity = Gravity.CENTER
                    setPadding(dp(6), 0, dp(6), dp(8))
                })
            }
            footer.addView(premiumButton("Transferi Yeniden Aç", white).apply {
                setTextColor(ink)
                setOnClickListener {
                    record.closed = false
                    saveTransfers()
                    renderProductList(record.id)
                }
            }, LinearLayout.LayoutParams(-1, dp(51)))
        } else {
            footer.addView(premiumButton("TRANSFERİ TAMAMLA", tealDark).apply {
                textSize = 14f
                setOnClickListener { finishTransfer(record) }
            }, LinearLayout.LayoutParams(-1, dp(53)))
        }
        root.addView(footer)
        setContentView(root)
    }

    private fun productCard(
        transferId: Long,
        productIndex: Int,
        product: ProductLine,
        readOnly: Boolean
    ): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(14), dp(13), dp(14), dp(12))
            background = rounded(white, 17)
            elevation = dp(1).toFloat()
        }

        val heading = horizontalRow()
        heading.addView(TextView(this).apply {
            text = product.name
            textSize = 14f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(ink)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        heading.addView(statusPill(
            if (product.isCompleted) "TAMAM" else "KALAN ${product.missingUnits}",
            if (product.isCompleted) green else if (readOnly) red else tealDark
        ))
        card.addView(heading)

        card.addView(TextView(this).apply {
            text = "Ürün kodu  •  ${product.code}"
            textSize = 11f
            setTextColor(inkSoft)
            setPadding(0, dp(4), 0, dp(9))
        })

        val quantityRow = horizontalRow()
        quantityRow.addView(TextView(this).apply {
            text = "Beklenen adet"
            textSize = 12f
            setTextColor(inkSoft)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        val quantityButton = premiumButton("${product.quantity}  ✎", Color.rgb(235, 248, 250)).apply {
            textSize = 13f
            setTextColor(tealDark)
            isEnabled = !readOnly
            setOnClickListener { editProductQuantity(transferId, productIndex) }
        }
        quantityRow.addView(quantityButton, LinearLayout.LayoutParams(dp(100), dp(39)))
        card.addView(quantityRow)

        card.addView(TextView(this).apply {
            text = "Her adet için kutucuğu işaretle"
            textSize = 10f
            setTextColor(inkSoft)
            setPadding(0, dp(10), 0, dp(4))
        })

        val checksScroll = HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled = false
        }
        val checks = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }

        product.checkedUnits.forEachIndexed { unitIndex, checked ->
            val check = CheckBox(this).apply {
                text = " ${unitIndex + 1}"
                textSize = 13f
                isChecked = checked
                isEnabled = !readOnly
                buttonTintList = ColorStateList.valueOf(if (checked) green else tealDark)
                setPadding(dp(1), 0, dp(7), 0)
                setOnCheckedChangeListener { _, value ->
                    setUnitChecked(transferId, productIndex, unitIndex, value)
                }
            }
            checks.addView(check, LinearLayout.LayoutParams(-2, dp(43)))
        }
        checksScroll.addView(checks)
        card.addView(checksScroll)

        card.addView(TextView(this).apply {
            text = if (product.isCompleted) {
                "✓ Bu ürünün bütün adetleri onaylandı"
            } else {
                "${product.completedUnits} onaylandı  •  ${product.missingUnits} adet bekliyor"
            }
            textSize = 11f
            setTextColor(if (product.isCompleted) green else inkSoft)
            setPadding(0, dp(5), 0, 0)
        })

        card.layoutParams = LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(10)
        }
        return card
    }

    private fun editProductQuantity(transferId: Long, productIndex: Int) {
        val record = transfers.firstOrNull { it.id == transferId } ?: return
        val product = record.products.getOrNull(productIndex) ?: return
        val input = EditText(this).apply {
            inputType = InputType.TYPE_CLASS_NUMBER
            setText(product.quantity.toString())
            setSelection(text.length)
            textSize = 18f
            gravity = Gravity.CENTER
        }
        val box = LinearLayout(this).apply {
            setPadding(dp(25), dp(8), dp(25), 0)
            addView(input, LinearLayout.LayoutParams(-1, dp(52)))
        }
        AlertDialog.Builder(this)
            .setTitle("Beklenen adedi düzenle")
            .setMessage("Görselden okunan adet yanlışsa doğru miktarı yaz.")
            .setView(box)
            .setNegativeButton("Vazgeç", null)
            .setPositiveButton("Kaydet") { _, _ ->
                val newQuantity = input.text.toString().toIntOrNull()
                if (newQuantity == null || newQuantity !in 1..999) {
                    Toast.makeText(this, "1 ile 999 arasında adet yaz.", Toast.LENGTH_LONG).show()
                    return@setPositiveButton
                }
                val oldChecked = product.checkedUnits.count { it }
                product.quantity = newQuantity
                product.checkedUnits = resizedChecks(product.checkedUnits, newQuantity)
                if (oldChecked > newQuantity) {
                    Toast.makeText(this, "Adet azaltıldığı için fazla işaretler kaldırıldı.", Toast.LENGTH_LONG).show()
                }
                if (record.products.all { it.isCompleted }) record.closed = true
                saveTransfers()
                renderProductList(transferId)
            }
            .show()
    }

    private fun resizedChecks(old: MutableList<Boolean>, newSize: Int): MutableList<Boolean> {
        val next = MutableList(newSize) { index -> old.getOrNull(index) ?: false }
        return next
    }

    private fun setUnitChecked(transferId: Long, productIndex: Int, unitIndex: Int, checked: Boolean) {
        val record = transfers.firstOrNull { it.id == transferId } ?: return
        if (record.closed) return
        val product = record.products.getOrNull(productIndex) ?: return
        if (unitIndex !in product.checkedUnits.indices) return

        product.checkedUnits[unitIndex] = checked
        if (record.products.all { it.isCompleted }) {
            record.closed = true
            Toast.makeText(this, "Tüm ürün adetleri tamamlandı. Transfer tamamlandı.", Toast.LENGTH_LONG).show()
        }
        saveTransfers()
        renderProductList(transferId)
    }

    private fun finishTransfer(record: TransferRecord) {
        val missing = record.missingUnits
        if (missing == 0) {
            record.closed = true
            saveTransfers()
            renderMainScreen()
            Toast.makeText(this, "Transfer tamamlandı.", Toast.LENGTH_SHORT).show()
            return
        }

        val detail = record.products
            .filter { it.missingUnits > 0 }
            .joinToString("\n") { "${it.name}: ${it.missingUnits} adet eksik" }

        AlertDialog.Builder(this)
            .setTitle("Eksik ürün var")
            .setMessage(
                "Beklenen: ${record.totalUnits} adet\n" +
                "İşaretlenen: ${record.completedUnits} adet\n" +
                "Eksik: $missing adet\n\n$detail\n\n" +
                "Eksikleri kaydedip transferi tamamlananlara taşımak istiyor musun?"
            )
            .setNegativeButton("Kontrole Devam Et", null)
            .setPositiveButton("Eksikle Tamamla") { _, _ ->
                record.closed = true
                saveTransfers()
                selectedTab = "Tamamlanan"
                renderMainScreen()
                Toast.makeText(this, "$missing adet eksik olarak kaydedildi.", Toast.LENGTH_LONG).show()
            }
            .show()
    }

    // MARK: New transfer and image OCR

    private fun showAddDialog(direction: String) {
        pendingPhotoPath = null
        detectedProducts.clear()

        val form = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(5), dp(18), dp(8))
        }

        form.addView(TextView(this).apply {
            text = "MAĞAZA ADI"
            textSize = 10f
            letterSpacing = 0.12f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(inkSoft)
            setPadding(0, 0, 0, dp(6))
        })
        storeNameInput = EditText(this).apply {
            hint = "Örnek: Fatih"
            textSize = 15f
            inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_WORDS
            setTextColor(ink)
            background = rounded(canvas, 12)
            setPadding(dp(13), dp(9), dp(13), dp(9))
        }
        form.addView(storeNameInput, LinearLayout.LayoutParams(-1, dp(49)))

        form.addView(TextView(this).apply {
            text = "Ürün listesinin fotoğrafını ekle. Ürün kodu, adı ve adedi otomatik okunur."
            textSize = 12f
            setTextColor(inkSoft)
            setPadding(0, dp(13), 0, dp(10))
        })

        photoLabel = TextView(this).apply {
            text = "Henüz görsel seçilmedi"
            textSize = 12f
            setTextColor(inkSoft)
            setPadding(0, dp(4), 0, dp(8))
        }
        form.addView(photoLabel)

        val photoButtons = horizontalRow()
        val camera = premiumButton("Kamera", Color.rgb(235, 248, 250)).apply {
            setTextColor(tealDark)
        }
        val gallery = premiumButton("Galeriden Seç", Color.rgb(235, 248, 250)).apply {
            setTextColor(tealDark)
        }
        photoButtons.addView(camera, weightedActionParams())
        photoButtons.addView(space(dp(8)))
        photoButtons.addView(gallery, weightedActionParams())
        form.addView(photoButtons)

        previewCount = TextView(this).apply {
            textSize = 13f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(green)
            setPadding(0, dp(14), 0, dp(6))
        }
        form.addView(previewCount)
        previewContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }
        form.addView(previewContainer)

        val scroll = ScrollView(this).apply {
            addView(form)
            isFillViewport = false
        }

        val dialog = AlertDialog.Builder(this)
            .setTitle(if (direction == "Gelen") "Gelen Transfer Ekle" else "Giden Transfer Ekle")
            .setView(scroll)
            .setNegativeButton("Vazgeç", null)
            .setPositiveButton("Listeyi Kaydet", null)
            .create()

        camera.setOnClickListener {
            try {
                startActivityForResult(Intent(MediaStore.ACTION_IMAGE_CAPTURE), REQUEST_CAMERA)
            } catch (_: Exception) {
                Toast.makeText(this, "Kamera açılamadı.", Toast.LENGTH_SHORT).show()
            }
        }
        gallery.setOnClickListener {
            val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                addCategory(Intent.CATEGORY_OPENABLE)
                type = "image/*"
            }
            startActivityForResult(intent, REQUEST_GALLERY)
        }

        dialog.setOnShowListener {
            saveRecordButton = dialog.getButton(AlertDialog.BUTTON_POSITIVE)
            saveRecordButton?.isEnabled = false
            saveRecordButton?.setOnClickListener {
                val store = storeNameInput?.text?.toString()?.trim().orEmpty()
                if (store.isBlank()) {
                    storeNameInput?.error = "Mağaza adını yazmalısın."
                    return@setOnClickListener
                }
                if (pendingPhotoPath.isNullOrBlank() || detectedProducts.isEmpty()) {
                    Toast.makeText(this, "Önce okunabilir bir ürün listesi görseli seç.", Toast.LENGTH_LONG).show()
                    return@setOnClickListener
                }

                transfers.add(
                    TransferRecord(
                        id = System.currentTimeMillis(),
                        direction = direction,
                        storeName = store,
                        photoPath = pendingPhotoPath,
                        createdAt = System.currentTimeMillis(),
                        products = detectedProducts.map {
                            it.copy(checkedUnits = it.checkedUnits.toMutableList())
                        }.toMutableList(),
                        closed = false
                    )
                )
                saveTransfers()
                dialog.dismiss()
                selectedTab = direction
                renderMainScreen()
            }
        }
        dialog.show()
    }

    private fun runOcr(path: String) {
        photoLabel?.text = "Görsel okunuyor…"
        photoLabel?.setTextColor(tealDark)
        saveRecordButton?.isEnabled = false
        previewCount?.text = ""
        previewContainer?.removeAllViews()

        try {
            val image = InputImage.fromFilePath(this, Uri.fromFile(File(path)))
            recognizer.process(image)
                .addOnSuccessListener { result ->
                    detectedProducts.clear()
                    detectedProducts.addAll(parseProductLines(result))
                    showOcrPreview()
                }
                .addOnFailureListener { error ->
                    photoLabel?.text = "Görsel okunamadı. Daha net bir fotoğraf seç."
                    photoLabel?.setTextColor(red)
                    Toast.makeText(this, error.localizedMessage ?: "Görsel işlenemedi.", Toast.LENGTH_LONG).show()
                }
        } catch (_: Exception) {
            photoLabel?.text = "Görsel açılamadı. Başka bir fotoğraf dene."
            photoLabel?.setTextColor(red)
        }
    }

    private fun parseProductLines(result: Text): MutableList<ProductLine> {
        val lines = result.textBlocks.flatMap { block ->
            block.lines.mapNotNull { line ->
                val rect = line.boundingBox ?: return@mapNotNull null
                OcrLine(line.text.trim(), Rect(rect))
            }
        }.sortedBy { it.bounds.top }

        val codeRegex = Regex("""(?<!\d)(\d{5,14})(?!\d)""")
        val products = mutableListOf<ProductLine>()
        val seenCodes = mutableSetOf<String>()

        for (line in lines) {
            val code = codeRegex.find(line.value)?.groupValues?.getOrNull(1) ?: continue
            if (!seenCodes.add(code)) continue

            val inlineName = cleanProductName(line.value.replace(code, " "))
            val nameLine = if (isProductName(inlineName)) {
                line
            } else {
                lines.asSequence()
                    .filter { it !== line && it.bounds.bottom <= line.bounds.top + 8 }
                    .filter { line.bounds.top - it.bounds.bottom <= 150 }
                    .filter { isProductName(cleanProductName(it.value)) }
                    .maxByOrNull { it.bounds.bottom }
            } ?: continue

            val qtySuffix = Regex("""\s+[1-9]\d{0,2}\s*(?:adet|ad\.?|pcs)?$""", RegexOption.IGNORE_CASE)
            val rawName = nameLine.value.replace(code, " ").replace(qtySuffix, " ")
            val name = cleanProductName(rawName)
            if (!isProductName(name)) continue

            val qtyOnText = Regex("""(?:^|\s)([1-9]\d{0,2})\s*(?:adet|ad\.?|pcs)?$""", RegexOption.IGNORE_CASE)
                .find(nameLine.value)?.groupValues?.getOrNull(1)?.toIntOrNull()

            val rowY = nameLine.bounds.centerY()
            val rowTolerance = maxOf(36, nameLine.bounds.height() * 2)
            val separateQuantity = lines
                .filter { candidate ->
                    candidate !== nameLine &&
                        Regex("""^[1-9]\d{0,2}$""").matches(candidate.value.replace(" ", "")) &&
                        abs(candidate.bounds.centerY() - rowY) <= rowTolerance &&
                        candidate.bounds.centerX() >= nameLine.bounds.left
                }
                .minByOrNull { abs(it.bounds.centerY() - rowY) }
                ?.value?.toIntOrNull()

            val quantity = (qtyOnText ?: separateQuantity ?: 1).coerceIn(1, 999)
            products.add(
                ProductLine(
                    code = code,
                    name = name,
                    quantity = quantity,
                    checkedUnits = MutableList(quantity) { false }
                )
            )
        }
        return products
    }

    private fun cleanProductName(raw: String): String =
        raw.replace(Regex("""\b\d{5,14}\b"""), " ")
            .replace(Regex("""\s+"""), " ")
            .trim(' ', '-', '|', '•', ':', ';')

    private fun isProductName(value: String): Boolean {
        val letters = value.count { it.isLetter() }
        val normalized = value.lowercase(Locale("tr", "TR"))
        return letters >= 4 &&
            normalized !in setOf("ürün kodu", "ürün adı", "adet", "barkod", "toplam") &&
            !Regex("""^\d+$""").matches(value)
    }

    private fun showOcrPreview() {
        if (detectedProducts.isEmpty()) {
            photoLabel?.text = "Ürün satırı okunamadı. Kod ve adın net göründüğü bir fotoğraf seç."
            photoLabel?.setTextColor(red)
            previewCount?.text = ""
            saveRecordButton?.isEnabled = false
            return
        }

        photoLabel?.text = "✓ Görsel okundu"
        photoLabel?.setTextColor(green)
        previewCount?.text = "${detectedProducts.size} ürün bulundu — kontrol et"
        previewContainer?.removeAllViews()

        detectedProducts.forEach { product ->
            val row = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(11), dp(10), dp(11), dp(10))
                background = rounded(canvas, 11)
            }
            row.addView(TextView(this).apply {
                text = product.name
                textSize = 13f
                typeface = Typeface.DEFAULT_BOLD
                setTextColor(ink)
            })
            row.addView(TextView(this).apply {
                text = "Kod: ${product.code}    •    Adet: ${product.quantity}"
                textSize = 11f
                setTextColor(inkSoft)
            })
            previewContainer?.addView(row, LinearLayout.LayoutParams(-1, -2).apply {
                bottomMargin = dp(6)
            })
        }
        saveRecordButton?.isEnabled = true
    }

    // MARK: Persistence and migration

    private fun loadTransfers() {
        val prefs = getSharedPreferences(PREFS, MODE_PRIVATE)
        val raw = prefs.getString(KEY_RECORDS, null) ?: prefs.getString(OLD_KEY_ITEMS, "[]")
        val array = JSONArray(raw)
        for (i in 0 until array.length()) {
            val obj = array.optJSONObject(i) ?: continue
            if (obj.has("products")) {
                val productArray = obj.optJSONArray("products") ?: JSONArray()
                val products = mutableListOf<ProductLine>()
                for (j in 0 until productArray.length()) {
                    val p = productArray.optJSONObject(j) ?: continue
                    val quantity = p.optInt("quantity", 1).coerceIn(1, 999)
                    val checks = mutableListOf<Boolean>()
                    val checkArray = p.optJSONArray("checkedUnits")
                    for (k in 0 until quantity) checks.add(checkArray?.optBoolean(k, false) ?: false)
                    products.add(
                        ProductLine(
                            code = p.optString("code"),
                            name = p.optString("name", "Ürün"),
                            quantity = quantity,
                            checkedUnits = checks
                        )
                    )
                }
                if (products.isNotEmpty()) {
                    val closed = obj.optBoolean("closed", products.all { it.isCompleted })
                    transfers.add(
                        TransferRecord(
                            id = obj.optLong("id"),
                            direction = obj.optString("direction", "Gelen"),
                            storeName = obj.optString("storeName", "Mağaza belirtilmedi"),
                            photoPath = obj.optString("photoPath").takeIf { it.isNotBlank() && it != "null" },
                            createdAt = obj.optLong("createdAt"),
                            products = products,
                            closed = closed
                        )
                    )
                }
            } else {
                val oldName = obj.optString("productName").ifBlank { obj.optString("note", "Eski kayıt") }
                val quantity = obj.optInt("quantity", 1).coerceIn(1, 999)
                val done = obj.optBoolean("completed")
                val product = ProductLine(
                    code = obj.optString("productCode"),
                    name = oldName,
                    quantity = quantity,
                    checkedUnits = MutableList(quantity) { done }
                )
                transfers.add(
                    TransferRecord(
                        id = obj.optLong("id", System.currentTimeMillis() + i),
                        direction = obj.optString("direction", "Gelen"),
                        storeName = obj.optString("storeName", "Mağaza belirtilmedi"),
                        photoPath = obj.optString("photoPath").takeIf { it.isNotBlank() && it != "null" },
                        createdAt = obj.optLong("createdAt", System.currentTimeMillis()),
                        products = mutableListOf(product),
                        closed = done
                    )
                )
            }
        }
    }

    private fun saveTransfers() {
        val array = JSONArray()
        transfers.forEach { record ->
            val products = JSONArray()
            record.products.forEach { product ->
                val checks = JSONArray()
                product.checkedUnits.forEach { checks.put(it) }
                products.put(
                    JSONObject()
                        .put("code", product.code)
                        .put("name", product.name)
                        .put("quantity", product.quantity)
                        .put("checkedUnits", checks)
                )
            }
            array.put(
                JSONObject()
                    .put("id", record.id)
                    .put("direction", record.direction)
                    .put("storeName", record.storeName)
                    .put("photoPath", record.photoPath ?: "")
                    .put("createdAt", record.createdAt)
                    .put("products", products)
                    .put("closed", record.closed)
            )
        }
        getSharedPreferences(PREFS, MODE_PRIVATE).edit()
            .putString(KEY_RECORDS, array.toString())
            .apply()
    }

    // MARK: UI helpers

    private fun tabButton(label: String, count: Int): Button =
        Button(this).apply {
            text = "$label  $count"
            isAllCaps = false
            textSize = 10f
            typeface = Typeface.DEFAULT_BOLD
            minHeight = 0
            minimumHeight = 0
            setPadding(dp(2), 0, dp(2), 0)
            background = rounded(Color.TRANSPARENT, 12)
        }

    private fun styleTab(button: Button, active: Boolean) {
        button.background = if (active) {
            gradient(intArrayOf(Color.rgb(22, 89, 112), Color.rgb(12, 153, 169)), 12)
        } else {
            rounded(Color.TRANSPARENT, 12)
        }
        button.setTextColor(if (active) white else inkSoft)
    }

    private fun statusPill(label: String, color: Int): TextView =
        TextView(this).apply {
            text = label
            textSize = 9f
            letterSpacing = 0.06f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(color)
            gravity = Gravity.CENTER
            setPadding(dp(9), dp(6), dp(9), dp(6))
            background = rounded(withAlpha(color, 24), 30)
        }

    private fun premiumButton(label: String, color: Int): Button =
        Button(this).apply {
            text = label
            isAllCaps = false
            textSize = 13f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(if (color == tealDark) white else ink)
            setPadding(dp(10), 0, dp(10), 0)
            minHeight = 0
            minimumHeight = 0
            background = if (color == tealDark) {
                gradient(intArrayOf(Color.rgb(10, 137, 155), Color.rgb(18, 180, 187)), 14)
            } else {
                rounded(color, 14)
            }
            elevation = dp(1).toFloat()
        }

    private fun horizontalRow() = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
    }

    private fun tabWeight() = LinearLayout.LayoutParams(0, -1, 1f)
    private fun weightedActionParams() = LinearLayout.LayoutParams(0, dp(45), 1f)
    private fun space(width: Int) = View(this).apply {
        layoutParams = LinearLayout.LayoutParams(width, 1)
    }

    private fun rounded(color: Int, radius: Int): GradientDrawable =
        GradientDrawable().apply {
            setColor(color)
            cornerRadius = dp(radius).toFloat()
        }

    private fun gradient(colors: IntArray, radius: Int): GradientDrawable =
        GradientDrawable(GradientDrawable.Orientation.TL_BR, colors).apply {
            cornerRadius = dp(radius).toFloat()
        }

    private fun withAlpha(color: Int, alpha: Int): Int =
        Color.argb(alpha, Color.red(color), Color.green(color), Color.blue(color))

    private fun dp(value: Int): Int =
        (value * resources.displayMetrics.density).toInt()

    companion object {
        private const val PREFS = "transfer_takip_preferences"
        private const val KEY_RECORDS = "transfer_records_v2"
        private const val OLD_KEY_ITEMS = "transfer_items"
        private const val REQUEST_GALLERY = 4101
        private const val REQUEST_CAMERA = 4102
    }
}
