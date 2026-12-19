package com.transfertakip.app

import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.Typeface
import android.net.Uri
import android.os.Bundle
import android.provider.MediaStore
import android.text.InputType
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.EditText
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

private data class TransferItem(
    val id: Long,
    val direction: String,
    val storeName: String,
    val productCode: String,
    val productName: String,
    val quantity: Int,
    val note: String,
    val photoPath: String?,
    val completed: Boolean,
    val createdAt: Long
)

class MainActivity : Activity() {
    private val items = mutableListOf<TransferItem>()
    private var selectedTab = "Gelen"
    private var pendingPhotoPath: String? = null
    private var photoLabel: TextView? = null
    private var photoPreview: ImageView? = null

    private lateinit var summary: TextView
    private lateinit var listContainer: LinearLayout
    private lateinit var incomingButton: Button
    private lateinit var outgoingButton: Button
    private lateinit var completedButton: Button
    private lateinit var addButton: Button

    private val navy = Color.rgb(24, 45, 76)
    private val blue = Color.rgb(37, 99, 235)
    private val pale = Color.rgb(242, 246, 251)
    private val muted = Color.rgb(104, 119, 139)
    private val green = Color.rgb(20, 142, 91)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.rgb(248, 250, 253)
        window.navigationBarColor = Color.WHITE
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
        loadItems()
        setContentView(buildScreen())
        render()
    }

    private fun buildScreen(): View {
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(pale)
            setPadding(dp(18), dp(18), dp(18), dp(12))
        }

        root.addView(TextView(this).apply {
            text = "Transfer Takip"
            textSize = 26f
            setTextColor(navy)
            typeface = Typeface.DEFAULT_BOLD
        })
        root.addView(TextView(this).apply {
            text = "Gelen ve giden ürün kayıtlarını kolayca takip et."
            textSize = 13f
            setTextColor(muted)
            setPadding(0, dp(5), 0, dp(18))
        })

        val tabRow = horizontalRow()
        incomingButton = actionButton("Gelen", blue)
        outgoingButton = actionButton("Giden", Color.WHITE)
        completedButton = actionButton("Tamamlanan", Color.WHITE)
        tabRow.addView(incomingButton, weightedTabParams())
        tabRow.addView(space(dp(6)))
        tabRow.addView(outgoingButton, weightedTabParams())
        tabRow.addView(space(dp(6)))
        tabRow.addView(completedButton, weightedTabParams())
        root.addView(tabRow)

        summary = TextView(this).apply {
            textSize = 13f
            setTextColor(navy)
            typeface = Typeface.DEFAULT_BOLD
            setPadding(dp(2), dp(17), 0, dp(12))
        }
        root.addView(summary)

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            clipToPadding = false
            setPadding(0, dp(6), 0, dp(4))
        }
        listContainer = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }
        scroll.addView(listContainer)
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))

        addButton = actionButton("+  Yeni Gelen Kaydı", blue).apply {
            textSize = 16f
            setTextColor(Color.WHITE)
            setOnClickListener { showAddDialog() }
        }
        root.addView(addButton, LinearLayout.LayoutParams(-1, dp(54)).apply {
            topMargin = dp(10)
        })

        incomingButton.setOnClickListener { selectedTab = "Gelen"; render() }
        outgoingButton.setOnClickListener { selectedTab = "Giden"; render() }
        completedButton.setOnClickListener { selectedTab = "Tamamlanan"; render() }
        return root
    }

    private fun render() {
        val incomingCount = items.count { it.direction == "Gelen" && !it.completed }
        val outgoingCount = items.count { it.direction == "Giden" && !it.completed }
        val completedCount = items.count { it.completed }

        incomingButton.text = "Gelen ($incomingCount)"
        outgoingButton.text = "Giden ($outgoingCount)"
        completedButton.text = "Tamamlanan ($completedCount)"
        styleTab(incomingButton, selectedTab == "Gelen", blue)
        styleTab(outgoingButton, selectedTab == "Giden", blue)
        styleTab(completedButton, selectedTab == "Tamamlanan", green)

        addButton.visibility = if (selectedTab == "Tamamlanan") View.GONE else View.VISIBLE
        addButton.text = if (selectedTab == "Gelen") "+  Yeni Gelen Kaydı" else "+  Yeni Giden Kaydı"

        summary.text = when (selectedTab) {
            "Gelen" -> "$incomingCount gelen kayıt bekliyor"
            "Giden" -> "$outgoingCount giden kayıt bekliyor"
            else -> "$completedCount tamamlanan kayıt"
        }

        listContainer.removeAllViews()
        val visibleItems = if (selectedTab == "Tamamlanan") {
            items.filter { it.completed }
        } else {
            items.filter { it.direction == selectedTab && !it.completed }
        }.sortedByDescending { it.createdAt }

        if (visibleItems.isEmpty()) {
            listContainer.addView(TextView(this).apply {
                text = when (selectedTab) {
                    "Tamamlanan" -> "Henüz tamamlanan kayıt yok."
                    "Gelen" -> "Bekleyen gelen kayıt bulunmuyor.\nYeni gelen kaydı ekleyebilirsin."
                    else -> "Bekleyen giden kayıt bulunmuyor.\nYeni giden kaydı ekleyebilirsin."
                }
                textSize = 14f
                setTextColor(muted)
                gravity = Gravity.CENTER
                setPadding(dp(18), dp(42), dp(18), dp(42))
                background = rounded(Color.WHITE, 16)
            })
        } else {
            visibleItems.forEach { listContainer.addView(itemCard(it)) }
        }
    }

    private fun itemCard(item: TransferItem): View {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(15), dp(14), dp(15), dp(14))
            background = rounded(Color.WHITE, 16)
            isClickable = true
            isFocusable = true
            setOnClickListener { showItemDetails(item) }
        }

        val heading = horizontalRow()
        heading.addView(TextView(this).apply {
            text = item.storeName
            textSize = 15f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(navy)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        heading.addView(TextView(this).apply {
            text = item.direction.uppercase(Locale("tr", "TR"))
            textSize = 10f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(if (item.direction == "Gelen") blue else green)
            gravity = Gravity.END
        })
        card.addView(heading)

        card.addView(TextView(this).apply {
            text = item.productName
            textSize = 15f
            setTextColor(navy)
            typeface = Typeface.DEFAULT_BOLD
            setPadding(0, dp(10), 0, dp(3))
        })
        card.addView(TextView(this).apply {
            text = "Ürün Kodu: ${item.productCode}    •    Adet: ${item.quantity}"
            textSize = 12f
            setTextColor(muted)
        })

        item.photoPath?.let { path ->
            if (File(path).exists()) {
                val image = ImageView(this).apply {
                    setImageBitmap(decodePhoto(path, 900))
                    scaleType = ImageView.ScaleType.CENTER_CROP
                    background = rounded(pale, 10)
                    contentDescription = "Ürün fotoğrafı; ayrıntıları görmek için kayda dokun"
                }
                card.addView(image, LinearLayout.LayoutParams(-1, dp(105)).apply {
                    topMargin = dp(10)
                })
            }
        }

        card.addView(TextView(this).apply {
            text = SimpleDateFormat("dd.MM.yyyy  HH:mm", Locale("tr", "TR")).format(Date(item.createdAt))
            textSize = 11f
            setTextColor(muted)
            setPadding(0, dp(9), 0, dp(5))
        })

        val stateButton = actionButton(
            if (item.completed) "✓  Tamamlandı — yeniden aç"
            else "○  Tamamlandı olarak işaretle",
            if (item.completed) green else pale
        ).apply {
            setTextColor(if (item.completed) Color.WHITE else navy)
            textSize = 13f
            setOnClickListener {
                updateCompleted(item)
            }
        }
        card.addView(stateButton, LinearLayout.LayoutParams(-1, dp(42)).apply {
            topMargin = dp(5)
        })
        card.layoutParams = LinearLayout.LayoutParams(-1, -2).apply {
            bottomMargin = dp(11)
        }
        return card
    }

    private fun showItemDetails(item: TransferItem) {
        val content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(4), dp(20), dp(4))
        }

        item.photoPath?.let { path ->
            if (File(path).exists()) {
                val image = ImageView(this).apply {
                    setImageBitmap(decodePhoto(path, 1600))
                    scaleType = ImageView.ScaleType.FIT_CENTER
                    background = rounded(pale, 12)
                }
                content.addView(image, LinearLayout.LayoutParams(-1, dp(210)).apply {
                    bottomMargin = dp(12)
                })
                image.setOnClickListener { showFullPhoto(path) }
            }
        }

        addDetailLine(content, "Mağaza", item.storeName)
        addDetailLine(content, "İşlem", item.direction)
        addDetailLine(content, "Ürün Kodu", item.productCode)
        addDetailLine(content, "Ürün Adı", item.productName)
        addDetailLine(content, "Adet", item.quantity.toString())
        if (item.note.isNotBlank()) addDetailLine(content, "Not", item.note)
        addDetailLine(
            content,
            "Tarih",
            SimpleDateFormat("dd.MM.yyyy  HH:mm", Locale("tr", "TR")).format(Date(item.createdAt))
        )

        val scroll = ScrollView(this).apply {
            addView(content)
            isFillViewport = false
        }
        val dialog = AlertDialog.Builder(this)
            .setTitle("Kayıt Detayı")
            .setView(scroll)
            .setNegativeButton("Kapat", null)
            .setPositiveButton(if (item.completed) "Yeniden Aç" else "Tamamlandı", null)
            .create()
        dialog.setOnShowListener {
            dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener {
                updateCompleted(item)
                dialog.dismiss()
            }
        }
        dialog.show()
    }

    private fun showFullPhoto(path: String) {
        val image = ImageView(this).apply {
            setImageBitmap(decodePhoto(path, 2200))
            scaleType = ImageView.ScaleType.FIT_CENTER
            setBackgroundColor(Color.BLACK)
        }
        AlertDialog.Builder(this)
            .setView(image)
            .setPositiveButton("Kapat", null)
            .show()
    }

    private fun addDetailLine(parent: LinearLayout, label: String, value: String) {
        val block = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(0, dp(5), 0, dp(7))
        }
        block.addView(TextView(this).apply {
            text = label
            textSize = 11f
            setTextColor(muted)
        })
        block.addView(TextView(this).apply {
            text = value
            textSize = 15f
            setTextColor(navy)
            typeface = Typeface.DEFAULT_BOLD
        })
        parent.addView(block)
    }

    private fun updateCompleted(item: TransferItem) {
        val index = items.indexOfFirst { it.id == item.id }
        if (index >= 0) {
            items[index] = items[index].copy(completed = !items[index].completed)
            saveItems()
            render()
        }
    }

    private fun showAddDialog() {
        pendingPhotoPath = null

        val form = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(6), dp(20), dp(8))
        }

        val storeInput = formField("Mağaza adı", InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_WORDS)
        val codeInput = formField("Ürün kodu", InputType.TYPE_CLASS_TEXT)
        val nameInput = formField("Ürün adı", InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_SENTENCES)
        val quantityInput = formField("Adet", InputType.TYPE_CLASS_NUMBER)
        val noteInput = formField("Not (isteğe bağlı)", InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_MULTI_LINE).apply {
            minLines = 2
            maxLines = 3
            gravity = Gravity.TOP
        }

        addField(form, "Mağaza İsmi", storeInput)
        addField(form, "Ürün Kodu", codeInput)
        addField(form, "Ürün Adı", nameInput)
        addField(form, "Adet", quantityInput)
        addField(form, "Ek Not", noteInput)

        photoLabel = TextView(this).apply {
            text = "Fotoğraf eklenmedi"
            textSize = 12f
            setTextColor(muted)
            setPadding(0, dp(7), 0, dp(7))
        }
        form.addView(photoLabel)

        photoPreview = ImageView(this).apply {
            visibility = View.GONE
            scaleType = ImageView.ScaleType.CENTER_CROP
            background = rounded(pale, 10)
        }
        form.addView(photoPreview, LinearLayout.LayoutParams(-1, dp(115)).apply {
            bottomMargin = dp(8)
        })

        val photoRow = horizontalRow()
        val cameraButton = actionButton("Kamera", pale)
        val galleryButton = actionButton("Galeriden Seç", pale)
        photoRow.addView(cameraButton, weightedParams())
        photoRow.addView(space(dp(8)))
        photoRow.addView(galleryButton, weightedParams())
        form.addView(photoRow)

        val formScroll = ScrollView(this).apply {
            addView(form)
            isFillViewport = false
        }

        val dialog = AlertDialog.Builder(this)
            .setTitle("$selectedTab Kaydı")
            .setView(formScroll)
            .setNegativeButton("Vazgeç", null)
            .setPositiveButton("Kaydet", null)
            .create()

        cameraButton.setOnClickListener {
            try {
                startActivityForResult(Intent(MediaStore.ACTION_IMAGE_CAPTURE), REQUEST_CAMERA)
            } catch (_: Exception) {
                Toast.makeText(this, "Kamera açılamadı.", Toast.LENGTH_SHORT).show()
            }
        }
        galleryButton.setOnClickListener {
            val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                addCategory(Intent.CATEGORY_OPENABLE)
                type = "image/*"
            }
            startActivityForResult(intent, REQUEST_GALLERY)
        }

        dialog.setOnShowListener {
            dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener {
                val store = storeInput.text.toString().trim()
                val code = codeInput.text.toString().trim()
                val name = nameInput.text.toString().trim()
                val quantity = quantityInput.text.toString().trim().toIntOrNull()

                if (store.isBlank()) {
                    storeInput.error = "Mağaza adını yazmalısın."
                    return@setOnClickListener
                }
                if (code.isBlank()) {
                    codeInput.error = "Ürün kodunu yazmalısın."
                    return@setOnClickListener
                }
                if (name.isBlank()) {
                    nameInput.error = "Ürün adını yazmalısın."
                    return@setOnClickListener
                }
                if (quantity == null || quantity <= 0) {
                    quantityInput.error = "Geçerli bir adet yazmalısın."
                    return@setOnClickListener
                }

                items.add(
                    TransferItem(
                        id = System.currentTimeMillis(),
                        direction = selectedTab,
                        storeName = store,
                        productCode = code,
                        productName = name,
                        quantity = quantity,
                        note = noteInput.text.toString().trim(),
                        photoPath = pendingPhotoPath,
                        completed = false,
                        createdAt = System.currentTimeMillis()
                    )
                )
                saveItems()
                dialog.dismiss()
                render()
            }
        }
        dialog.show()
    }

    private fun formField(hintText: String, inputTypeValue: Int): EditText =
        EditText(this).apply {
            hint = hintText
            textSize = 14f
            inputType = inputTypeValue
            setSingleLine(inputTypeValue != (InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_MULTI_LINE))
            setTextColor(navy)
            setHintTextColor(muted)
            setPadding(dp(12), dp(8), dp(12), dp(8))
            background = rounded(Color.WHITE, 10)
        }

    private fun addField(parent: LinearLayout, label: String, input: EditText) {
        parent.addView(TextView(this).apply {
            text = label
            textSize = 12f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(navy)
            setPadding(0, dp(5), 0, dp(3))
        })
        parent.addView(input, LinearLayout.LayoutParams(-1, dp(48)).apply {
            bottomMargin = dp(3)
        })
    }

    @Deprecated("Legacy activity result API supports the system camera intent")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (resultCode != Activity.RESULT_OK) return
        try {
            val file = File(filesDir, "transfer_" + System.currentTimeMillis() + ".jpg")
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
                        bitmap.compress(Bitmap.CompressFormat.JPEG, 90, output)
                    }
                }
                else -> return
            }
            pendingPhotoPath = file.absolutePath
            photoLabel?.text = "✓ Fotoğraf eklendi"
            photoLabel?.setTextColor(green)
            photoPreview?.setImageBitmap(decodePhoto(file.absolutePath, 900))
            photoPreview?.visibility = View.VISIBLE
        } catch (_: Exception) {
            Toast.makeText(this, "Fotoğraf eklenemedi.", Toast.LENGTH_SHORT).show()
        }
    }

    private fun decodePhoto(path: String, maxSide: Int): Bitmap? {
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(path, bounds)
        var sample = 1
        while (bounds.outWidth / sample > maxSide || bounds.outHeight / sample > maxSide) {
            sample *= 2
        }
        return BitmapFactory.decodeFile(path, BitmapFactory.Options().apply {
            inSampleSize = sample
            inPreferredConfig = Bitmap.Config.RGB_565
        })
    }

    private fun loadItems() {
        val array = JSONArray(getSharedPreferences(PREFS, MODE_PRIVATE).getString(KEY_ITEMS, "[]"))
        for (i in 0 until array.length()) {
            val obj = array.optJSONObject(i) ?: continue
            val oldNote = obj.optString("note")
            items.add(
                TransferItem(
                    id = obj.optLong("id"),
                    direction = obj.optString("direction", "Gelen"),
                    storeName = obj.optString("storeName").ifBlank { "Mağaza belirtilmedi" },
                    productCode = obj.optString("productCode"),
                    productName = obj.optString("productName").ifBlank { oldNote },
                    quantity = obj.optInt("quantity", 1).coerceAtLeast(1),
                    note = obj.optString("extraNote").ifBlank {
                        if (obj.has("productName")) oldNote else ""
                    },
                    photoPath = obj.optString("photoPath").takeIf { it.isNotBlank() && it != "null" },
                    completed = obj.optBoolean("completed"),
                    createdAt = obj.optLong("createdAt")
                )
            )
        }
    }

    private fun saveItems() {
        val array = JSONArray()
        items.forEach { item ->
            array.put(
                JSONObject()
                    .put("id", item.id)
                    .put("direction", item.direction)
                    .put("storeName", item.storeName)
                    .put("productCode", item.productCode)
                    .put("productName", item.productName)
                    .put("quantity", item.quantity)
                    .put("note", item.productName)
                    .put("extraNote", item.note)
                    .put("photoPath", item.photoPath ?: "")
                    .put("completed", item.completed)
                    .put("createdAt", item.createdAt)
            )
        }
        getSharedPreferences(PREFS, MODE_PRIVATE).edit()
            .putString(KEY_ITEMS, array.toString())
            .apply()
    }

    private fun styleTab(button: Button, selected: Boolean, selectedColor: Int) {
        button.setBackgroundDrawable(rounded(if (selected) selectedColor else Color.WHITE, 12))
        button.setTextColor(if (selected) Color.WHITE else navy)
        button.textSize = 11f
        button.setPadding(dp(3), 0, dp(3), 0)
    }

    private fun actionButton(label: String, color: Int): Button =
        Button(this).apply {
            text = label
            isAllCaps = false
            textSize = 14f
            typeface = Typeface.DEFAULT_BOLD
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

    private fun weightedTabParams() = LinearLayout.LayoutParams(0, dp(46), 1f)
    private fun weightedParams() = LinearLayout.LayoutParams(0, dp(44), 1f)
    private fun space(width: Int) = View(this).apply {
        layoutParams = LinearLayout.LayoutParams(width, 1)
    }

    private fun rounded(color: Int, radius: Int) =
        android.graphics.drawable.GradientDrawable().apply {
            setColor(color)
            cornerRadius = dp(radius).toFloat()
        }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    companion object {
        private const val PREFS = "transfer_takip_preferences"
        private const val KEY_ITEMS = "transfer_items"
        private const val REQUEST_GALLERY = 4101
        private const val REQUEST_CAMERA = 4102
    }
}
