package liquidui.glass.demo

import android.graphics.HardwareRenderer
import android.graphics.PixelFormat
import android.graphics.RenderNode
import android.hardware.HardwareBuffer
import android.media.ImageReader
import android.os.SystemClock
import android.util.Log
import android.view.MotionEvent
import android.view.View
import androidx.annotation.RequiresApi
import androidx.compose.runtime.snapshots.Snapshot
import androidx.compose.runtime.withFrameNanos
import kotlin.math.PI
import kotlin.math.cos

/**
 * Moves things on their own and times every frame from the first drawing call to the moment the GPU is
 * done, whatever the screen's own rate is. Under 8.3 ms there is room for 120 frames a second.
 */
@RequiresApi(33)
class Bench(private val view: View) {
    class Result(val name: String, val median: Double, val slow: Double) {
        override fun toString() = "%-14s typical %5.1f ms   slowest 5%% %5.1f ms".format(name, median, slow)
    }

    private val reader = ImageReader.newInstance(view.width, view.height, PixelFormat.RGBA_8888, 3, HardwareBuffer.USAGE_GPU_COLOR_OUTPUT or HardwareBuffer.USAGE_GPU_SAMPLED_IMAGE)
    private val root = RenderNode("bench").apply { setPosition(0, 0, view.width, view.height) }
    private val renderer = HardwareRenderer().apply { setSurface(reader.surface); setContentRoot(root); start() }

    private fun draw(): Double {
        val t = System.nanoTime()
        Snapshot.sendApplyNotifications()
        view.draw(root.beginRecording())
        root.endRecording()
        renderer.createRenderRequest().setWaitForPresent(true).syncAndDraw()
        reader.acquireLatestImage()?.use { it.fence.awaitForever() }
        return (System.nanoTime() - t) / 1e6
    }

    /** Once per screen frame, after the components have moved on. */
    private suspend fun frame(step: () -> Unit): Double {
        withFrameNanos { }
        step()
        // Let the window's last frame finish first, so that it isn't counted here.
        idle.createRenderRequest().setWaitForPresent(true).syncAndDraw()
        idleReader.acquireLatestImage()?.use { it.fence.awaitForever() }
        return draw()
    }
    private val idleReader = ImageReader.newInstance(8, 8, PixelFormat.RGBA_8888, 3, HardwareBuffer.USAGE_GPU_COLOR_OUTPUT or HardwareBuffer.USAGE_GPU_SAMPLED_IMAGE)
    private val idle = HardwareRenderer().apply { setSurface(idleReader.surface); setContentRoot(RenderNode("idle").also { it.setPosition(0, 0, 8, 8); it.beginRecording(); it.endRecording() }); start() }

    private suspend fun measure(name: String, frames: Int = 60, step: (Int) -> Unit): Result {
        val all = ArrayList<Double>()
        for (i in 0 until frames + 10) { val ms = frame { step(i) }; if (i >= 10) all += ms }
        all.sort()
        return Result(name, all[all.size / 2], all[all.size * 95 / 100]).also { Log.i("GlassBench", it.toString()) }
    }

    private var pressedAt = 0L
    private fun touch(action: Int, x: Float, y: Float) {
        val d = view.resources.displayMetrics.density
        val now = SystemClock.uptimeMillis()
        if (action == MotionEvent.ACTION_DOWN) pressedAt = now
        val e = MotionEvent.obtain(pressedAt, now, action, x * d, y * d, 0)
        view.dispatchTouchEvent(e)
        e.recycle()
    }
    private fun drag(i: Int, frames: Int, from: Float, to: Float, y: Float) {
        val x = from + (to - from) * (0.5 - 0.5 * cos(i * 2 * PI / 60)).toFloat()
        touch(if (i == 0) MotionEvent.ACTION_DOWN else if (i == frames + 9) MotionEvent.ACTION_UP else MotionEvent.ACTION_MOVE, x, y)
    }
    private fun taps(i: Int, on: Pair<Float, Float>, off: Pair<Float, Float>) = when (i % 50) {
        0 -> touch(MotionEvent.ACTION_DOWN, on.first, on.second); 2 -> touch(MotionEvent.ACTION_UP, on.first, on.second)
        25 -> touch(MotionEvent.ACTION_DOWN, off.first, off.second); 27 -> touch(MotionEvent.ACTION_UP, off.first, off.second)
        else -> Unit
    }

    /** Positions fit the demo's pages, in dp. */
    suspend fun all(show: (Int) -> Unit): List<Result> {
        val h = view.height / view.resources.displayMetrics.density
        val w = view.width / view.resources.displayMetrics.density
        val out = ArrayList<Result>()
        show(0); repeat(40) { frame {} }
        out += measure("Standing still") {}
        out += measure("Scrolling") { pageScroll.dispatchRawDelta(if (it / 30 % 2 == 0) 14f else -14f) }
        pageScroll.dispatchRawDelta(-9999f); repeat(20) { frame {} }
        out += measure("Slider") { drag(it, 60, w * 0.55f, w * 0.2f, 409f) }
        out += measure("Tab bar") { drag(it, 60, w * 0.18f, w * 0.18f + 3, h - 61f) }
        out += measure("Tab bar drag") { drag(it, 61, w * 0.18f, w * 0.8f, h - 61f) }
        touch(MotionEvent.ACTION_CANCEL, 0f, 0f)
        show(1); repeat(40) { frame {} }
        out += measure("Menu") { taps(it, 60f to 153f, 350f to 700f) }
        repeat(40) { frame {} }
        out += measure("Alert") { taps(it, 55f to 445f, 270f to 470f) }
        repeat(40) { frame {} }
        out += measure("Sheet") { taps(it, 250f to 445f, 200f to 200f) }
        idle.stop(); idle.destroy(); idleReader.close()
        renderer.stop(); renderer.destroy(); reader.close(); root.discardDisplayList()
        return out
    }
}
