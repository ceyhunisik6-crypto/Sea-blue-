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
    val note: String,
    val photoPath: String?,
    val completed: Boolean,
    val createdAt: Long
)

class MainActivity : Activity() {
    private val items = mutableListOf<TransferItem>()
    private var selectedDirection = "Gelen"
    private var showCompleted = false
    private var pendingPhotoPath: String? = null
    private var photoLabel: TextView? = null
    private lateinit var summary: TextView
    private lateinit var listContainer: LinearLayout
    private lateinit var incomingButton: Button
    private lateinit var outgoingButton: Button
    private lateinit var pendingButton: Button
    private lateinit var completedButton: Button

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

        val directionRow = horizontalRow()
        incomingButton = actionButton("Gelen", blue)
        outgoingButton = actionButton("Giden", Color.WHITE)
        directionRow.addView(incomingButton, weightedParams())
        directionRow.addView(space(dp(10)))
        directionRow.addView(outgoingButton, weightedParams())
        root.addView(directionRow)

        summary = TextView(this).apply {
            textSize = 13f
            setTextColor(navy)
            typeface = Typeface.DEFAULT_BOLD
            setPadding(dp(2), dp(17), 0, dp(12))
        }
        root.addView(summary)

        val filterRow = horizontalRow()
        pendingButton = actionButton("Bekleyen", blue)
        completedButton = actionButton("Tamamlanan", Color.WHITE)
        filterRow.addView(pendingButton, weightedParams())
        filterRow.addView(space(dp(10)))
        filterRow.addView(completedButton, weightedParams())
        root.addView(filterRow)

