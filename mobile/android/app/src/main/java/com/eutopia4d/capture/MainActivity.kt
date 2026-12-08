package com.eutopia4d.capture

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.text.InputType
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.camera.view.PreviewView
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Eutopia Capture: record a place with the phone, send it to the Mac, and it appears on the Eutopia4D map.
 * One screen: live camera; FILM (walk round the place filming — the default) or PHOTOS (hands-free shutter);
 * a side panel for pairing, the capture list and sending.
 */
class MainActivity : AppCompatActivity() {

    private val accent = Color.parseColor("#5DCAA5")
    private val dim = Color.parseColor("#A2A29A")
    private lateinit var capturer: Capturer
    private lateinit var status: TextView; private lateinit var counter: TextView; private lateinit var gpsText: TextView
    private lateinit var macText: TextView
    private lateinit var hint: TextView; private lateinit var shutter: Button; private lateinit var panel: LinearLayout
    private lateinit var nameField: EditText; private lateinit var modeFilm: Button; private lateinit var modePhotos: Button
    private val prefs by lazy { getSharedPreferences("eutopia", MODE_PRIVATE) }
    private val root by lazy { File(getExternalFilesDir(null), "captures") }
    private var current: File? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        val preview = PreviewView(this).apply { scaleType = PreviewView.ScaleType.FIT_CENTER }
        val frame = FrameLayout(this).apply { setBackgroundColor(Color.parseColor("#0B0D10")) }
        frame.addView(preview, FrameLayout.LayoutParams(-1, -1))
        frame.addView(buildHud(), FrameLayout.LayoutParams(-1, -1))
        setContentView(frame)
        capturer = Capturer(this, this, preview)
        capturer.onState = ::render
        capturer.onFinished = { d -> current = null; refreshPanel(); if (d == null) say("The capture could not be saved") }
        capturer.setMode(if (prefs.getString("mode", "FILM") == "PHOTOS") Capturer.Mode.PHOTOS else Capturer.Mode.FILM)
        lifecycleScope.launch { checkMac() }
        if (permissionsOk()) capturer.bind()
        else ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.CAMERA, Manifest.permission.ACCESS_FINE_LOCATION), 1)
    }

    override fun onRequestPermissionsResult(rc: Int, p: Array<out String>, g: IntArray) {
        super.onRequestPermissionsResult(rc, p, g)
        if (permissionsOk()) capturer.bind() else status.text = "Camera and location are needed to capture"
    }
    private fun permissionsOk() = listOf(Manifest.permission.CAMERA, Manifest.permission.ACCESS_FINE_LOCATION)
        .all { ContextCompat.checkSelfPermission(this, it) == PackageManager.PERMISSION_GRANTED }
    override fun onDestroy() { super.onDestroy(); capturer.release() }

    // ---- heads-up display ----------------------------------------------------------------------------
    private fun buildHud(): View {
        val hud = FrameLayout(this)
        // top-left: brand and live numbers
        val top = column().apply { background = glass(); setPadding(dp(14), dp(10), dp(14), dp(10)) }
        top.addView(text("Eutopia Capture", 15f, Color.WHITE, bold = true))
        counter = text("Film", 26f, Color.WHITE, bold = true); top.addView(counter)
        gpsText = text("GPS …", 12f, dim); top.addView(gpsText)
        macText = text("Mac · tap here to connect", 13f, Color.parseColor("#F1D08C"), bold = true).apply { setPadding(0, dp(6), 0, 0) }
        top.addView(macText); top.setOnClickListener { togglePanel() }
        hud.addView(top, FrameLayout.LayoutParams(-2, -2, Gravity.TOP or Gravity.START).apply { setMargins(dp(16), dp(16), 0, 0) })
        // bottom-centre: guidance
        hint = text("", 15f, Color.WHITE, bold = true).apply { background = glass(); setPadding(dp(16), dp(8), dp(16), dp(8)); gravity = Gravity.CENTER }
        status = text("", 12f, dim).apply { gravity = Gravity.CENTER; setShadowLayer(6f, 0f, 0f, Color.BLACK) }
        val bottom = column().apply { gravity = Gravity.CENTER_HORIZONTAL; addView(hint); addView(status) }
        hud.addView(bottom, FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = dp(18) })
        // right: shutter and menu
        shutter = Button(this).apply {
            text = "● REC"; setTextColor(Color.WHITE); textSize = 14f; typeface = Typeface.DEFAULT_BOLD; isAllCaps = false
            background = circle(Color.parseColor("#E5484D")); setOnClickListener { toggleRecording() }
        }
        val menu = Button(this).apply { contentDescription = "Mac and captures"; text = "☰"; setTextColor(Color.WHITE); textSize = 20f; background = circle(Color.parseColor("#33FFFFFF")); setOnClickListener { togglePanel() } }
        modeFilm = pill("Film") { setMode(Capturer.Mode.FILM) }; modePhotos = pill("Photos") { setMode(Capturer.Mode.PHOTOS) }
        val modes = column().apply { gravity = Gravity.CENTER_HORIZONTAL; addView(modeFilm); addView(space(6)); addView(modePhotos) }
        val right = column().apply { gravity = Gravity.CENTER_HORIZONTAL; addView(modes); addView(space(14)); addView(shutter, LinearLayout.LayoutParams(dp(78), dp(78))); addView(space(14)); addView(menu, LinearLayout.LayoutParams(dp(52), dp(52))) }
        hud.addView(right, FrameLayout.LayoutParams(-2, -2, Gravity.END or Gravity.CENTER_VERTICAL).apply { marginEnd = dp(22) })
        // side panel: pairing, name, captures
        panel = column().apply { background = glass(); setPadding(dp(16), dp(14), dp(16), dp(14)); visibility = View.GONE }
        val scroll = ScrollView(this).apply { addView(panel); visibility = View.GONE }
        hud.addView(scroll, FrameLayout.LayoutParams(dp(360), -1, Gravity.START).apply { setMargins(dp(16), dp(16), 0, dp(16)) })
        nameField = EditText(this).apply { hint = "Place name (e.g. park-pavilion)"; setText(prefs.getString("name", "")); setTextColor(Color.WHITE); setHintTextColor(dim); inputType = InputType.TYPE_CLASS_TEXT }
        refreshPanel()
        return hud
    }

    private fun render(s: Capturer.State) {
        val film = s.mode == Capturer.Mode.FILM
        counter.text = when {
            film && s.recording -> "● %d:%02d".format(s.seconds/60, s.seconds % 60)
            film -> "Film"
            s.count == 1 -> "1 photo"
            else -> "${s.count} photos"
        }
        gpsText.text = when (val a = s.gpsAccuracy) { null -> "GPS · searching (stay outside)"; else -> "GPS ±%.0f m".format(a) } +
            if (film && s.recording) " · ${s.megabytes} MB" else ""
        gpsText.setTextColor(if ((s.gpsAccuracy ?: 99f) < 12f) accent else Color.parseColor("#F1D08C"))
        if (!sending) hint.text = s.message
        hint.setTextColor(if (s.warn) Color.parseColor("#F1D08C") else Color.WHITE)
        status.text = when {
            film && s.recording -> "tilt ${s.pitchDeg.toInt()}° · 2–5 minutes is ideal · press again to stop"
            film -> "Hold the phone sideways · exposure locks when you press record"
            s.recording -> if (s.steady) "steady · tilt ${s.pitchDeg.toInt()}°" else "hold still a moment…"
            else -> "Exposure locks when you press record"
        }
        (shutter.background as GradientDrawable).setColor(if (s.recording) Color.parseColor("#7A1D20") else Color.parseColor("#E5484D"))
        shutter.text = if (s.recording) "■ STOP" else "● REC"
        counter.setTextColor(if (s.recording) Color.parseColor("#FF6B6B") else Color.WHITE)
        modeFilm.text = if (film) "✓ Film" else "Film"; modePhotos.text = if (film) "Photos" else "✓ Photos"
        modeFilm.alpha = if (film) 1f else 0.45f; modePhotos.alpha = if (film) 0.45f else 1f
        modeFilm.isEnabled = !s.recording; modePhotos.isEnabled = !s.recording
    }

    private fun setMode(m: Capturer.Mode) { capturer.setMode(m); prefs.edit().putString("mode", m.name).apply() }

    private fun toggleRecording() {
        if (current == null) {
            if (root.usableSpace < 1_500_000_000L) { say("Less than 1.5 GB free on the phone — free some space first"); return }
            val name = slug(nameField.text.toString().ifBlank { "capture" }) + "-" + SimpleDateFormat("MMdd-HHmm", Locale.US).format(Date())
            current = File(root, name); capturer.start(current!!)
        } else {
            capturer.stop()                          // onFinished refreshes the list once the file is complete
        }
    }

    private fun togglePanel() { showPanel(panel.visibility != View.VISIBLE) }
    /** The panel's scroll box is hidden with it, so it never sits over the camera catching taps. */
    private fun showPanel(on: Boolean) {
        panel.visibility = if (on) View.VISIBLE else View.GONE
        (panel.parent as? View)?.visibility = panel.visibility
        if (on) refreshPanel()
    }

    private fun refreshPanel() {
        panel.removeAllViews()
        panel.addView(pill("✕  Close") { showPanel(false) })
        panel.addView(space(8)); panel.addView(text("Mac", 13f, dim))
        val host = EditText(this).apply { hint = "Mac address, e.g. 192.168.1.20"; setText(prefs.getString("host", "")); setTextColor(Color.WHITE); setHintTextColor(dim); inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_VARIATION_URI }
        val code = EditText(this).apply { hint = "Pairing code (shown on the Mac)"; setText(prefs.getString("code", "")); setTextColor(Color.WHITE); setHintTextColor(dim); inputType = InputType.TYPE_CLASS_NUMBER }
        val pair = pill("Connect") {
            prefs.edit().putString("host", host.text.toString().trim()).putString("code", code.text.toString().trim()).apply()
            lifecycleScope.launch { checkMac(loud = true) }
        }
        panel.addView(host); panel.addView(code); panel.addView(pair)
        panel.addView(space(12)); panel.addView(text("Next capture", 13f, dim)); (nameField.parent as? ViewGroup)?.removeView(nameField); panel.addView(nameField)
        nameField.setOnFocusChangeListener { _, f -> if (!f) prefs.edit().putString("name", nameField.text.toString()).apply() }
        panel.addView(space(12)); panel.addView(text("Captures on this phone", 13f, dim))
        val list = root.listFiles()?.filter { it.isDirectory }?.sortedByDescending { it.lastModified() } ?: emptyList()
        if (list.isEmpty()) panel.addView(text("None yet — press the green button to record", 13f, Color.WHITE))
        for (dir in list) {
            val n = dir.listFiles { f -> f.name.endsWith(".jpg") }?.size ?: 0
            val video = File(dir, "walk.mp4")
            val what = if (video.exists()) "video · %d MB".format(video.length()/1_000_000) else "$n photos"
            panel.addView(text(dir.name + " · " + what, 14f, Color.WHITE, bold = true))
            val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
            row.addView(pill("Preview (30 min)") { send(dir, "preview") })
            row.addView(space(8))
            row.addView(pill("Full quality") { send(dir, "full") })
            panel.addView(row)
        }
    }

    private fun link() = MacLink(prefs.getString("host", "")!!, prefs.getString("code", "")!!)

    /** Is the Mac reachable with the saved address and pairing code? Shown in the top-left box. */
    private suspend fun checkMac(loud: Boolean = false) {
        if (prefs.getString("host", "").isNullOrBlank()) { macText.text = "Mac · tap here to connect"; macText.setTextColor(Color.parseColor("#F1D08C")); return }
        val ok = try { withContext(Dispatchers.IO) { link().hello() }; null } catch (e: Exception) { e.message ?: "no answer" }
        macText.text = if (ok == null) "Mac ✓ connected" else "Mac · not reachable (tap)"
        macText.setTextColor(if (ok == null) accent else Color.parseColor("#F1D08C"))
        if (loud && ok == null) showPanel(false)
        if (loud) say(if (ok == null) "Connected to the Mac ✓" else "Can't reach the Mac: $ok — same Wi-Fi? Eutopia-Server running?")
    }

    private var sending = false

    /** Upload the capture (photos, or the video and its GPS track), start the pipeline on the Mac, then follow it
     *  until the capture is on the map. */
    private fun send(dir: File, quality: String) {
        if (sending) { say("Already sending — wait for it to finish"); return }
        lifecycleScope.launch {
            val files = dir.listFiles { f -> f.name.endsWith(".jpg") || f.name.endsWith(".mp4") || f.name == "track.json" }
                ?.sortedBy { it.name } ?: return@launch
            if (files.isEmpty()) { say("Nothing to send in ${dir.name}"); return@launch }
            sending = true
            try {
                for ((i, f) in files.withIndex()) {
                    val big = f.length() > 50_000_000
                    say(if (big) "Sending the video… 0%" else "Sending ${i + 1} of ${files.size}…")
                    var lastPct = -1
                    withContext(Dispatchers.IO) {
                        link().upload(dir.name, f) { sent ->
                            val pct = (sent*100/f.length()).toInt()
                            if (big && pct != lastPct) { lastPct = pct; runOnUiThread { hint.text = "Sending the video… $pct%  (keep the app open)" } }
                        }
                    }
                }
                withContext(Dispatchers.IO) { link().start(dir.name, quality) }
                while (true) {
                    val st = withContext(Dispatchers.IO) { link().status(dir.name) }
                    say(st.optString("message", "Working…"))
                    if (st.optBoolean("done") || st.optBoolean("error")) break
                    delay(5000)
                }
            } catch (e: Exception) { say("Stopped: ${e.message}") }
            sending = false
        }
    }

    private fun say(t: String) { hint.text = t }

    // ---- small view helpers ----------------------------------------------------------------------------
    private fun dp(v: Int) = (v*resources.displayMetrics.density).toInt()
    private fun column() = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    private fun space(h: Int) = View(this).apply { minimumHeight = dp(h); minimumWidth = dp(h) }
    private fun text(t: String, size: Float, color: Int, bold: Boolean = false) = TextView(this).apply {
        text = t; textSize = size; setTextColor(color); if (bold) typeface = Typeface.DEFAULT_BOLD }
    private fun glass() = GradientDrawable().apply { setColor(Color.parseColor("#CC0E1114")); cornerRadius = dp(14).toFloat(); setStroke(1, Color.parseColor("#22FFFFFF")) }
    private fun circle(c: Int) = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(c); setStroke(dp(3), Color.WHITE) }
    private fun pill(t: String, onClick: () -> Unit) = Button(this).apply {
        text = t; isAllCaps = false; setTextColor(Color.parseColor("#06251C")); textSize = 13f
        background = GradientDrawable().apply { setColor(accent); cornerRadius = dp(10).toFloat() }
        setOnClickListener { onClick() }
    }
    private fun slug(s: String) = s.lowercase(Locale.US).replace(Regex("[^a-z0-9]+"), "-").trim('-').ifBlank { "capture" }
}
