package liquidui.glass.motion

import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sign

/**
 * A finger on glass: it grows by a few points, stretches toward the finger, lights up around it and
 * springs back. Sizes in dp. The numbers are UIKit's own, by the size of the glass.
 */
class PressMachine(private val pullLimit: Double = 32.0, private val fixedScale: Double? = null) : Machine {
    private var width = 0.0
    private var height = 0.0
    private var held = false
    private var sampled = false
    private var ox = 0.0
    private var oy = 0.0
    private val growth = Spring(1.0)
    private val x = Spring()
    private val y = Spring()
    private val strain = Spring()
    private val shine = Spring()
    private val all = listOf(growth, x, y, strain, shine)
    private var scaleTo = 1.0
    private var threshold = 2000.0
    private var tracking = SpringSpec(0.262, 0.625)
    private var rebound = SpringSpec(0.4, 0.375)

    var spotX = 0.0; private set
    var spotY = 0.0; private set
    val pressed get() = held
    val light get() = shine.value
    val scaleX get() = max(0.01, growth.value + strain.value)
    val scaleY get() = max(0.01, growth.value - strain.value)
    /** Where the glass is now, in its own resting coordinates. */
    val body get() = Box.centered(width / 2 + x.value * scaleX, height / 2 + y.value * scaleY, width * scaleX, height * scaleY)
    val shiftX get() = x.value * scaleX
    val shiftY get() = y.value * scaleY

    fun size(w: Double, h: Double) {
        if (w == width && h == height) return
        width = w; height = h
        val long = max(w, h)
        val compact = long < 120
        val t = if (compact) 0.0 else ((min(w, h) - 44) / 116).coerceIn(0.0, 1.0)
        val s = if (compact) 0.0 else ((long - 44) / 116).coerceIn(0.0, 1.0)
        scaleTo = fixedScale ?: if (long > 0) 1 + (16 - 12 * t) / long else 1.0
        threshold = if (compact) 2000.0 else 6000 + 18000 * t
        tracking = SpringSpec(0.262 + 0.052 * s, 0.625)
        rebound = SpringSpec(0.4 - 0.04 * s, 0.375 + 0.225 * s)
        if (held) aim(true, spotX, spotY)
    }

    private fun aim(active: Boolean, px: Double, py: Double) {
        val spring = if (active) tracking else rebound
        fun amount(p: Double, start: Double, length: Double): Double {
            val travel = p - start
            val inside = p.coerceIn(0.0, length) - start.coerceIn(0.0, length)
            return sign(travel) * min(pullLimit / max(1.0, length), (abs(travel) - 0.75 * abs(inside)) / threshold)
        }
        val dx = amount(px, ox, width)
        val dy = amount(py, oy, height)
        growth.animate(if (active) scaleTo else 1.0, spring)
        x.animate(dx * width, spring)
        y.animate(dy * height, spring)
        strain.animate(abs(dx) - abs(dy), spring)
        shine.animate(if (active) 1.0 else 0.0, SpringSpec(if (active) 0.1 else 0.5, 1.0))
    }

    fun press(px: Double, py: Double) {
        ox = px; oy = py; spotX = px; spotY = py
        held = true; sampled = false
        aim(true, px, py)
    }

    fun move(px: Double, py: Double) {
        if (!held) return
        spotX = px.coerceIn(0.0, width); spotY = py.coerceIn(0.0, height)
        aim(true, px, py)
    }

    fun release() {
        if (!held) return
        held = false
        // A tap shorter than a frame is still shown: it lets go once it has been seen.
        if (sampled) aim(false, ox, oy)
    }

    override fun advance(dt: Double, now: Double): Boolean {
        for (s in all) s.step(dt)
        if (!sampled && dt > 0) {
            sampled = true
            if (!held && shine.target != 0.0) aim(false, ox, oy)
        }
        if (!held && sampled) {
            val extent = max(width, height)
            for (s in listOf(x, y, growth, strain)) {
                val unit = if (s === x || s === y) 1.0 else extent
                if (abs(s.value - s.target) * unit < 0.01 && abs(s.velocity) * unit < 0.2) s.snap(s.target)
            }
        }
        return all.any { it.active }
    }
}
