package com.example.hindu

import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Shader
import android.graphics.Typeface
import android.service.wallpaper.WallpaperService
import android.view.SurfaceHolder
import kotlin.math.max

class GitaWallpaperService : WallpaperService() {
    override fun onCreateEngine(): Engine = GitaEngine()

    private inner class GitaEngine : Engine() {
        private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        private var visible = false
        private var surfaceWidth = 0
        private var surfaceHeight = 0

        override fun onVisibilityChanged(isVisible: Boolean) {
            visible = isVisible
            if (isVisible) drawVerse()
        }

        override fun onSurfaceChanged(holder: SurfaceHolder, format: Int, width: Int, height: Int) {
            super.onSurfaceChanged(holder, format, width, height)
            surfaceWidth = width
            surfaceHeight = height
            drawVerse()
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder) {
            visible = false
            super.onSurfaceDestroyed(holder)
        }

        private fun drawVerse() {
            if (!visible && surfaceWidth == 0) return
            val holder = surfaceHolder
            var canvas: Canvas? = null
            try {
                canvas = holder.lockCanvas()
                if (canvas != null) render(canvas)
            } catch (_: IllegalArgumentException) {
                // The system may destroy the surface while a frame is being drawn.
            } finally {
                if (canvas != null) holder.unlockCanvasAndPost(canvas)
            }
        }

        private fun render(canvas: Canvas) {
            val width = canvas.width.toFloat()
            val height = canvas.height.toFloat()
            paint.shader = LinearGradient(
                0f, 0f, width, height,
                intArrayOf(Color.rgb(122, 52, 24), Color.rgb(46, 20, 12)),
                null,
                Shader.TileMode.CLAMP
            )
            canvas.drawRect(0f, 0f, width, height, paint)
            paint.shader = null

            val prefs = getSharedPreferences("GitaLockWallpaper", MODE_PRIVATE)
            val fallbackText = "You have a right to action alone, never to its fruits."
            val verse = prefs.getString("verse_text", fallbackText) ?: fallbackText
            val reference = prefs.getString("verse_reference", "Gita 2.47") ?: "Gita 2.47"

            val sidePadding = width * 0.11f
            val maxTextWidth = width - sidePadding * 2
            val centerY = height * 0.53f
            val baseSize = max(24f, width * 0.057f)

            paint.color = Color.rgb(240, 200, 120)
            paint.typeface = Typeface.create("serif", Typeface.NORMAL)
            paint.textSize = baseSize * 1.8f
            canvas.drawText("\u201C", sidePadding, centerY - baseSize * 1.8f, paint)

            paint.color = Color.rgb(253, 246, 232)
            paint.textSize = baseSize
            paint.typeface = Typeface.create("serif", Typeface.NORMAL)
            val lines = wrapText(verse, paint, maxTextWidth)
            val lineHeight = baseSize * 1.48f
            val totalHeight = lines.size * lineHeight
            var y = centerY - totalHeight / 2f
            lines.forEach { line ->
                canvas.drawText(line, sidePadding, y, paint)
                y += lineHeight
            }

            paint.color = Color.rgb(240, 200, 120)
            paint.textSize = baseSize * 0.62f
            paint.typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
            canvas.drawText(reference.uppercase(), sidePadding, y + baseSize * 1.5f, paint)
        }

        private fun wrapText(text: String, paint: Paint, maxWidth: Float): List<String> {
            val lines = mutableListOf<String>()
            var current = ""
            text.split(Regex("\\s+")).forEach { word ->
                val candidate = if (current.isEmpty()) word else "$current $word"
                if (current.isNotEmpty() && paint.measureText(candidate) > maxWidth) {
                    lines.add(current)
                    current = word
                } else {
                    current = candidate
                }
            }
            if (current.isNotEmpty()) lines.add(current)
            return lines
        }
    }
}
