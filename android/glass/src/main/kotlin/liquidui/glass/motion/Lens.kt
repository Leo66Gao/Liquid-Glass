package liquidui.glass.motion

import kotlin.math.abs
import kotlin.math.exp
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sign
import kotlin.math.tanh

/**
 * The bubble of a tab bar or a segmented control. It travels to what is tapped and follows a finger,
 * and wherever it is let go it lands on the choice it was heading for. Sizes in dp, times in ms.
 */
class LensMachine(selected: Int, private val quiet: Boolean) : Machine {
    private class Contact(
        val index: Int, val origin: Double, var highlighted: Int, var target: Double, val held: Boolean,
        val trail: ArrayDeque<Pair<Double, Double>>,
    ) {
        var dragged = false
        var painted = false
        var left = false
        var lag = 0.0
    }

    var selected = selected; private set
    private var bar = Box(0.0, 0.0, 0.0, 0.0)
    private var slots = emptyList<Box>()
    private var enabled = emptyList<Boolean>()
    private val lift = Lift(false)
    private val flex = Deform()
    private val platter = PressMachine()
    private val settle = SpringSpec(0.4, 0.85)
    private val sizing = SpringSpec(0.25, 1.0)
    private val x = Spring(Double.NaN)
    private val width = Spring()
    private val outset = if (quiet) 24.0 else 16.0
    private var contact: Contact? = null
    private var waiting = false
    private var releaseNext = false

    val touching get() = contact != null
    val highlighted get() = contact?.highlighted ?: selected
    val raised get() = lift.raised
    val progress get() = lift.progress
    val expansion get() = lift.expansion
    val magnify get() = 1 + (if (quiet) 0.19 else 0.16) * lift.expansion
    val press: PressMachine get() = platter
    var lens = Box(0.0, 0.0, 0.0, 0.0); private set
    var body = Box(0.0, 0.0, 0.0, 0.0); private set

    private fun centre(i: Int) = slots.getOrNull(i.coerceIn(0, max(0, slots.size - 1)))?.cx ?: bar.cx

    /** Where the lens is drawn: thrown at the end of a tab bar it goes hardly further than a drag can take it. */
    private fun kept(at: Double): Double {
        if (quiet || slots.isEmpty()) return at
        val half = width.target / 2
        val edge = at.coerceIn(bar.x + half, max(bar.x + half, bar.x + bar.width - half))
        return edge + 2 * tanh((at - edge) / 2)
    }
    private fun usable(i: Int) = i in slots.indices && enabled.getOrElse(i) { true }

    fun layout(bar: Box, slots: List<Box>, enabled: List<Boolean> = emptyList()) {
        this.bar = bar; this.slots = slots; this.enabled = enabled
        platter.size(bar.width, bar.height)
        if (contact == null) travel(selected, !x.value.isNaN() && (x.active || width.active))
        place()
    }

    private fun travel(index: Int, animate: Boolean) {
        val to = centre(index)
        val w = slots.getOrNull(index)?.width ?: width.value
        if (!animate || x.value.isNaN()) { x.snap(to); width.snap(w) }
        else {
            if (x.target != to || x.active) x.animate(to, settle)
            if (width.target != w) width.animate(w, sizing)
        }
    }

    private fun hit(px: Double): Int {
        var index = 0
        var best = Double.MAX_VALUE
        slots.forEachIndexed { i, s ->
            val d = max(s.x - px, px - s.x - s.width)
            if (d < best || (d == best && s.x > slots[index].x)) { best = d; index = i }
        }
        return index
    }

    private fun beside(index: Int, way: Double): Int? = slots.indices
        .filter { usable(it) && (centre(it) - centre(index)) * way > 0 }
        .minByOrNull { (centre(it) - centre(index)) * way }

    fun press(index: Int, px: Double, py: Double, now: Double) {
        if (!usable(index)) return
        waiting = false; releaseNext = false
        contact = Contact(index, px, index, x.value, index == selected, ArrayDeque(listOf(px to now)))
        if (!quiet) platter.press(px - bar.x, py - bar.y)
        travel(index, true)
        lift.press(now)
    }

