package liquidui.glass.motion

import kotlin.math.abs

/** The knob of a switch or a slider, which lifts into a lens while it is held. */
class ThumbMachine(private val slider: Boolean) {
    private val lift = Lift(true)
    private val flex = Deform()
    var pressed = false; private set
    val progress get() = lift.progress

    fun press(now: Double) { if (!pressed) { pressed = true; lift.press(now) } }
    fun release(now: Double) { if (pressed) { pressed = false; lift.release(now) } }

    fun advance(dt: Double, now: Double, position: Double, w: Double, h: Double): Boolean {
        lift.advance(now)
        if (!lift.raised && !lift.moving) flex.reset()
        else flex.advance(dt, position, w * if (!lift.raised) 1.0 else if (slider) 1.55 else 58.0 / 37, h * if (!lift.raised) 1.0 else if (slider) 1.55 else 115.0 / 72)
        return lift.moving || flex.moving
    }

    /** The lens for a knob of this size resting at `x`, `y`. */
    fun lens(x: Double, y: Double, w: Double, h: Double): Box {
        val along = (if (slider) 0.275 else 10.5 / 37) * w * lift.expansion
        val across = (if (slider) 0.275 else 43.0 / 144) * h * lift.expansion
        return Box.centered(x + w / 2 + flex.offset, y + h / 2, (w + 2 * along) * flex.sx, (h + 2 * across) * flex.sy)
    }
}

/** A switch. It turns on a tap, or as soon as a drag crosses the middle. */
class SwitchMachine(private var checked: Boolean) : Machine {
    private class Drag(val x: Double, val start: Boolean) { var last = x; var moved = false; var landing = start }
    private val travelSpec = SpringSpec(0.3, 1.0)
    private val position = Spring(if (checked) 1.0 else 0.0)
    private val well = Spring(position.value)
    private var drag: Drag? = null
    private var travel = 0.0
    private var knobW = 0.0
    private var knobH = 0.0
    private var width = 0.0
    val thumb = ThumbMachine(false)
    /** 0 off, 1 on: where the knob is and how far its track has colored. */
    val at get() = position.value
    val color get() = well.value.coerceIn(0.0, 1.0)
    val lens get() = thumb.lens(position.value * travel, 0.0, knobW, knobH)

    fun layout(trackWidth: Double, travel: Double, knobW: Double, knobH: Double) {
        width = trackWidth; this.travel = travel; this.knobW = knobW; this.knobH = knobH
    }
    private fun fill(on: Boolean) {
        val to = if (on) 1.0 else 0.0
        if (well.target != to) well.animate(to, SpringSpec(if (on) 0.68 else 0.4, 1.0), 0.0)
    }
    private fun go(to: Double) { if (position.target != to) position.animate(to, travelSpec) }

    fun set(on: Boolean, animate: Boolean = true) {
        checked = on
        if (drag != null) return
        if (animate) { go(if (on) 1.0 else 0.0); fill(on) }
        else { position.snap(if (on) 1.0 else 0.0); well.snap(position.value) }
    }
    fun press(x: Double, now: Double) { if (drag == null) { drag = Drag(x, checked); thumb.press(now) } }

    /** Returns whether it has just crossed over. */
    fun drag(x: Double): Boolean {
        val d = drag ?: return false
        d.last = x
        val toward = if (d.start) -1 else 1
        val empty = (d.x - width / 2) * toward >= 0
        val waiting = empty && !d.moved && (x - d.x) * toward < width - knobW
        val side = if (waiting) d.start else x >= width / 2
        val crossed = side != d.landing
        if (crossed) { d.moved = true; d.landing = side; fill(side) }
        val raw = (if (d.start) travel else 0.0) + x - d.x
        val edge = raw.coerceIn(0.0, travel)
        go((edge + rubberBand(raw - edge, 12.0)) / travel)
        return crossed
    }
    fun release(commit: Boolean, now: Double): Boolean {
        val d = drag ?: return checked
        val pulled = d.last - d.x
        val chosen = if (d.moved) d.landing else if (abs(pulled) > 6) pulled > 0 else !checked
        val result = if (commit) chosen else checked
        drag = null
        thumb.release(now)
        go(if (result) 1.0 else 0.0)
        fill(result)
        return result
    }
    override fun advance(dt: Double, now: Double): Boolean {
        position.step(dt); well.step(dt)
        val moving = thumb.advance(dt, now, position.value * travel, knobW, knobH)
        return moving || position.active || well.active
    }
}