        val scroll = ScrollView(this).apply {
            isFillViewport = true
            clipToPadding = false
            setPadding(0, dp(12), 0, dp(4))
        }
        listContainer = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        scroll.addView(listContainer)
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))

        val addButton = actionButton("+  Yeni Kayıt Ekle", blue).apply {
            textSize = 16f
            setTextColor(Color.WHITE)
            setOnClickListener { showAddDialog() }
        }
        root.addView(addButton, LinearLayout.LayoutParams(-1, dp(54)).apply {
            topMargin = dp(10)
        })

        incomingButton.setOnClickListener { selectedDirection = "Gelen"; render() }
        outgoingButton.setOnClickListener { selectedDirection = "Giden"; render() }
        pendingButton.setOnClickListener { showCompleted = false; render() }
        completedButton.setOnClickListener { showCompleted = true; render() }
        return root
    }

    private fun render() {
        val openCount = items.count { it.direction == selectedDirection && !it.completed }
        val doneCount = items.count { it.direction == selectedDirection && it.completed }
        summary.text = "Bekleyen: $openCount     •     Tamamlanan: $doneCount"
        styleTab(incomingButton, selectedDirection == "Gelen")
        styleTab(outgoingButton, selectedDirection == "Giden")
        styleTab(pendingButton, !showCompleted)
        styleTab(completedButton, showCompleted)
        listContainer.removeAllViews()

        val visibleItems = items
            .filter { it.direction == selectedDirection && it.completed == showCompleted }
            .sortedByDescending { it.createdAt }

        if (visibleItems.isEmpty()) {
            listContainer.addView(TextView(this).apply {
                text = if (showCompleted) "Henüz tamamlanan kayıt yok."
                    else "Bekleyen kayıt bulunmuyor.\nYeni kayıt ekleyerek başlayabilirsin."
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
        }
        val heading = horizontalRow()
        heading.addView(TextView(this).apply {
            text = item.direction.uppercase(Locale("tr", "TR"))
            textSize = 11f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(blue)
        }, LinearLayout.LayoutParams(0, -2, 1f))
        heading.addView(TextView(this).apply {
            text = SimpleDateFormat("dd.MM.yyyy  HH:mm", Locale("tr", "TR")).format(Date(item.createdAt))
            textSize = 11f
            setTextColor(muted)
            gravity = Gravity.END
        })
        card.addView(heading)
        card.addView(TextView(this).apply {
            text = item.note
            textSize = 15f
            setTextColor(navy)
            typeface = Typeface.DEFAULT_BOLD
            setPadding(0, dp(10), 0, dp(8))
        })

        item.photoPath?.let { path ->
            if (File(path).exists()) {
                val image = ImageView(this).apply {
                    setImageBitmap(BitmapFactory.decodeFile(path))
                    scaleType = ImageView.ScaleType.CENTER_CROP
                    background = rounded(pale, 10)
                }
                card.addView(image, LinearLayout.LayoutParams(-1, dp(155)).apply {
                    bottomMargin = dp(8)
                })
            }
        }

        val stateButton = actionButton(
            if (item.completed) "✓  Tamamlandı — yeniden aç"
            else "○  Tamamlandı olarak işaretle",
            if (item.completed) green else pale
        ).apply {
            setTextColor(if (item.completed) Color.WHITE else navy)
            textSize = 13f
            setOnClickListener {
                val index = items.indexOfFirst { it.id == item.id }
                if (index >= 0) {
                    items[index] = items[index].copy(completed = !items[index].completed)
                    saveItems()
                    render()
                }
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

    private fun showAddDialog() {
        pendingPhotoPath = null
        val content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(22), dp(8), dp(22), 0)
        }
        val noteInput = EditText(this).apply {
            hint = "Ürün veya transfer açıklaması"
            textSize = 15f
            minLines = 2
            maxLines = 4
            gravity = Gravity.TOP
        }
        content.addView(noteInput, LinearLayout.LayoutParams(-1, dp(105)))
        photoLabel = TextView(this).apply {
            text = "Fotoğraf eklenmedi"
            textSize = 12f
            setTextColor(muted)
            setPadding(0, dp(5), 0, dp(8))
        }
        content.addView(photoLabel)
        val photoRow = horizontalRow()
        val cameraButton = actionButton("Kamera", pale)
        val galleryButton = actionButton("Galeriden seç", pale)
        photoRow.addView(cameraButton, weightedParams())
        photoRow.addView(space(dp(8)))
        photoRow.addView(galleryButton, weightedParams())
        content.addView(photoRow)

        val dialog = AlertDialog.Builder(this)
            .setTitle(selectedDirection + " kayıt")
            .setView(content)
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
                val note = noteInput.text.toString().trim()
                if (note.isBlank()) {
                    noteInput.error = "Açıklama yazmalısın."
                    return@setOnClickListener
                }
                items.add(
                    TransferItem(
                        id = System.currentTimeMillis(),
                        direction = selectedDirection,
                        note = note,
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
                        bitmap.compress(Bitmap.CompressFormat.JPEG, 88, output)
                    }
                }
                else -> return
            }
            pendingPhotoPath = file.absolutePath
            photoLabel?.text = "✓ Fotoğraf eklendi"
            photoLabel?.setTextColor(green)
        } catch (_: Exception) {
            Toast.makeText(this, "Fotoğraf eklenemedi.", Toast.LENGTH_SHORT).show()
        }
    }

    private fun loadItems() {
        val array = JSONArray(getSharedPreferences(PREFS, MODE_PRIVATE).getString(KEY_ITEMS, "[]"))
        for (i in 0 until array.length()) {
            val obj = array.optJSONObject(i) ?: continue
            items.add(
                TransferItem(
                    id = obj.optLong("id"),
                    direction = obj.optString("direction", "Gelen"),
                    note = obj.optString("note"),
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
                    .put("note", item.note)
                    .put("photoPath", item.photoPath ?: "")
                    .put("completed", item.completed)
                    .put("createdAt", item.createdAt)
            )
        }
        getSharedPreferences(PREFS, MODE_PRIVATE).edit()
            .putString(KEY_ITEMS, array.toString())
            .apply()
    }

    private fun styleTab(button: Button, selected: Boolean) {
        button.setBackgroundDrawable(rounded(if (selected) blue else Color.WHITE, 12))
        button.setTextColor(if (selected) Color.WHITE else navy)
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

    private fun weightedParams() = LinearLayout.LayoutParams(0, dp(46), 1f)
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
