package com.eutopia4d.capture

import android.annotation.SuppressLint
import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CaptureRequest
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Looper
import android.os.SystemClock
import android.util.SizeF
import androidx.camera.camera2.interop.Camera2CameraControl
import androidx.camera.camera2.interop.Camera2CameraInfo
import androidx.camera.camera2.interop.CaptureRequestOptions
import androidx.camera.camera2.interop.ExperimentalCamera2Interop
import androidx.camera.core.Camera
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageCapture
import androidx.camera.core.ImageCaptureException
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.video.FallbackStrategy
import androidx.camera.video.FileOutputOptions
import androidx.camera.video.Quality
import androidx.camera.video.QualitySelector
import androidx.camera.video.Recorder
import androidx.camera.video.Recording
import androidx.camera.video.VideoCapture
import androidx.camera.video.VideoRecordEvent
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.exifinterface.media.ExifInterface
import androidx.lifecycle.LifecycleOwner
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import kotlin.math.sqrt

/**
 * Capture for 3D, two ways:
 *  · FILM (default): press record once and walk slowly round the place. The phone films (4K where it can, at a
 *    moderate bit rate, no digital stabilisation — it warps frames) and logs GPS twice a second; the Mac later
 *    picks the sharpest frame at each point of the walk (tools/splat/frames.py).
 *  · PHOTOS: a photo whenever the phone is steady, one step at a time, GPS written into each photo.
 * Either way exposure and white balance are locked for the whole capture: the same wall must look the same
 * from every point of view.
 */
@OptIn(ExperimentalCamera2Interop::class)
class Capturer(private val ctx: Context, private val owner: LifecycleOwner, private val view: PreviewView) : SensorEventListener {

    enum class Mode { FILM, PHOTOS }

    data class State(val mode: Mode, val count: Int, val seconds: Int, val megabytes: Int, val gpsAccuracy: Float?,
                     val steady: Boolean, val pitchDeg: Float, val recording: Boolean, val message: String, val warn: Boolean)

    var onState: (State) -> Unit = {}
    var onFinished: (File?) -> Unit = {}
    var mode = Mode.FILM; private set

    private var provider: ProcessCameraProvider? = null
    private var camera: Camera? = null
    private var imageCapture: ImageCapture? = null
    private var videoCapture: VideoCapture<Recorder>? = null
    private var activeRecording: Recording? = null
    private val sensors = ctx.getSystemService(Context.SENSOR_SERVICE) as SensorManager
    private val locations = ctx.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    private var location: Location? = null
    private var angular = 0f; private var steadySince = 0L; private var pitch = 0f
    private var recording = false; private var busy = false; private var lastShot = 0L
    private var dir: File? = null; private var count = 0; private var sinceGround = 0
    private var track = JSONArray(); private var points = JSONArray()
    private var recStartElapsed = 0L; private var recStartWall = 0L; private var recNanos = 0L; private var recBytes = 0L
    private var message = "Point at the place and press record"; private var warn = false

    /** PHOTOS mode: seconds between photos at the most (one step at normal pace). */
    var interval = 0.75

