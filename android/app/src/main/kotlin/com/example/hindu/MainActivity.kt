package com.example.hindu

import android.app.WallpaperManager
import android.content.ComponentName
import android.content.Intent
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel

class MainActivity : FlutterActivity() {
    private val wallpaperChannel = "gitalock/wallpaper"
    private val preferences by lazy {
        getSharedPreferences("GitaLockWallpaper", MODE_PRIVATE)
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, wallpaperChannel)
            .setMethodCallHandler { call, result ->
                when (call.method) {
                    "setVerseAndOpenPicker" -> {
                        val text = call.argument<String>("text")
                        val reference = call.argument<String>("reference")
                        val sanskrit = call.argument<String>("sanskrit") ?: ""
                        if (text.isNullOrBlank() && sanskrit.isBlank()) {
                            result.error("INVALID_VERSE", "Hindi or Sanskrit verse text is required.", null)
                            return@setMethodCallHandler
                        }

                        preferences.edit()
                            .putString("verse_text", text)
                            .putString("verse_sanskrit", sanskrit)
                            .putString("verse_reference", reference ?: "")
                            .putInt("background_start", call.argument<Int>("backgroundStart") ?: android.graphics.Color.rgb(122, 52, 24))
                            .putInt("background_end", call.argument<Int>("backgroundEnd") ?: android.graphics.Color.rgb(46, 20, 12))
                            .putFloat("font_scale", (call.argument<Double>("fontScale") ?: 1.0).toFloat())
                            .putBoolean("centered_text", call.argument<Boolean>("centered") ?: true)
                            .putString("background_image_path", call.argument<String>("imagePath"))
                            .apply()

                        try {
                            val intent = Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER).apply {
                                putExtra(
                                    WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                                    ComponentName(this@MainActivity, GitaWallpaperService::class.java)
                                )
                            }
                            startActivity(intent)
                            result.success(true)
                        } catch (error: Exception) {
                            result.error("WALLPAPER_PICKER_UNAVAILABLE", error.message, null)
                        }
                    }
                    else -> result.notImplemented()
                }
            }
    }
}
