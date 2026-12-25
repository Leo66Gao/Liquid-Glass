package liquidui.glass

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.*
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.sp
import kotlin.math.abs
import kotlin.math.exp
import kotlin.math.roundToInt
import liquidui.glass.motion.Box as Shape
import liquidui.glass.motion.LensMachine
import liquidui.glass.motion.Machine
import liquidui.glass.motion.Spring
import liquidui.glass.motion.SpringSpec
import liquidui.glass.motion.SwitchMachine
import liquidui.glass.motion.ThumbMachine
import liquidui.glass.motion.rubberBand

/** A solid white knob, and a slider's soft shadow. */
private fun DrawScope.knob(b: Shape, alpha: Float, shadow: Boolean) {
    if (alpha <= 0.004f) return
    val d = density
    val x = (b.x * d).toFloat()
    val y = (b.y * d).toFloat()
    val w = (b.width * d).toFloat()
    val h = (b.height * d).toFloat()
    if (shadow) for (i in 1..4) drawRoundRect(Color.Black.copy(alpha = 0.012f * alpha), Offset(x - i * d * 0.8f, y + d - i * d * 0.8f), Size(w + i * d * 1.6f, h + i * d * 1.6f), CornerRadius(h / 2 + i * d * 0.8f))
    drawPath(continuousCapsule(x, y, w, h), Color.White.copy(alpha = alpha))
}

/** On or off. Its knob lifts into a clear lens while it is held, and it follows a drag. */
@Composable
fun GlassSwitch(checked: Boolean, onCheckedChange: (Boolean) -> Unit, label: String, modifier: Modifier = Modifier, enabled: Boolean = true, color: Color? = null) {
    val style = LocalGlassStyle.current
    val level = LocalGlassLevel.current
    val on = color ?: GlassColors.green(style.dark)
    val off = if (style.dark) Color(0x4DEBEBF5) else Color(0x4D3C3C43)
    val machine = remember { SwitchMachine(checked).apply { layout(63.0, 22.0, 37.0, 24.0) } }
    val runner = rememberRunner(machine)
    val painter = rememberGlassPainter()
    val spot = remember { Spot() }
    val change by rememberUpdatedState(onCheckedChange)
    val now by rememberUpdatedState(checked)
    val feel = tick()
    val recheck = recheck { machine.set(now); runner.wake() }
    LaunchedEffect(checked) { machine.set(checked); runner.wake() }
    Box(
        modifier.size(63.dp, 28.dp).alpha(if (enabled) 1f else 0.5f).track(level, spot)
            .semantics { contentDescription = label; role = Role.Switch; toggleableState = if (checked) ToggleableState.On else ToggleableState.Off; if (!enabled) disabled(); onClick { if (enabled) change(!now); enabled } }
            .pointerInput(enabled) {
                if (!enabled) return@pointerInput
                follow(true, sideways = true,
                    onDown = { machine.press(it.x / density.toDouble(), nowMs()); runner.wake(); true },
                    onMove = { if (machine.drag(it.x / density.toDouble())) feel(); runner.wake() },
                    onEnd = { lifted ->
                        val next = machine.release(lifted, nowMs())
                        runner.wake()
                        if (next != now) { change(next); feel() }
                        machine.set(next)
                        recheck()
                    })
            }
            .drawBehind {
                runner.frame
                val track: DrawScope.() -> Unit = {
                    drawPath(continuousCapsule(0f, 0f, 63.dp.toPx(), 28.dp.toPx()), lerp(off, on, machine.color.toFloat()))
                }
                track()
                val inner = machine.lens
                val lens = Shape(inner.x + 2, inner.y + 2, inner.width, inner.height)
                val lift = machine.thumb.progress.toFloat()
                knob(lens, 1 - lift, false)
                if (level != null && spot.at != Offset.Unspecified) with(painter) { drawThumb(level, spot.at, lens, lift, 1, style.dark, track) }
                if (!glassSupported) knob(lens, lift * 0.6f, false)
            },
    )
}

/** A slider's motion: the knob follows the finger and its track stretches past the ends. */
private class SliderMotion(at: Double) : Machine {
    val thumb = ThumbMachine(true)
    val x = Spring(at)
    val pull = Spring()
    var width = 0.0
    var held = false
    override fun advance(dt: Double, now: Double): Boolean {
        x.step(dt); pull.step(dt)
        return thumb.advance(dt, now, x.value * width, 37.0, 24.0) || x.active || pull.active
    }
}

