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

    private fun call(method: String, u: URL, body: File? = null, timeoutMs: Int = 15000): JSONObject {
        val c = u.openConnection() as HttpURLConnection
        c.requestMethod = method
        c.connectTimeout = timeoutMs; c.readTimeout = timeoutMs * 4
        c.setRequestProperty("X-Eutopia-Code", code)
        if (body != null) {
            c.doOutput = true
            c.setFixedLengthStreamingMode(body.length())
            c.setRequestProperty("Content-Type", "image/jpeg")
            body.inputStream().use { input -> c.outputStream.use { input.copyTo(it, 1 shl 16) } }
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
    fun upload(capture: String, file: File): JSONObject = call("PUT", url("/upload", "capture" to capture, "file" to file.name), file)
    fun start(capture: String, quality: String): JSONObject = call("POST", url("/start", "capture" to capture, "quality" to quality))
    fun status(capture: String): JSONObject = call("GET", url("/status", "capture" to capture))
}

class MacError(message: String) : Exception(message)
