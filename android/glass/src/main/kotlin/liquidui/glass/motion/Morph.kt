package liquidui.glass.motion

import kotlin.math.abs
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min

/** A menu or popover growing out of its button as one drop of glass, and melting back into it. */
class MorphMachine(quick: Boolean = false) : Machine {
    private val eject = SpringSpec(0.35, 0.75)
    // A popover is gone sooner than a menu, which melts back into its button.
    private val absorb = if (quick) SpringSpec(0.27, 1.0) else SpringSpec(0.49, 0.8)
    private val soft = SpringSpec(0.21, 1.0)
    private val open = Spring()
    private val kick = Spring()
    private val groupKick = Spring()
    private val scale = Spring(1.0)
    private val round = Spring(1.0)
    private val label = Spring()
    private val trigger = Spring(1.0)
    private val union = Spring()
    private val fade = Spring()
    private var elapsed = 0.0

    val opening get() = open.target == 1.0
    /** Its glass has taken the place of the button it grows out of. */
    val frameStarted get() = opening || !closed
    /** How solid a popover is: it appears as it grows. */
    val solid get() = fade.value.coerceIn(0.0, 1.0)
    val closed get() = !opening && open.value < 0.002 && !open.active

    fun aim(opening: Boolean) {
        elapsed = 0.0
        val end = if (opening) 1.0 else 0.0
        val main = if (opening) eject else absorb
        open.animate(end, main)
        trigger.animate(1 - end, main)
        kick.animate(1.0, SpringSpec(0.14, 1.0))
        groupKick.animate(if (opening) 0.0 else 1.0, absorb)
        round.animate(1.0, main)
        scale.animate(2.0, soft)
        union.animate(20.0, SpringSpec(0.07, 1.0))
        fade.animate(end, SpringSpec(0.27, 1.0))
        label.animate(end, if (opening) soft else SpringSpec(0.114, 1.0))
    }

    override fun advance(dt: Double, now: Double): Boolean {
        val main = if (opening) eject else absorb
        val start = elapsed
        elapsed += dt
        var moving = false
        for (s in listOf(open, label, trigger, fade)) moving = s.step(dt) || moving
        fun channel(s: Spring, delay: Double, to: Double, spec: SpringSpec) {
            if (start < delay && elapsed >= delay) {
                s.step(delay - start)
                s.animate(to, spec)
                moving = s.step(elapsed - delay) || moving
            } else moving = s.step(dt) || moving
            if (elapsed < delay) moving = true
        }
        channel(kick, 0.07, 0.0, main)
        channel(groupKick, 0.105, 0.0, absorb)
        channel(scale, if (opening) 0.084 else 0.07, 1.0, SpringSpec(0.315, 0.8))
        channel(union, if (opening) 0.21 else 0.07, 0.0, SpringSpec(0.42, 1.0))
        channel(round, 0.07, if (opening) 0.0 else 1.0, main)
        return moving
    }

    class Frame(
        val panel: Box, val corner: Double, val button: Box, val buttonAlpha: Double, val merge: Double,
        val contentAlpha: Double, val grown: Double,
    )

    /** `below`: the panel opens under its button. A popover keeps its shape and has no kick. */
    fun frame(p: Box, b: Box, radius: Double, below: Boolean, popover: Boolean): Frame {
        val dx = p.cx - b.cx
        val dy = p.cy - b.cy
        val h = max(0.0, open.value)
        val seed = b.height * 0.5 / max(1.0, max(p.width, p.height))
        val panelScale = lerp(seed, 1.0, h)
        val width = p.width * panelScale
        val height = if (popover) lerp(p.width * seed, p.height, h) else lerp(p.width, p.height, h) * panelScale
        val edge = if (below) 0.0 else 1.0
        val k = if (popover) 0.0 else (1 - 2 * edge) * max(0.5, ((p.height - 60) / 140).coerceIn(0.0, 1.0))
        val x = b.cx + dx * h - width / 2
        val y = b.cy + dy * h + 80 * k * kick.value * panelScale - height / 2
        val flight = smooth((h - 0.06) / 0.2)
        val left = lerp(1.0, max(0.0, trigger.value), flight)
        val bw = b.width * left
        val bh = b.height * left
        val r = max(0.0, min(width, height) / 2)
        var tx = dx * 0.25 * h
        var ty = dy * 0.25 * h - 40 * k * groupKick.value * left
        val vx = x + width / 2 - b.cx - tx
        val vy = y + r + (height - 2 * r) * edge - b.cy - ty
        val join = (1 - 0.86 * (r + min(bw, bh) / 2) / max(1.0, hypot(vx, vy))).coerceIn(0.0, 1.0) * (abs(open.velocity) / 3).coerceIn(0.0, 1.0)
        tx = (tx + vx * join) * flight
        ty = (ty + vy * join) * flight
        return Frame(
            Box(x, y, width, height),
            min(r, lerp(radius, p.width, round.value.coerceIn(0.0, 1.0)) * panelScale),
            Box.centered(b.cx + tx, b.cy + ty, bw, bh),
            left.coerceIn(0.0, 1.0),
            max(0.0, union.value) * flight,
            label.value.coerceIn(0.0, 1.0) * smooth((h - 0.5) / 0.45),
            h,
        )
    }
}
