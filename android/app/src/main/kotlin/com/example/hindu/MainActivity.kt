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
                        if (text.isNullOrBlank() || reference.isNullOrBlank()) {
                            result.error("INVALID_VERSE", "Verse text and reference are required.", null)
                            return@setMethodCallHandler
                        }

                        preferences.edit()
                            .putString("verse_text", text)
                            .putString("verse_reference", reference)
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
