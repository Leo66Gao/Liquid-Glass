package liquidui.glass.motion

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.tanh

private class Push(response: Double, damping: Double, val impulse: Double) { val spec = SpringSpec(response, damping) }

/** A thumb or a selection turning from a solid pill into a lens and back. `small` is for thumbs. */
internal class Lift(private val small: Boolean) {
    private val large = Push(0.25, 1.0, 0.0)
    private val rise = Push(0.27, 0.625, 0.032)
    private val fall = Push(0.5, 0.7, 0.016)
    private val fade = Push(0.4, 1.0, 0.0)
    private val size = Spring()
    private val glass = Spring()
    private var time = 0.0
    private var raisedAt = 0.0
    private var lowerAt: Double? = null

    val raised get() = size.target == 1.0
    val expansion get() = size.value
    val progress get() = glass.value.coerceIn(0.0, 1.0)
    val moving get() = lowerAt != null || size.active || glass.active

    private fun aim(s: Spring, to: Double, p: Push) {
        val w = 2 * PI / p.spec.response
        s.animate(to, p.spec, s.velocity + (to - s.target) * w * w * p.impulse)
    }
    private fun step(now: Double) {
        val dt = max(0.0, now - time) / 1000
        size.step(dt); glass.step(dt)
        time = max(time, now)
    }
    fun advance(now: Double) {
        lowerAt?.let {
            if (now >= it) {
                step(it)
                lowerAt = null
                aim(size, 0.0, if (small) fall else large)
                aim(glass, 0.0, fade)
            }
        }
        step(now)
    }
    fun press(now: Double) {
        advance(now)
        lowerAt = null
        raisedAt = now
        if (raised) return
        aim(size, 1.0, if (small) rise else large)
        aim(glass, 1.0, if (small) rise else large)
    }
    /** A tap keeps it up long enough to be seen; a drag lets go at once. */
    fun release(now: Double, dragged: Boolean = false) {
        if (raised) lowerAt = if (dragged) now else max(now, raisedAt + 220)
        advance(now)
    }
    fun reset() { lowerAt = null; size.snap(0.0); glass.snap(0.0) }
}

/** A moving lens is soft: it stretches as it speeds up and squeezes as it brakes. */
internal class Deform {
    private val width = Spring(1.0)
    private val height = Spring(1.0)
    private val drift = Spring()
    private var position = Double.NaN
    private var velocity = 0.0
    private var acceleration = 0.0
    private var sampled = false
    private var elapsed = 0.0
    private var last = Double.NaN

    val sx get() = width.value
    val sy get() = height.value
    val offset get() = drift.value * width.value
    val moving get() = width.active || height.active || drift.active

    fun reset() {
        position = Double.NaN; last = Double.NaN; sampled = false; velocity = 0.0; acceleration = 0.0; elapsed = 0.0
        width.snap(1.0); height.snap(1.0); drift.snap(0.0)
    }

    /** Past its limits it gives only a little more. */
    private fun soft(x: Double, low: Double, high: Double): Double {
        val edge = x.coerceIn(low, max(low, high))
        val tail = (high - low) / 10
        return if (tail > 0) edge + tail * tanh(0.55 * (x - edge) / tail) else edge
    }

    /**
     * A phone that drops frames reports the same drag in fewer, longer steps. Taken as they come they
     * read as jolts, and the lens stretched far more than the finger's speed called for. So the filter
     * always runs at its own pace, 120 times a second.
     */
    fun advance(dt: Double, x: Double, w: Double, h: Double) {
        val from = if (last.isNaN()) x else last
        last = x
        val steps = max(1, (dt * 120).roundToInt())
        for (i in 1..steps) advanceOne(dt / steps, from + (x - from) * i / steps, w, h)
    }

    private fun advanceOne(dt: Double, x: Double, w: Double, h: Double) {
        if (w <= 0 || h <= 0) return reset()
        elapsed += dt
        val drawn = x + drift.value * width.value
        if (position.isNaN() || elapsed > 0.05 + 1e-9) {
            sampled = false; position = drawn; velocity = 0.0; acceleration = 0.0; elapsed = 0.0
        } else if (elapsed >= 0.4 / 120) {
            val next = position + 0.3 * (drawn - position)
            val weight = if (sampled) 0.3 else 1.0
            val speed = velocity + weight * ((next - position) / elapsed - velocity)
            acceleration += weight * ((abs(speed) - abs(velocity)) / elapsed - acceleration)
            velocity = speed; position = next; sampled = true; elapsed = 0.0
        }
        width.step(dt); height.step(dt); drift.step(dt)
        val t = ((min(w, h) - 37) / 33).coerceIn(0.0, 1.0)
        val movement = 10 + 90 * t
        val low = 0.9 - 0.15 * t
        val high = 1.1 + 0.05 * t
        val a = if (abs(acceleration) < 0.001) 0.0 else acceleration / (2000 + 500 * t)
        val maxX = min(high, 1 + movement / w)
        val minY = max(low, 1 - movement / h)
        val sx = soft(1 + a * (maxX - 1), max(low, 1 - movement / w), maxX)
        val sy = soft(1 + a * (minY - 1), minY, min(high, 1 + movement / h))
        val dx = (1 - sx) * w / 2 * (if (velocity < -0.001) -1 else 1)
        val spring = SpringSpec(0.444 + 0.056 * t, 0.56 + 0.34 * t)
        if (width.target != sx || width.active) width.animate(sx, spring)
        if (height.target != sy || height.active) height.animate(sy, spring)
        if (drift.target != dx || drift.active) drift.animate(dx, spring)
    }
}
