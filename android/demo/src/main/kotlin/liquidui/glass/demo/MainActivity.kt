package liquidui.glass.demo

import android.os.Build
import android.os.Bundle
import android.view.ViewGroup
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import androidx.compose.ui.platform.AndroidUiDispatcher
import liquidui.glass.GlassSettings
import liquidui.glass.preloadGlass

class MainActivity : ComponentActivity() {
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        val display = if (Build.VERSION.SDK_INT >= 30) display else @Suppress("DEPRECATION") windowManager.defaultDisplay
        GlassSettings.simple = intent.getStringExtra("mode") in listOf("simple", "bench-simple")
        enableEdgeToEdge()
        pageMoves = intent.getStringExtra("mode") == "bench-live"
        preloadGlass()
        // Many phones keep apps at 60 frames a second unless they ask for more.
        display?.let { d ->
            val now = d.mode
            val best = d.supportedModes.filter { it.physicalWidth == now.physicalWidth && it.physicalHeight == now.physicalHeight }.maxByOrNull { it.refreshRate }
            if (best != null) window.attributes = window.attributes.also { it.preferredDisplayModeId = best.modeId }
        }
        val dark = intent.getStringExtra("look")
        val page = intent.getStringExtra("page")
        setContent { Demo(page, dark, intent.getStringExtra("open").orEmpty()) }
        if (intent.getStringExtra("mode").orEmpty().startsWith("bench")) speedTest(1500)
    }

    /** Draws the pages as fast as it can and shows the times. It takes about half a minute. */
    fun speedTest(wait: Long = 400) {
        if (Build.VERSION.SDK_INT < 33) { speed = "This needs Android 13"; return }
        lifecycleScope.launch(AndroidUiDispatcher.Main) {
            delay(wait)
            val results = Bench(window.decorView.findViewById<ViewGroup>(android.R.id.content).getChildAt(0)).all { pageTab = it }
            speed = results.joinToString("\n") { "%s: %.1f ms, slowest %.1f".format(it.name, it.median, it.slow) }
            pageTab = 3
        }
    }
}