/** A value along a line. Drag anywhere on it: the knob doesn't have to be hit. */
@Composable
fun GlassSlider(
    value: Float, onValueChange: (Float) -> Unit, label: String, modifier: Modifier = Modifier,
    range: ClosedFloatingPointRange<Float> = 0f..1f, steps: Int = 0, enabled: Boolean = true, color: Color? = null, onDone: () -> Unit = {},
) {
    val style = LocalGlassStyle.current
    val level = LocalGlassLevel.current
    val span = range.endInclusive - range.start
    // A range without a length, such as a song that is still loading, stands at its start.
    val share = if (span > 0) ((value - range.start) / span).coerceIn(0f, 1f).toDouble() else 0.0
    val m = remember { SliderMotion(share) }
    val runner = rememberRunner(m)
    val painter = rememberGlassPainter()
    val spot = remember { Spot() }
    val change by rememberUpdatedState(onValueChange)
    val done by rememberUpdatedState(onDone)
    val feel = tick()
    val current by rememberUpdatedState(value)
    val fill = color ?: style.accent
    val rail = if (style.dark) Color.White.copy(alpha = 0.1f) else Color.Black.copy(alpha = 0.1f)
    val where by rememberUpdatedState(share)
    fun follow() { if (!m.held && abs(m.x.target - where) > 1e-6) { m.x.animate(where, SpringSpec(0.4, 0.8)); runner.wake() } }
    val recheck = recheck { follow() }
    LaunchedEffect(share) { follow() }
    fun snap(p: Double) = if (steps > 0) (p * (steps + 1)).roundToInt() / (steps + 1.0) else p
    Box(
        modifier.fillMaxWidth().height(44.dp).alpha(if (enabled) 1f else 0.5f).track(level, spot)
            .semantics {
                contentDescription = label
                progressBarRangeInfo = ProgressBarRangeInfo(value, range, steps)
                if (!enabled) disabled()
                setProgress { if (enabled && span > 0) change((range.start + snap(((it.coerceIn(range) - range.start) / span).toDouble()) * span).toFloat()); enabled }
            }
            .pointerInput(enabled, steps, range) {
                if (!enabled || span <= 0) return@pointerInput
                var startX = 0.0
                var startAt = 0.0
                var moved = false
                follow(true, sideways = true,
                    onDown = {
                        startX = it.x / density.toDouble(); startAt = m.x.value; moved = false
                        m.held = true; m.thumb.press(nowMs()); runner.wake(); true
                    },
                    onMove = {
                        val at = it.x / density.toDouble()
                        if (abs(at - startX) > 2) moved = true
                        if (moved && m.width > 0) {
                            val raw = startAt + (at - startX) / m.width
                            val edge = raw.coerceIn(0.0, 1.0)
                            // Between a few steps the knob jumps, between many it glides.
                            m.x.snap(if (steps in 1..48) snap(edge) else edge)
                            m.pull.snap(rubberBand((raw - edge) * m.width, 12.0))
                            val next = (range.start + snap(edge) * span).toFloat()
                            if (next != current) { if (steps > 0 || edge == 0.0 || edge == 1.0) feel(); change(next) }
                            runner.wake()
                        }
                    },
                    onEnd = { lifted ->
                        m.held = false
                        if (lifted && !moved && m.width > 0) {
                            // A tap on the line sends the knob there.
                            val at = snap(((startX - 18.5) / m.width).coerceIn(0.0, 1.0))
                            if (abs(startX - 18.5 - startAt * m.width) > 19) { m.x.animate(at, SpringSpec(0.4, 0.8)); change((range.start + at * span).toFloat()) }
                        } else m.x.animate(snap(m.x.value), SpringSpec(0.4, 1.0))
                        m.pull.animate(0.0, SpringSpec(0.4, 0.8))
                        m.thumb.release(nowMs()); runner.wake(); done(); recheck()
                    })
            }
            .drawBehind {
                runner.frame
                val w = size.width / density
                m.width = w - 37.0
                // As far as Apple's line was filmed to give: 0.7 pt at the pulled end, 0.4 at the other.
                val pull = m.pull.value * 0.06
                // Past an end the whole line leans that way and thins a little.
                val left = if (pull < 0) pull else pull / 2
                val right = w + if (pull > 0) pull else pull / 2
                val thick = 6 * (1 - 0.095 * abs(pull))
                val x = m.x.value * m.width + pull
                val line: DrawScope.() -> Unit = {
                    val y = size.height / 2
                    fun part(to: Double, c: Color) = drawRoundRect(c, Offset(left.dp.toPx(), (22 - thick / 2).dp.toPx()), Size((to - left).dp.toPx(), thick.dp.toPx()), CornerRadius(thick.dp.toPx() / 2))
                    part(right, rail)
                    // The color ends under the knob's middle, and hurries to the end of the line as the knob
                    // nears it, so nothing is left over at either end.
                    val at = m.x.value
                    val half = 18.5 * minOf(1.0, at / 0.02, (1 - at) / 0.02).coerceAtLeast(0.0)
                    if (at > 0) part(left + half + at * (right - left - 2 * half), style.live(fill))
                    if (steps in 1..20) for (i in 0..steps + 1) drawCircle(style.label.copy(alpha = 0.35f), 1.dp.toPx(), Offset((18.5 + m.width * i / (steps + 1)).dp.toPx(), 33.dp.toPx()))
                }
                line()
                val lens = m.thumb.lens(x, 10.0, 37.0, 24.0)
                val lift = m.thumb.progress.toFloat()
                knob(lens, 1 - lift, true)
                if (level != null && spot.at != Offset.Unspecified) with(painter) { drawThumb(level, spot.at, lens, lift, 0, style.dark, line) }
                if (!glassSupported) knob(lens, lift * 0.6f, true)
            },
    )
}

