package com.example.hindu

import android.graphics.Canvas
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Shader
import android.graphics.Typeface
import android.graphics.Rect
import android.graphics.RectF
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
        private var backgroundBitmap: Bitmap? = null
        private var loadedImagePath: String? = null

        override fun onVisibilityChanged(isVisible: Boolean) {
            visible = isVisible
            if (isVisible) drawVerse()
        }

        private fun centerCropSource(bitmapWidth: Int, bitmapHeight: Int, viewWidth: Float, viewHeight: Float): Rect {
            val bitmapRatio = bitmapWidth.toFloat() / bitmapHeight
            val viewRatio = viewWidth / viewHeight
            return if (bitmapRatio > viewRatio) {
                val cropWidth = (bitmapHeight * viewRatio).toInt()
                val left = (bitmapWidth - cropWidth) / 2
                Rect(left, 0, left + cropWidth, bitmapHeight)
            } else {
                val cropHeight = (bitmapWidth / viewRatio).toInt()
                val top = (bitmapHeight - cropHeight) / 2
                Rect(0, top, bitmapWidth, top + cropHeight)
            }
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
            val prefs = getSharedPreferences("GitaLockWallpaper", MODE_PRIVATE)
            val imagePath = prefs.getString("background_image_path", null)
            if (imagePath != loadedImagePath) {
                backgroundBitmap?.recycle()
                backgroundBitmap = imagePath?.let { BitmapFactory.decodeFile(it) }
                loadedImagePath = imagePath
            }
            val bitmap = backgroundBitmap
            if (bitmap != null && !bitmap.isRecycled) {
                val source = centerCropSource(bitmap.width, bitmap.height, width, height)
                canvas.drawBitmap(bitmap, source, RectF(0f, 0f, width, height), paint)
                paint.color = Color.argb(82, 0, 0, 0)
                canvas.drawRect(0f, 0f, width, height, paint)
                paint.color = Color.WHITE
            } else {
                paint.shader = LinearGradient(
                    0f, 0f, width, height,
                    intArrayOf(prefs.getInt("background_start", Color.rgb(122, 52, 24)), prefs.getInt("background_end", Color.rgb(46, 20, 12))),
                    null,
                    Shader.TileMode.CLAMP
                )
                canvas.drawRect(0f, 0f, width, height, paint)
                paint.shader = null
            }

            val verse = prefs.getString("verse_text", "You have a right to action alone, never to its fruits.") ?: ""
            val sanskrit = prefs.getString("verse_sanskrit", "") ?: ""
            val reference = prefs.getString("verse_reference", "Gita 2.47") ?: ""
            val fontScale = prefs.getFloat("font_scale", 1f).coerceIn(.8f, 1.4f)
            val centered = prefs.getBoolean("centered_text", true)

            val sidePadding = width * 0.11f
            val maxTextWidth = width - sidePadding * 2
            val centerY = height * 0.53f
            val baseSize = max(24f, width * 0.057f) * fontScale
            paint.textAlign = if (centered) Paint.Align.CENTER else Paint.Align.LEFT
            val textX = if (centered) width / 2f else sidePadding

            paint.color = Color.rgb(240, 200, 120)
            paint.typeface = Typeface.create("serif", Typeface.NORMAL)
            paint.textSize = baseSize * 1.8f
            canvas.drawText("\u201C", textX, centerY - baseSize * 1.8f, paint)

            paint.color = Color.rgb(253, 246, 232)
            paint.textSize = baseSize
            paint.typeface = Typeface.create("serif", Typeface.NORMAL)
            val displayText = listOf(verse, sanskrit).filter { it.isNotBlank() }
            val lines = displayText.flatMap { wrapText(it, paint, maxTextWidth) }
            val lineHeight = baseSize * 1.48f
            val totalHeight = lines.size * lineHeight + if (verse.isNotBlank() && sanskrit.isNotBlank()) baseSize else 0f
            var y = centerY - totalHeight / 2f
            lines.forEach { line ->
                canvas.drawText(line, textX, y, paint)
                y += lineHeight
            }

            if (reference.isNotBlank()) {
                paint.color = Color.rgb(240, 200, 120)
                paint.textSize = baseSize * 0.62f
                paint.typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
                canvas.drawText(reference.uppercase(), textX, y + baseSize * 1.5f, paint)
            }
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