    fun bind() {
        val future = ProcessCameraProvider.getInstance(ctx)
        future.addListener({ provider = future.get(); rebind() }, ContextCompat.getMainExecutor(ctx))
        sensors.getDefaultSensor(Sensor.TYPE_GYROSCOPE)?.let { sensors.registerListener(this, it, SensorManager.SENSOR_DELAY_GAME) }
        sensors.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR)?.let { sensors.registerListener(this, it, SensorManager.SENSOR_DELAY_UI) }
        startGps()
        tick()
    }

    fun setMode(m: Mode) {
        if (recording || m == mode) return
        mode = m; message = if (m == Mode.FILM) "Film: press record, then walk slowly round the place" else "Photos: press record, one step per photo"
        rebind()
    }

    private fun rebind() {
        val p = provider ?: return
        val rotation = view.display?.rotation ?: (ctx as android.app.Activity).windowManager.defaultDisplay.rotation
        val preview = Preview.Builder().build().also { it.setSurfaceProvider(view.surfaceProvider) }
        p.unbindAll()
        camera = if (mode == Mode.PHOTOS) {
            imageCapture = ImageCapture.Builder()
                .setCaptureMode(ImageCapture.CAPTURE_MODE_MAXIMIZE_QUALITY).setJpegQuality(95).setTargetRotation(rotation).build()
            p.bindToLifecycle(owner, CameraSelector.DEFAULT_BACK_CAMERA, preview, imageCapture)
        } else {
            val recorder = Recorder.Builder()
                .setQualitySelector(QualitySelector.fromOrderedList(listOf(Quality.UHD, Quality.FHD, Quality.HD),
                    FallbackStrategy.lowerQualityOrHigherThan(Quality.HD)))
                .setTargetVideoEncodingBitRate(25_000_000)        // ~190 MB a minute: sharp frames, quick to send
                .build()
            videoCapture = VideoCapture.withOutput(recorder).also { it.targetRotation = rotation }
            p.bindToLifecycle(owner, CameraSelector.DEFAULT_BACK_CAMERA, preview, videoCapture)
        }
        lock(false)
    }

    fun release() { activeRecording?.stop(); sensors.unregisterListener(this); locations.removeUpdates(gps) }

    private fun lock(on: Boolean) {
        val cam = camera ?: return
        Camera2CameraControl.from(cam.cameraControl).setCaptureRequestOptions(
            CaptureRequestOptions.Builder()
                .setCaptureRequestOption(CaptureRequest.CONTROL_AE_LOCK, on)
                .setCaptureRequestOption(CaptureRequest.CONTROL_AWB_LOCK, on)
                .setCaptureRequestOption(CaptureRequest.CONTROL_VIDEO_STABILIZATION_MODE, CaptureRequest.CONTROL_VIDEO_STABILIZATION_MODE_OFF)
                .build())
    }

    /** The lens's 35 mm-equivalent focal length (helps the Mac find the camera from video frames). */
    private fun focal35(): Double? = try {
        val info = Camera2CameraInfo.from(camera!!.cameraInfo)
        val f = info.getCameraCharacteristic(CameraCharacteristics.LENS_INFO_AVAILABLE_FOCAL_LENGTHS)?.firstOrNull()
        val size: SizeF? = info.getCameraCharacteristic(CameraCharacteristics.SENSOR_INFO_PHYSICAL_SIZE)
        if (f != null && size != null && size.width > 0) f*36.0/size.width else null
    } catch (e: Exception) { null }

    fun start(folder: File) {
        dir = folder.also { it.mkdirs() }; count = 0; sinceGround = 0; warn = false
        lock(true)                                  // freeze the exposure the camera has settled on
        if (mode == Mode.PHOTOS) {
            track = JSONArray().put(JSONObject().put("start", System.currentTimeMillis()))
            recording = true; lastShot = 0; message = "Walk slowly along the building · one step per photo"
            return
        }
        val vc = videoCapture ?: return
        points = JSONArray(); recNanos = 0; recBytes = 0; recStartElapsed = 0
        val opts = FileOutputOptions.Builder(File(folder, "walk.mp4")).build()
        activeRecording = vc.output.prepareRecording(ctx, opts).start(ContextCompat.getMainExecutor(ctx)) { ev ->
            when (ev) {
                is VideoRecordEvent.Start -> { recStartElapsed = SystemClock.elapsedRealtime(); recStartWall = System.currentTimeMillis() }
                is VideoRecordEvent.Status -> { recNanos = ev.recordingStats.recordedDurationNanos; recBytes = ev.recordingStats.numBytesRecorded }
                is VideoRecordEvent.Finalize -> {
                    val ok = !ev.hasError() || ev.error == VideoRecordEvent.Finalize.ERROR_SOURCE_INACTIVE
                    saveTrack()
                    message = if (ok) "Saved %d:%02d of video · open ☰ to send it to the Mac".format(recNanos/60_000_000_000, (recNanos/1_000_000_000) % 60)
                              else "The video could not be saved (${ev.error}). Free some space and try again."
                    recording = false; activeRecording = null; lock(false)
                    onFinished(if (ok) dir else null)
                }
                else -> {}
            }
        }
        recording = true; message = "Recording · walk slowly round the place, keep it in view"
    }

    fun stop() {
        if (mode == Mode.PHOTOS) {
            recording = false; lock(false)
            dir?.let { File(it, "track.json").writeText(track.toString()) }
            message = "Saved $count photos · open ☰ to send them to the Mac"
            onFinished(dir)
        } else {
            message = "Saving the video…"
            activeRecording?.stop()                 // the Finalize event finishes the job
        }
    }

    private fun saveTrack() {
        val d = dir ?: return
        val t = JSONObject().put("start", recStartWall).put("video", "walk.mp4").put("points", points)
        focal35()?.let { t.put("focal35", it) }
        File(d, "track.json").writeText(t.toString())
    }

    // ---- live guidance and the PHOTOS shutter ------------------------------------------------------------
    private val handler = android.os.Handler(Looper.getMainLooper())
    private fun tick() {
        val now = SystemClock.elapsedRealtime()
        val steady = steadySince > 0 && now - steadySince > 180
        val fix = location?.takeIf { now - it.elapsedRealtimeNanos/1_000_000 < 5000 }
        if (recording && mode == Mode.PHOTOS && !busy && steady && now - lastShot > interval*1000) shoot()
        if (recording && mode == Mode.FILM && recStartElapsed > 0) {
            val speed = if (fix?.hasSpeed() == true) fix.speed else 0f
            val secs = (now - recStartElapsed)/1000
            warn = true
            message = when {
                fix == null -> "No GPS — stay outside, under open sky"
                speed > 1.6f -> "Slower please — about half your normal pace"
                angular > 0.9f -> "Turn more slowly"
                pitch < -60f -> "Lift the phone: film the place, not your feet"
                pitch > 45f -> "Tilt down a little"
                secs > 480 -> "That's plenty — you can stop (8 min)"
                else -> { warn = false; if (secs < 20) "Good · walk slowly, keep the place in view" else "Good · keep going all the way round" }
            }
        }
        val seconds = if (recording && mode == Mode.FILM && recStartElapsed > 0) ((now - recStartElapsed)/1000).toInt() else 0
        onState(State(mode, count, seconds, (recBytes/1_000_000).toInt(), fix?.accuracy, steady, pitch, recording, message, warn))
        handler.postDelayed({ tick() }, 100)
    }

    private fun shoot() {
        val ic = imageCapture ?: return; val folder = dir ?: return
        busy = true; lastShot = SystemClock.elapsedRealtime()
        val file = File(folder, "IMG_%04d.jpg".format(count + 1))
        val fix = location
        ic.takePicture(ImageCapture.OutputFileOptions.Builder(file).build(), ContextCompat.getMainExecutor(ctx),
            object : ImageCapture.OnImageSavedCallback {
                override fun onImageSaved(r: ImageCapture.OutputFileResults) {
                    if (fix != null && fix.accuracy < 30f) {
                        ExifInterface(file.absolutePath).apply { setGpsInfo(fix); saveAttributes() }
                        track.put(JSONObject().put("file", file.name).put("lat", fix.latitude).put("lon", fix.longitude)
                            .put("alt", fix.altitude).put("acc", fix.accuracy.toDouble()).put("pitch", pitch.toDouble()))
                    }
                    count++
                    sinceGround = if (pitch < -35f) 0 else sinceGround + 1
                    message = when {
                        fix == null -> "Waiting for GPS — stay outside"
                        sinceGround >= 6 -> "Next photo: point down at the ground ahead"
                        else -> "Good · keep walking · one step per photo"
                    }
                    busy = false
                }
                override fun onError(e: ImageCaptureException) { message = "Photo failed: ${e.message}"; busy = false }
            })
    }

    // ---- sensors ------------------------------------------------------------------------------------------
    override fun onSensorChanged(e: SensorEvent) {
        when (e.sensor.type) {
            Sensor.TYPE_GYROSCOPE -> {
                angular = sqrt(e.values[0]*e.values[0] + e.values[1]*e.values[1] + e.values[2]*e.values[2])
                if (angular < 0.35f) { if (steadySince == 0L) steadySince = SystemClock.elapsedRealtime() } else steadySince = 0L
            }
            Sensor.TYPE_GAME_ROTATION_VECTOR -> {
                val r = FloatArray(9)
                SensorManager.getRotationMatrixFromVector(r, e.values)
                // landscape: the camera looks along the device's -Z; its tilt below the horizon is the pitch
                pitch = Math.toDegrees(Math.asin((-r[8]).toDouble().coerceIn(-1.0, 1.0))).toFloat()
            }
        }
    }
    override fun onAccuracyChanged(s: Sensor?, a: Int) {}

    private val gps = LocationListener { l ->
        location = l
        if (recording && mode == Mode.FILM && recStartElapsed > 0 && l.accuracy < 50f) {
            val t = l.elapsedRealtimeNanos/1_000_000 - recStartElapsed      // ms since the first video frame
            points.put(JSONObject().put("t", t).put("lat", l.latitude).put("lon", l.longitude)
                .put("alt", if (l.hasAltitude()) l.altitude else JSONObject.NULL).put("acc", l.accuracy.toDouble())
                .put("speed", if (l.hasSpeed()) l.speed.toDouble() else JSONObject.NULL))
        }
    }
    @SuppressLint("MissingPermission")
    private fun startGps() {
        if (locations.isProviderEnabled(LocationManager.GPS_PROVIDER))
            locations.requestLocationUpdates(LocationManager.GPS_PROVIDER, 500L, 0f, gps, Looper.getMainLooper())
    }
}