/** One choice of a few, on a plain track. Its pill turns to clear glass while it is touched. */
@Composable
fun GlassSegmented(options: List<String>, selected: Int, onSelect: (Int) -> Unit, modifier: Modifier = Modifier, label: String = "", enabled: Boolean = true) {
    val style = LocalGlassStyle.current
    val level = LocalGlassLevel.current
    val rtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val m = remember { LensMachine(selected, true) }
    val trackColor = Color(118, 118, 128, if (style.dark) 61 else 31)
    var solid by remember { mutableDoubleStateOf(1.0) }
    val motion = remember { object : Machine {
        override fun advance(dt: Double, now: Double): Boolean {
            val moving = m.advance(dt, now)
            val rest = if (m.raised) 0.0 else 1.0
            solid += (rest - solid) * (1 - exp(-dt / if (rest == 1.0) 0.09 else 0.05))
            if (abs(rest - solid) < 0.004) solid = rest
            return moving || solid != rest
        }
    } }
    val runner = rememberRunner(motion)
    val painter = rememberGlassPainter()
    val spot = remember { Spot() }
    val context = androidx.compose.ui.platform.LocalGraphicsContext.current
    val inside = remember { context.createGraphicsLayer() }
    DisposableEffect(Unit) { onDispose { context.releaseGraphicsLayer(inside) } }
    val pick by rememberUpdatedState(onSelect)
    val feel = tick()
    val chosen by rememberUpdatedState(selected)
    val recheck = recheck { m.select(chosen); runner.wake() }
    LaunchedEffect(selected) { m.select(selected); runner.wake() }
    Row(
        modifier.fillMaxWidth().height(36.dp).alpha(if (enabled) 1f else 0.5f).track(level, spot).semantics { if (label.isNotEmpty()) contentDescription = label; selectableGroup() }
            .pointerInput(options.size, enabled, rtl) {
                if (!enabled) return@pointerInput
                fun slot(x: Float) = (x / size.width * options.size).toInt().coerceIn(0, options.size - 1).let { if (rtl) options.size - 1 - it else it }
                follow(true, sideways = true,
                    onDown = { m.press(slot(it.x), it.x / density.toDouble(), it.y / density.toDouble(), nowMs()); runner.wake(); true },
                    onMove = { if (m.move(it.x / density.toDouble(), it.y / density.toDouble(), nowMs())) feel(); runner.wake() },
                    onEnd = { lifted -> val before = m.selected; val to = m.release(lifted, nowMs()); runner.wake(); if (to != before) { feel(); pick(to); recheck() } })
            }
            .drawWithContent {
                runner.frame
                val w = size.width / density.toDouble()
                val step = (w - 4 - 5 * (options.size - 1)) / options.size
                m.layout(Shape(0.0, 0.0, w, 36.0), List(options.size) { Shape(2 + (step + 5) * if (rtl) options.size - 1 - it else it, 2.0, step, 32.0) })
                val scope = this
                val track: DrawScope.() -> Unit = { drawRoundRect(trackColor, cornerRadius = CornerRadius(size.height / 2)) }
                track()
                val lens = m.lens
                val pill = if (style.dark) Color(0x4DEBEBF5) else Color.White
                val r = lens
                val d = density
                if (solid > 0) drawPath(continuousCapsule((r.x * d).toFloat(), (r.y * d).toFloat(), (r.width * d).toFloat(), (r.height * d).toFloat()), pill.copy(alpha = pill.alpha * solid.toFloat()))
                inside.record { scope.drawContent() }
                drawLayer(inside)
                if (level != null && spot.at != Offset.Unspecified) with(painter) {
                    drawThumb(level, spot.at, lens, m.progress.toFloat(), 2, style.dark) {
                        drawRoundRect(trackColor, size = scope.size, cornerRadius = CornerRadius(scope.size.height / 2))
                        drawLayer(inside)
                    }
                }
            }.padding(horizontal = 2.dp), Arrangement.spacedBy(5.dp),
    ) {
        options.forEachIndexed { i, text ->
            Box(Modifier.weight(1f).fillMaxHeight().semantics { this.selected = i == selected; role = Role.Tab; if (!enabled) disabled(); onClick { if (enabled) pick(i); enabled } }, Alignment.Center) {
                GlassText(text, size = 13.sp, weight = if (i == selected) FontWeight.SemiBold else FontWeight.Medium, maxLines = 1)
            }
        }
    }
}

