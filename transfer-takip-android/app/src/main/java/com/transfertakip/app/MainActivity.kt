package com.transfertakip.app

import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.Rect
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
    val quantity: Int,
    val checkedUnits: MutableList<Boolean>
) {
    val completedUnits: Int get() = checkedUnits.count { it }
    val isCompleted: Boolean get() = quantity > 0 && completedUnits >= quantity
}

private data class TransferRecord(
    val id: Long,
    val direction: String,
    val storeName: String,
    val photoPath: String?,
    val createdAt: Long,
    val products: MutableList<ProductLine>
) {
    val totalUnits: Int get() = products.sumOf { it.quantity }
    val completedUnits: Int get() = products.sumOf { it.completedUnits }
    val isCompleted: Boolean get() = products.isNotEmpty() && products.all { it.isCompleted }
    val completedProducts: Int get() = products.count { it.isCompleted }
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

    private var currentTransferId: Long? = null
    private val recognizer by lazy {
        TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)
    }

    private val navy = Color.rgb(24, 45, 76)
    private val blue = Color.rgb(31, 174, 190)
    private val pale = Color.rgb(244, 247, 250)
    private val muted = Color.rgb(117, 128, 140)
    private val green = Color.rgb(17, 171, 105)
    private val lineColor = Color.rgb(225, 230, 235)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = blue
        window.navigationBarColor = Color.rgb(207, 243, 247)
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
        loadTransfers()
        renderMainScreen()
    }

    override fun onDestroy() {
        recognizer.close()
        super.onDestroy()
    }

    private fun renderMainScreen() {
        currentTransferId = null
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(pale)
            setPadding(dp(16), dp(15), dp(16), dp(12))
        }

        val header = horizontalRow()
        header.addView(TextView(this).apply {
            text = "Mağazalar Arası Transfer"
            textSize = 21f
            setTextColor(navy)
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            gravity = Gravity.CENTER_VERTICAL
        }, LinearLayout.LayoutParams(0, dp(48), 1f))
        val plus = actionButton("+", blue).apply {
            textSize = 26f
            setTextColor(Color.WHITE)
            setPadding(0, 0, 0, dp(3))
            setOnClickListener { requestNewTransfer() }
        }
        header.addView(plus, LinearLayout.LayoutParams(dp(48), dp(46)))
        root.addView(header)

        val tabs = horizontalRow().apply { setPadding(0, dp(15), 0, dp(10)) }
        val incoming = tabButton("Gelen Transfer")
        val outgoing = tabButton("Giden Transfer")
        val completed = tabButton("Tamamlananlar")
        tabs.addView(incoming, weightedTabParams())
        tabs.addView(outgoing, weightedTabParams())
        tabs.addView(completed, weightedTabParams())
        root.addView(tabs)

        val incomingCount = transfers.count { it.direction == "Gelen" && !it.isCompleted }
        val outgoingCount = transfers.count { it.direction == "Giden" && !it.isCompleted }
        val completedCount = transfers.count { it.isCompleted }

        listOf(
            incoming to "Gelen",
            outgoing to "Giden",
            completed to "Tamamlanan"
        ).forEach { (button, tab) ->
            val active = selectedTab == tab
            button.setTextColor(if (active) navy else muted)
            button.background = if (active) underline(blue) else underline(Color.TRANSPARENT)
            button.text = when (tab) {
                "Gelen" -> "Gelen Transfer  $incomingCount"
                "Giden" -> "Giden Transfer  $outgoingCount"
                else -> "Tamamlananlar  $completedCount"
            }
        }
        incoming.setOnClickListener { selectedTab = "Gelen"; renderMainScreen() }
        outgoing.setOnClickListener { selectedTab = "Giden"; renderMainScreen() }
        completed.setOnClickListener { selectedTab = "Tamamlanan"; renderMainScreen() }

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            clipToPadding = false
            setPadding(0, dp(8), 0, dp(4))
        }
        val cards = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        scroll.addView(cards)
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))

        val visible = when (selectedTab) {
            "Tamamlanan" -> transfers.filter { it.isCompleted }
            else -> transfers.filter { it.direction == selectedTab && !it.isCompleted }
        }.sortedByDescending { it.createdAt }

        if (visible.isEmpty()) {
            cards.addView(TextView(this).apply {
                text = when (selectedTab) {
                    "Gelen" -> "Bekleyen gelen transfer yok.\n+ ile mağaza adını ve ürün listesi görselini ekleyebilirsin."
                    "Giden" -> "Bekleyen giden transfer yok.\n+ ile mağaza adını ve ürün listesi görselini ekleyebilirsin."
                    else -> "Henüz tamamlanan transfer yok.\nÜrünlerin bütün adetleri işaretlendiğinde transfer buraya taşınır."
                }
                textSize = 14f
                setTextColor(muted)
                gravity = Gravity.CENTER
                setPadding(dp(22), dp(40), dp(22), dp(40))
                background = rounded(Color.WHITE, 18)
            })
        } else {
            visible.forEach { cards.addView(transferCard(it)) }
        }

        setContentView(root)
    }

    private fun transferCard(record: TransferRecord): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(15), dp(15), dp(15), dp(14))
            background = rounded(Color.WHITE, 18)
        }

        val top = horizontalRow()
        val storeIcon = TextView(this).apply {
            text = "▣"
            textSize = 23f
            gravity = Gravity.CENTER
            setTextColor(blue)
            background = rounded(pale, 14)
        }
        top.addView(storeIcon, LinearLayout.LayoutParams(dp(50), dp(50)))
        val storeBlock = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(12), 0, 0, 0)
        }
        storeBlock.addView(TextView(this).apply {
            text = record.storeName
            textSize = 17f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(navy)
        })
        storeBlock.addView(TextView(this).apply {
            text = if (record.direction == "Gelen") "Gelen Transfer" else "Giden Transfer"
            textSize = 12f
            setTextColor(blue)
        })
        top.addView(storeBlock, LinearLayout.LayoutParams(0, -2, 1f))
        top.addView(TextView(this).apply {
            text = SimpleDateFormat("dd.MM.yyyy\nHH:mm", Locale("tr", "TR")).format(Date(record.createdAt))
            textSize = 11f
            setTextColor(muted)
            gravity = Gravity.END or Gravity.CENTER_VERTICAL
        })
        card.addView(top)

        card.addView(TextView(this).apply {
            val count = record.products.size
            text = "$count ürün satırı  •  ${record.completedUnits}/${record.totalUnits} adet onaylandı"
            textSize = 13f
            setTextColor(navy)
            setPadding(0, dp(14), 0, dp(8))
        })

        val barBackground = rounded(lineColor, 20)
        val progress = if (record.totalUnits == 0) 0 else (record.completedUnits * 100 / record.totalUnits)
        val progressRow = LinearLayout(this).apply {
            background = barBackground
            clipToOutline = true
        }
        progressRow.addView(View(this).apply {
            background = rounded(green, 20)
        }, LinearLayout.LayoutParams(0, dp(6), progress.coerceAtLeast(0).toFloat()))
        if (progress < 100) {
            progressRow.addView(View(this), LinearLayout.LayoutParams(0, dp(6), (100 - progress).coerceAtLeast(1).toFloat()))
        }
        card.addView(progressRow, LinearLayout.LayoutParams(-1, dp(6)).apply {
            bottomMargin = dp(12)
        })

        val productButton = actionButton("Ürün Listesi   ›", Color.WHITE).apply {
            setTextColor(blue)
            gravity = Gravity.END or Gravity.CENTER_VERTICAL
            setOnClickListener { renderProductList(record.id) }
        }
        card.addView(productButton, LinearLayout.LayoutParams(-1, dp(42)))
        card.layoutParams = LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(12)
        }
        card.setOnClickListener { renderProductList(record.id) }
        return card
    }

    private fun requestNewTransfer() {
        if (selectedTab != "Tamamlanan") {
            showAddDialog(selectedTab)
            return
        }
        AlertDialog.Builder(this)
            .setTitle("Transfer yönü")
            .setItems(arrayOf("Gelen Transfer", "Giden Transfer")) { _, which ->
                showAddDialog(if (which == 0) "Gelen" else "Giden")
            }
            .setNegativeButton("Vazgeç", null)
            .show()
    }

    private fun showAddDialog(direction: String) {
        pendingPhotoPath = null
        detectedProducts.clear()

        val form = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(5), dp(18), dp(8))
        }

        storeNameInput = EditText(this).apply {
            hint = "Örnek: Fatih"
            textSize = 15f
            inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_WORDS
            setTextColor(navy)
            background = rounded(pale, 12)
            setPadding(dp(13), dp(9), dp(13), dp(9))
        }
        form.addView(TextView(this).apply {
            text = "Mağaza İsmi"
            textSize = 12f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(navy)
            setPadding(0, 0, 0, dp(5))
        })
        form.addView(storeNameInput, LinearLayout.LayoutParams(-1, dp(49)))

        form.addView(TextView(this).apply {
            text = "Ürün listesinin fotoğrafını seç. Ürün kodu, adı ve adet bilgisi otomatik okunacak."
            textSize = 12f
            setTextColor(muted)
            setPadding(0, dp(12), 0, dp(10))
        })

        photoLabel = TextView(this).apply {
            text = "Henüz görsel seçilmedi"
            textSize = 12f
            setTextColor(muted)
            setPadding(0, dp(4), 0, dp(8))
        }
        form.addView(photoLabel)

        val photoButtons = horizontalRow()
        val camera = actionButton("Kamera", pale)
        val gallery = actionButton("Galeriden Seç", pale)
        photoButtons.addView(camera, weightedParams())
        photoButtons.addView(space(dp(8)))
        photoButtons.addView(gallery, weightedParams())
        form.addView(photoButtons)

        previewCount = TextView(this).apply {
            textSize = 13f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(green)
            setPadding(0, dp(14), 0, dp(5))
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
                        }.toMutableList()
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
        photoLabel?.setTextColor(blue)
        saveRecordButton?.isEnabled = false
        previewCount?.text = ""
        previewContainer?.removeAllViews()

        try {
            val image = InputImage.fromFilePath(this, Uri.fromFile(File(path)))
            recognizer.process(image)
                .addOnSuccessListener { result ->
                    val parsed = parseProductLines(result)
                    detectedProducts.clear()
                    detectedProducts.addAll(parsed)
                    showOcrPreview()
                }
                .addOnFailureListener { error ->
                    photoLabel?.text = "Görsel okunamadı. Daha net bir fotoğraf seç."
                    photoLabel?.setTextColor(Color.RED)
                    Toast.makeText(this, error.localizedMessage ?: "Görsel işlenemedi.", Toast.LENGTH_LONG).show()
                }
        } catch (error: Exception) {
            photoLabel?.text = "Görsel açılamadı. Başka bir fotoğraf dene."
            photoLabel?.setTextColor(Color.RED)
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

    private fun cleanProductName(raw: String): String {
        return raw
            .replace(Regex("""\b\d{5,14}\b"""), " ")
            .replace(Regex("""\s+"""), " ")
            .trim(' ', '-', '|', '•', ':', ';')
    }

    private fun isProductName(value: String): Boolean {
        val letters = value.count { it.isLetter() }
        val normalized = value.lowercase(Locale("tr", "TR"))
        return letters >= 4 &&
            normalized !in setOf("ürün kodu", "ürün adı", "adet", "barkod", "toplam") &&
            !Regex("""^\d+$""").matches(value)
    }

    private fun showOcrPreview() {
        if (detectedProducts.isEmpty()) {
            photoLabel?.text = "Ürün satırı okunamadı. Ürün kodu ve adının net göründüğü bir fotoğraf seç."
            photoLabel?.setTextColor(Color.RED)
            previewCount?.text = ""
            saveRecordButton?.isEnabled = false
            return
        }

        photoLabel?.text = "✓ Görsel okundu"
        photoLabel?.setTextColor(green)
        previewCount?.text = "${detectedProducts.size} ürün satırı bulundu — kontrol et"
        previewContainer?.removeAllViews()

        detectedProducts.forEach { product ->
            val row = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(10), dp(9), dp(10), dp(9))
                background = rounded(pale, 10)
            }
            row.addView(TextView(this).apply {
                text = product.name
                textSize = 13f
                typeface = android.graphics.Typeface.DEFAULT_BOLD
                setTextColor(navy)
            })
            row.addView(TextView(this).apply {
                text = "Kod: ${product.code}    •    Adet: ${product.quantity}"
                textSize = 11f
                setTextColor(muted)
            })
            previewContainer?.addView(row, LinearLayout.LayoutParams(-1, -2).apply {
                bottomMargin = dp(6)
            })
        }
        saveRecordButton?.isEnabled = true
    }

    private fun renderProductList(transferId: Long) {
        currentTransferId = transferId
        val record = transfers.firstOrNull { it.id == transferId } ?: run {
            renderMainScreen()
            return
        }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.WHITE)
            setPadding(dp(17), dp(15), dp(17), dp(12))
        }

        val header = horizontalRow()
        header.addView(actionButton("‹", Color.WHITE).apply {
            textSize = 28f
            setTextColor(navy)
            setOnClickListener { renderMainScreen() }
        }, LinearLayout.LayoutParams(dp(42), dp(44)))
        header.addView(TextView(this).apply {
            text = "Ürün Listesi"
            textSize = 21f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(navy)
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(8), 0, 0, 0)
        }, LinearLayout.LayoutParams(0, dp(44), 1f))
        root.addView(header)

        root.addView(TextView(this).apply {
            text = record.storeName + "  •  " + record.direction + " Transfer"
            textSize = 13f
            setTextColor(blue)
            setPadding(dp(5), dp(9), 0, dp(7))
        })
        root.addView(TextView(this).apply {
            text = "${record.completedUnits} / ${record.totalUnits} adet tamamlandı"
            textSize = 13f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(green)
            setPadding(dp(5), 0, 0, dp(10))
        })

        val scroll = ScrollView(this).apply { isFillViewport = true }
        val productContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }
        scroll.addView(productContainer)
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))

        record.products.forEachIndexed { productIndex, product ->
            productContainer.addView(productRow(record.id, productIndex, product))
        }

        if (record.isCompleted) {
            productContainer.addView(TextView(this).apply {
                text = "✓ Bütün ürün adetleri onaylandı. Transfer Tamamlananlar bölümüne taşındı."
                textSize = 13f
                setTextColor(green)
                setPadding(dp(12), dp(14), dp(12), dp(14))
                background = rounded(Color.rgb(233, 249, 241), 12)
            })
        }

        setContentView(root)
    }

    private fun productRow(transferId: Long, productIndex: Int, product: ProductLine): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(5), dp(14), dp(5), dp(12))
        }

        val heading = horizontalRow()
        heading.addView(TextView(this).apply {
            text = product.name
            textSize = 15f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(navy)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        heading.addView(TextView(this).apply {
            text = "Adet"
            textSize = 14f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(blue)
        })
        card.addView(heading)

        card.addView(TextView(this).apply {
            text = product.code
            textSize = 13f
            setTextColor(muted)
            setPadding(0, dp(4), 0, dp(6))
        })

        val progressLabel = TextView(this).apply {
            text = "${product.completedUnits} / ${product.quantity} adet işaretlendi"
            textSize = 11f
            setTextColor(if (product.isCompleted) green else muted)
            setPadding(0, 0, 0, dp(4))
        }
        card.addView(progressLabel)

        val checkScroll = HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled = false
        }
        val checks = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        product.checkedUnits.forEachIndexed { unitIndex, checked ->
            val check = CheckBox(this).apply {
                text = (unitIndex + 1).toString()
                textSize = 14f
                isChecked = checked
                buttonTintList = ColorStateList.valueOf(if (checked) green else muted)
                setPadding(dp(2), 0, dp(8), 0)
                setOnCheckedChangeListener { _, value ->
                    setUnitChecked(transferId, productIndex, unitIndex, value)
                }
            }
            checks.addView(check, LinearLayout.LayoutParams(-2, dp(44)))
        }
        checkScroll.addView(checks)
        card.addView(checkScroll)

        card.addView(View(this).apply {
            setBackgroundColor(lineColor)
        }, LinearLayout.LayoutParams(-1, dp(1)).apply {
            topMargin = dp(5)
        })
        return card
    }

    private fun setUnitChecked(transferId: Long, productIndex: Int, unitIndex: Int, checked: Boolean) {
        val record = transfers.firstOrNull { it.id == transferId } ?: return
        val product = record.products.getOrNull(productIndex) ?: return
        if (unitIndex !in product.checkedUnits.indices) return
        product.checkedUnits[unitIndex] = checked
        saveTransfers()
        renderProductList(transferId)
    }

    @Deprecated("Legacy activity result API supports the system camera intent")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (resultCode != Activity.RESULT_OK) return
        try {
            val file = File(filesDir, "transfer_image_" + System.currentTimeMillis() + ".jpg")
            when (requestCode) {
                REQUEST_GALLERY -> {
                    val uri: Uri = data?.data ?: return
                    contentResolver.openInputStream(uri)?.use { input ->
                        FileOutputStream(file).use { output -> input.copyTo(output) }
                    } ?: return
                }
                REQUEST_CAMERA -> {
                    val bitmap = data?.extras?.get("data") as? Bitmap ?: return
                    FileOutputStream(file).use { output ->
                        bitmap.compress(Bitmap.CompressFormat.JPEG, 92, output)
                    }
                }
                else -> return
            }
            pendingPhotoPath = file.absolutePath
            photoLabel?.text = "Fotoğraf seçildi, ürünler okunuyor…"
            runOcr(file.absolutePath)
        } catch (_: Exception) {
            photoLabel?.text = "Fotoğraf alınamadı. Tekrar dene."
            photoLabel?.setTextColor(Color.RED)
        }
    }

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
                    for (k in 0 until quantity) {
                        checks.add(checkArray?.optBoolean(k, false) ?: false)
                    }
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
                    transfers.add(
                        TransferRecord(
                            id = obj.optLong("id"),
                            direction = obj.optString("direction", "Gelen"),
                            storeName = obj.optString("storeName", "Mağaza belirtilmedi"),
                            photoPath = obj.optString("photoPath").takeIf { it.isNotBlank() && it != "null" },
                            createdAt = obj.optLong("createdAt"),
                            products = products
                        )
                    )
                }
            } else {
                // Migrate records from the previous APK version without discarding them.
                val oldName = obj.optString("productName").ifBlank { obj.optString("note", "Eski kayıt") }
                val code = obj.optString("productCode")
                val quantity = obj.optInt("quantity", 1).coerceIn(1, 999)
                val done = obj.optBoolean("completed")
                val product = ProductLine(
                    code = code,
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
                        products = mutableListOf(product)
                    )
                )
            }
        }
    }

    private fun saveTransfers() {
        val array = JSONArray()
        transfers.forEach { record ->
            val productArray = JSONArray()
            record.products.forEach { product ->
                val checked = JSONArray()
                product.checkedUnits.forEach { checked.put(it) }
                productArray.put(
                    JSONObject()
                        .put("code", product.code)
                        .put("name", product.name)
                        .put("quantity", product.quantity)
                        .put("checkedUnits", checked)
                )
            }
            array.put(
                JSONObject()
                    .put("id", record.id)
                    .put("direction", record.direction)
                    .put("storeName", record.storeName)
                    .put("photoPath", record.photoPath ?: "")
                    .put("createdAt", record.createdAt)
                    .put("products", productArray)
            )
        }
        getSharedPreferences(PREFS, MODE_PRIVATE).edit()
            .putString(KEY_RECORDS, array.toString())
            .apply()
    }

    private fun tabButton(label: String): Button =
        Button(this).apply {
            text = label
            isAllCaps = false
            textSize = 11f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            minHeight = 0
            minimumHeight = 0
            setPadding(dp(2), 0, dp(2), 0)
            background = underline(Color.TRANSPARENT)
        }

    private fun styleButton(button: Button, selected: Boolean, activeColor: Int = blue) {
        button.background = rounded(if (selected) activeColor else Color.WHITE, 12)
        button.setTextColor(if (selected) Color.WHITE else navy)
    }

    private fun actionButton(label: String, color: Int): Button =
        Button(this).apply {
            text = label
            isAllCaps = false
            textSize = 14f
            typeface = android.graphics.Typeface.DEFAULT_BOLD
            setTextColor(if (color == blue || color == green) Color.WHITE else navy)
            setPadding(dp(8), 0, dp(8), 0)
            minHeight = 0
            minimumHeight = 0
            background = rounded(color, 12)
        }

    private fun horizontalRow() = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
    }

    private fun weightedTabParams() = LinearLayout.LayoutParams(0, dp(48), 1f)
    private fun weightedParams() = LinearLayout.LayoutParams(0, dp(46), 1f)
    private fun space(width: Int) = View(this).apply {
        layoutParams = LinearLayout.LayoutParams(width, 1)
    }

    private fun rounded(color: Int, radius: Int) =
        android.graphics.drawable.GradientDrawable().apply {
            setColor(color)
            cornerRadius = dp(radius).toFloat()
        }

    private fun underline(color: Int) =
        android.graphics.drawable.GradientDrawable().apply {
            setColor(Color.TRANSPARENT)
            setStroke(dp(2), color)
        }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    companion object {
        private const val PREFS = "transfer_takip_preferences"
        private const val KEY_RECORDS = "transfer_records_v2"
        private const val OLD_KEY_ITEMS = "transfer_items"
        private const val REQUEST_GALLERY = 4101
        private const val REQUEST_CAMERA = 4102
    }
}