    /** Returns whether the finger has come to another choice. */
    fun move(px: Double, py: Double, now: Double): Boolean {
        val c = contact ?: return false
        c.trail.addLast(px to now)
        if (c.trail.size > 24) c.trail.removeFirst()
        val delta = px - c.origin
        val next = hit(px)
        val changed = next != c.highlighted
        c.highlighted = next
        if (next != c.index) c.left = true
        if (!quiet) platter.move(px - bar.x, py - bar.y)
        if (!c.dragged && (delta == 0.0 || (next == c.index && abs(delta) <= 6 && x.active))) return changed
        val first = slots.minOf { it.cx }
        val last = slots.maxOf { it.cx }
        val half = width.target / 2
        val target = if (quiet) {
            val edge = px.coerceIn(first, last)
            edge + if (first == last) 0.0 else rubberBand(px - edge, 12.0)
        } else px.coerceIn(bar.x + half, max(bar.x + half, bar.x + bar.width - half))
        if (!c.dragged) c.lag = x.value - target
        else if (abs(target - c.target) > half) c.lag += c.target - target
        c.dragged = true
        c.target = target
        x.active = true
        val wide = slots[next].width
        if (width.target != wide) width.animate(wide, sizing)
        return changed
    }

    /** Where a drag lands: on in the direction it was going, whatever is a little short of it. */
    private fun landing(c: Contact, now: Double): Int {
        val px = c.trail.last().first
        val moved = px - c.origin
        var index = c.highlighted
        if (c.held && !c.left) {
            if (abs(moved) >= 10) index = beside(index, sign(moved)) ?: index
        } else if (abs(moved) >= 10) {
            val since = c.trail.firstOrNull { now - it.second in 0.0..80.0 }
            val speed = if (since != null) (px - since.first) / max(0.016, (now - since.second) / 1000) else 0.0
            val reach = slots[index].width * 0.2
            index = hit(px + (speed * 0.06).coerceIn(-reach, reach))
        }
        return if (usable(index)) index else beside(index, if (moved > 0) -1.0 else 1.0) ?: selected
    }

    /** Returns the choice it lands on. */
    fun release(commit: Boolean, now: Double): Int {
        val c = contact ?: return selected
        val to = if (c.dragged) landing(c, now) else c.highlighted
        contact = null
        if (!quiet) platter.release()
        if (commit && usable(to)) {
            if (quiet && selected != to && !lift.raised) lift.press(now)
            selected = to
        }
        travel(selected, true)
        waiting = !quiet && !c.dragged && lift.raised && abs(x.value - x.target) >= 8
        releaseNext = c.dragged && !c.painted && lift.raised
        if (!waiting && !releaseNext) lift.release(now, c.dragged)
        return selected
    }

    fun select(index: Int, animate: Boolean = true) {
        if (contact != null || index == selected && x.target == centre(index)) return
        selected = index
        travel(index, animate)
    }

    override fun advance(dt: Double, now: Double): Boolean {
        val c = contact
        if (c != null && c.dragged) {
            if (dt > 0) {
                c.lag *= exp(-dt / 0.03)
                if (abs(c.lag) < 0.25) c.lag = 0.0
                val next = c.target + c.lag
                val speed = ((next - x.value) / dt).coerceIn(-1800.0, 1800.0)
                x.velocity += (speed - x.velocity) * min(1.0, dt / 0.03)
                x.value = next; x.target = next
                x.active = c.lag != 0.0 || abs(x.velocity) > 1
            }
        } else x.step(dt)
        width.step(dt)
        if (waiting && abs(x.value - x.target) < 8) { waiting = false; lift.release(now) }
        lift.advance(now)
        if (releaseNext && lift.progress > 0) { releaseNext = false; lift.release(now, true) }
        c?.painted = true
        val pressing = !quiet && platter.advance(dt, now)
        val slot = slots.getOrNull(hit(x.value))
        if (slot != null && (lift.raised || lift.moving)) {
            val model = if (lift.raised) 1 else 0
            flex.advance(dt, kept(x.value), width.target + outset * model, slot.height + 16 * model)
        } else flex.reset()
        place()
        return pressing || x.active || width.active || lift.moving || flex.moving || waiting || releaseNext
    }

    private fun place() {
        val pressed = if (quiet) null else platter.body
        body = if (pressed == null) bar else Box(bar.x + pressed.x, bar.y + pressed.y, pressed.width, pressed.height)
        val sx = if (bar.width > 0) body.width / bar.width else 1.0
        val sy = if (bar.height > 0) body.height / bar.height else 1.0
        val slot = slots.getOrNull(selected) ?: return
        lens = Box.centered(
            body.x + (kept(x.value + if (contact?.dragged == true) 0.0 else flex.offset) - bar.x) * sx,
            body.y + (slot.cy - bar.y) * sy,
            (width.value + outset * lift.expansion) * flex.sx * sx,
            (slot.height + 16 * lift.expansion) * flex.sy * sy,
        )
    }
}