/** The dots under pages. */
@Composable
fun GlassPageControl(count: Int, page: Int, onPageChange: (Int) -> Unit, modifier: Modifier = Modifier, label: String = "Page") {
    val style = LocalGlassStyle.current
    val go by rememberUpdatedState(onPageChange)
    val at by rememberUpdatedState(page)
    val feel = tick()
    Row(
        modifier.height(26.dp).blurredPlate(if (style.dark) Color(49, 49, 49, 161) else Color(240, 240, 240, 150)).padding(horizontal = 15.dp)
            .semantics { contentDescription = label; stateDescription = "${page + 1} of $count" }
            .pointerInput(count) {
                var start = 0f
                var from = 0
                var moved = false
                follow(true, sideways = true,
                    onDown = { start = it.x; from = at; moved = false; true },
                    onMove = {
                        val by = ((it.x - start) / (17.5f * density)).toInt()
                        if (by != 0) moved = true
                        val to = (from + by).coerceIn(0, count - 1)
                        if (to != at) { go(to); feel() }
                    },
                    onEnd = { if (it && !moved) { val to = (at + if (start > size.width / 2) 1 else -1).coerceIn(0, count - 1); if (to != at) { go(to); feel() } } })
            },
        Arrangement.spacedBy(9.5.dp), Alignment.CenterVertically,
    ) { repeat(count) { i -> Box(Modifier.size(8.dp).drawBehind { drawCircle(if (i == page) Color.White else style.label.copy(alpha = 0.25f)) }) } }
}

/** A flat plate with the page blurred under it, for controls that aren't glass on an iPhone either. */
@Composable
private fun Modifier.blurredPlate(color: Color): Modifier {
    val level = LocalGlassLevel.current
    val spot = remember { Spot() }
    DisposableEffect(level) { onDispose { level?.forget(spot) } }
    return track(level, spot).drawBehind {
        val r = CornerRadius(size.height / 2)
        if (level != null && blurSupported && spot.at != Offset.Unspecified && level.size.width > 0) {
            level.look(spot, androidx.compose.ui.geometry.Rect(spot.at, size).inflate(60 * density))
            val shape = androidx.compose.ui.graphics.Path().apply { addRoundRect(androidx.compose.ui.geometry.RoundRect(androidx.compose.ui.geometry.Rect(Offset.Zero, size), r)) }
            clipPath(shape) { translate(-spot.at.x, -spot.at.y) { scale(density, Offset.Zero) { drawLayer(level.frost(this, 20f)) } } }
        }
        drawRoundRect(color, cornerRadius = r)
    }
}
