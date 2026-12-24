package liquidui.glass.motion

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.sign
import kotlin.math.sin
import kotlin.math.sqrt

/** A spring as Apple describes one: how much it bounces, and its period in seconds. */
class SpringSpec(val response: Double, val damping: Double)

/** A value on a spring, solved exactly, so it moves the same at any frame rate. */
class Spring(start: Double = 0.0) {
    var value = start
    var velocity = 0.0
    var target = start
    var active = false
        internal set
    private var spec: SpringSpec? = null

    fun snap(to: Double) {
        value = to; target = to; velocity = 0.0; active = false
    }

    fun animate(to: Double, spec: SpringSpec, velocity: Double = this.velocity) {
        this.spec = spec
        target = to
        this.velocity = velocity
        active = value != to || velocity != 0.0
    }

    /** Advance by `dt` seconds. Returns whether it is still moving. */
    fun step(dt: Double): Boolean {
        val s = spec
        if (!active || s == null || dt <= 0) return active
        val x0 = value - target
        val v0 = velocity
        val omega = 2 * PI / s.response
        val zeta = s.damping
        val offset: Double
        val speed: Double
        if (zeta < 1) {
            val wd = omega * sqrt(1 - zeta * zeta)
            val decay = exp(-zeta * omega * dt)
            val b = (v0 + zeta * omega * x0) / wd
            val c = cos(wd * dt)
            val n = sin(wd * dt)
            offset = decay * (x0 * c + b * n)
            speed = decay * ((b * wd - zeta * omega * x0) * c - (x0 * wd + zeta * omega * b) * n)
        } else {
            val b = v0 + omega * x0
            val decay = exp(-omega * dt)
            offset = (x0 + b * dt) * decay
            speed = (b - omega * (x0 + b * dt)) * decay
        }
        if (abs(offset) < 1e-4 && abs(speed) < 1e-3) snap(target)
        else { value = target + offset; velocity = speed }
        return active
    }
}

/** Past an edge a short pull follows the finger, and a long one never goes further than `limit`. */
fun rubberBand(distance: Double, limit: Double, resistance: Double = 0.55): Double =
    if (limit <= 0 || distance == 0.0) 0.0
    else sign(distance) * (1 - 1 / (abs(distance) * resistance / limit + 1)) * limit

internal fun lerp(a: Double, b: Double, t: Double) = a + (b - a) * t
internal fun smooth(v: Double): Double { val t = v.coerceIn(0.0, 1.0); return t * t * (3 - 2 * t) }

class Box(val x: Double, val y: Double, val width: Double, val height: Double) {
    val cx get() = x + width / 2
    val cy get() = y + height / 2
    companion object {
        fun centered(cx: Double, cy: Double, w: Double, h: Double) = Box(cx - w / 2, cy - h / 2, w, h)
    }
}

/** Anything that moves by itself: advance it, and it says whether it has further to go. Times in ms. */
interface Machine {
    fun advance(dt: Double, now: Double): Boolean
}
