package com.eutopia4d.capture

import android.annotation.SuppressLint
import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.hardware.camera2.CaptureRequest
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Looper
import android.os.SystemClock
import androidx.camera.camera2.interop.Camera2CameraControl
import androidx.camera.camera2.interop.CaptureRequestOptions
import androidx.camera.camera2.interop.ExperimentalCamera2Interop
import androidx.camera.core.Camera
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageCapture
import androidx.camera.core.ImageCaptureException
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.exifinterface.media.ExifInterface
import androidx.lifecycle.LifecycleOwner
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import kotlin.math.sqrt

/**
 * Hands-free photo capture for 3D: while recording it takes a photo whenever the phone is steady and enough
 * time has passed, with exposure and white balance locked for the whole walk (the same wall must look the
 * same in every photo), and writes the GPS position into each photo.
 */
@OptIn(ExperimentalCamera2Interop::class)
class Capturer(private val ctx: Context, private val owner: LifecycleOwner, private val view: PreviewView) : SensorEventListener {

    data class State(val count: Int, val gpsAccuracy: Float?, val steady: Boolean, val pitchDeg: Float,
                     val sinceGround: Int, val recording: Boolean, val message: String)

    var onState: (State) -> Unit = {}
    private var camera: Camera? = null
    private var imageCapture: ImageCapture? = null
    private val sensors = ctx.getSystemService(Context.SENSOR_SERVICE) as SensorManager
    private val locations = ctx.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    private var location: Location? = null
    private var angular = 0f; private var steadySince = 0L; private var pitch = 0f
    private var recording = false; private var busy = false; private var lastShot = 0L
    private var dir: File? = null; private var count = 0; private var sinceGround = 0
    private val track = JSONArray()
    private var message = "Point at the place and press record"

    /** Seconds between photos at the most; one step at normal walking pace. */
    var interval = 0.75

    fun bind() {
        val future = ProcessCameraProvider.getInstance(ctx)
        future.addListener({
            val provider = future.get()
            val preview = Preview.Builder().build().also { it.setSurfaceProvider(view.surfaceProvider) }
            imageCapture = ImageCapture.Builder()
                .setCaptureMode(ImageCapture.CAPTURE_MODE_MAXIMIZE_QUALITY)
                .setJpegQuality(95)
                .setTargetRotation(view.display?.rotation ?: (ctx as android.app.Activity).windowManager.defaultDisplay.rotation)
                .build()
            provider.unbindAll()
            camera = provider.bindToLifecycle(owner, CameraSelector.DEFAULT_BACK_CAMERA, preview, imageCapture)
            lock(false)
        }, ContextCompat.getMainExecutor(ctx))
        sensors.getDefaultSensor(Sensor.TYPE_GYROSCOPE)?.let { sensors.registerListener(this, it, SensorManager.SENSOR_DELAY_GAME) }
        sensors.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR)?.let { sensors.registerListener(this, it, SensorManager.SENSOR_DELAY_UI) }
        startGps()
        tick()
    }

    fun release() { sensors.unregisterListener(this); locations.removeUpdates(gps) }

    private fun lock(on: Boolean) {
        val cam = camera ?: return
        Camera2CameraControl.from(cam.cameraControl).setCaptureRequestOptions(
            CaptureRequestOptions.Builder()
                .setCaptureRequestOption(CaptureRequest.CONTROL_AE_LOCK, on)
                .setCaptureRequestOption(CaptureRequest.CONTROL_AWB_LOCK, on)
                .build())
    }

    fun start(folder: File) {
        dir = folder.also { it.mkdirs() }; count = 0; sinceGround = 0; track.put(JSONObject().put("start", System.currentTimeMillis()))
        lock(true)                                  // freeze the exposure the camera has settled on
        recording = true; lastShot = 0; message = "Walk slowly along the building · one step per photo"
    }

    fun stop(): Int {
        recording = false; lock(false)
        dir?.let { File(it, "track.json").writeText(track.toString()) }
        message = "Saved $count photos"
        return count
    }

    // ---- the automatic shutter -------------------------------------------------------------------------
    private val handler = android.os.Handler(Looper.getMainLooper())
    private fun tick() {
        val now = SystemClock.elapsedRealtime()
        val steady = steadySince > 0 && now - steadySince > 180
        if (recording && !busy && steady && now - lastShot > interval*1000) shoot()
        onState(State(count, location?.takeIf { now - it.elapsedRealtimeNanos/1_000_000 < 5000 }?.accuracy,
            steady, pitch, sinceGround, recording, message))
        handler.postDelayed({ tick() }, 80)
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

    // ---- sensors ----------------------------------------------------------------------------------------
    override fun onSensorChanged(e: SensorEvent) {
        when (e.sensor.type) {
            Sensor.TYPE_GYROSCOPE -> {
                angular = sqrt(e.values[0]*e.values[0] + e.values[1]*e.values[1] + e.values[2]*e.values[2])
                if (angular < 0.35f) { if (steadySince == 0L) steadySince = SystemClock.elapsedRealtime() } else steadySince = 0L
            }
            Sensor.TYPE_GAME_ROTATION_VECTOR -> {
                val r = FloatArray(9); val o = FloatArray(3)
                SensorManager.getRotationMatrixFromVector(r, e.values)
                // landscape: camera points along the device's -Z; its tilt below the horizon is the pitch
                val camZ = -r[8]
                pitch = Math.toDegrees(Math.asin(camZ.toDouble().coerceIn(-1.0, 1.0))).toFloat()
                SensorManager.getOrientation(r, o)
            }
        }
    }
    override fun onAccuracyChanged(s: Sensor?, a: Int) {}

    private val gps = LocationListener { l -> location = l }
    @SuppressLint("MissingPermission")
    private fun startGps() {
        if (locations.isProviderEnabled(LocationManager.GPS_PROVIDER))
            locations.requestLocationUpdates(LocationManager.GPS_PROVIDER, 500L, 0f, gps, Looper.getMainLooper())
    }
}
