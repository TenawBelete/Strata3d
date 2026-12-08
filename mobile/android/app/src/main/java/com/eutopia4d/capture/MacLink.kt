package com.eutopia4d.capture

import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder

/** Talks to the Eutopia4D inbox server on the Mac (tools/inbox/inbox_server.py) over the home Wi-Fi. */
class MacLink(private val host: String, private val code: String) {

    private fun url(path: String, vararg q: Pair<String, String>): URL {
        val query = q.joinToString("&") { (k, v) -> k + "=" + URLEncoder.encode(v, "UTF-8") }
        val base = if (host.contains(":")) host else "$host:8016"
        return URL("http://$base$path" + if (query.isEmpty()) "" else "?$query")
    }

    private fun call(method: String, u: URL, body: File? = null, timeoutMs: Int = 15000, progress: (Long) -> Unit = {}): JSONObject {
        val c = u.openConnection() as HttpURLConnection
        c.requestMethod = method
        c.connectTimeout = timeoutMs; c.readTimeout = if (body != null) 10*60_000 else timeoutMs * 4
        c.setRequestProperty("X-Eutopia-Code", code)
        if (body != null) {
            c.doOutput = true
            c.setFixedLengthStreamingMode(body.length())     // streamed: a 1 GB video never sits in memory
            c.setRequestProperty("Content-Type", when (body.extension.lowercase()) {
                "mp4" -> "video/mp4"; "mov" -> "video/quicktime"; "json" -> "application/json"; else -> "image/jpeg" })
            body.inputStream().use { input -> c.outputStream.use { out ->
                val buf = ByteArray(1 shl 18); var sent = 0L
                while (true) { val n = input.read(buf); if (n < 0) break; out.write(buf, 0, n); sent += n; progress(sent) }
            } }
        } else if (method == "POST") {
            c.doOutput = true; c.setFixedLengthStreamingMode(0); c.outputStream.close()
        }
        val status = c.responseCode
        val text = (if (status < 400) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: "{}"
        c.disconnect()
        val json = try { JSONObject(text) } catch (e: Exception) { JSONObject().put("message", text) }
        if (status >= 400) throw MacError(json.optString("message", "The Mac answered $status"))
        return json
    }

    fun hello(): JSONObject = call("GET", url("/hello"), timeoutMs = 4000)
    fun upload(capture: String, file: File, progress: (Long) -> Unit = {}): JSONObject =
        call("PUT", url("/upload", "capture" to capture, "file" to file.name), file, progress = progress)
    fun start(capture: String, quality: String): JSONObject = call("POST", url("/start", "capture" to capture, "quality" to quality))
    fun status(capture: String): JSONObject = call("GET", url("/status", "capture" to capture))
}

class MacError(message: String) : Exception(message)
