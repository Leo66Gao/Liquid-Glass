package liquidui.glass

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.max
import liquidui.glass.motion.Box as Shape
import liquidui.glass.motion.Machine
import liquidui.glass.motion.PressMachine
import liquidui.glass.motion.Spring
import liquidui.glass.motion.SpringSpec

private val ALERT = SpringSpec(2 * PI * 0.404 / 9.233413476, 1.0)
private val SHEET = SpringSpec(0.34, 1.0)

/** Takes every touch and dims the page, as its glass expects. */
private fun Modifier.scrim(dark: Boolean, amount: () -> Float, onTap: () -> Unit) = pointerInput(Unit) { follow(true, { onTap(); true }, {}, {}) }
    .drawBehind { drawRect(Color.Black.copy(alpha = (if (dark) 0.48f else 0.2f) * amount().coerceIn(0f, 1f))) }

enum class GlassActionStyle { Normal, Cancel, Destructive }
class GlassAction(val text: String, val style: GlassActionStyle = GlassActionStyle.Normal, val onClick: () -> Unit = {})

@Composable
private fun ActionButton(action: GlassAction, modifier: Modifier, take: () -> Boolean, close: () -> Unit) {
    val style = LocalGlassStyle.current
    val press = remember { PressMachine(8.0, 1.03) }
    val runner = rememberRunner(press)
    val color = if (action.style == GlassActionStyle.Destructive) (if (style.dark) Color(0xFFFF898D) else Color(0xFFD91D1F)) else style.label
    Box(
        modifier.height(48.dp).pressable(press, runner, true) { if (take()) { action.onClick(); close() } }.riding(press, runner)
            .drawBehind { runner.frame; drawRoundRect((if (style.dark) Color.White else Color.Black).copy(alpha = 0.14f + 0.08f * press.light.toFloat()), cornerRadius = CornerRadius(size.height / 2)) },
        Alignment.Center,
    ) { GlassText(action.text, color = color, weight = FontWeight.Medium, maxLines = 1) }
}

/** A question or a warning in the middle of the screen. */
@Composable
fun GlassAlert(visible: Boolean, onDismiss: () -> Unit, title: String, message: String? = null, actions: List<GlassAction> = listOf(GlassAction("OK"))) {
    class Motion : Machine {
        val scale = Spring(1.2); val alpha = Spring()
        override fun advance(dt: Double, now: Double): Boolean { scale.step(dt); return alpha.step(dt) || scale.active }
    }
    val m = remember { Motion() }
    val runner = rememberRunner(m, over = true)
    var showing by remember { mutableStateOf(false) }
    // One answer: a second tap while it fades away does nothing.
    val answered = remember { booleanArrayOf(false) }
    val asked by rememberUpdatedState(visible)
    val again = recheck { answered[0] = false }
    val take = { (asked && !answered[0]).also { if (it) { answered[0] = true; again() } } }
    LaunchedEffect(visible) {
        if (visible) { answered[0] = false; if (!showing) m.scale.snap(1.2); showing = true }
        m.scale.animate(1.0, ALERT); m.alpha.animate(if (visible) 1.0 else 0.0, ALERT); runner.wake()
    }
    LaunchedEffect(Unit) { snapshotFlow { runner.frame }.collect { if (!m.alpha.active && m.alpha.target == 0.0) showing = false } }
    GlassOverlay(showing, fades = visible) {
        val style = LocalGlassStyle.current
        val level = LocalGlassLevel.current
        val painter = rememberGlassPainter()
        val spot = remember { Spot() }
        BackHandler(visible) { onDismiss() }
        Box(Modifier.fillMaxSize().scrim(style.dark, { runner.frame; m.alpha.value.toFloat() }) {}, Alignment.Center) {
            Column(
                Modifier.safeDrawingPadding().padding(16.dp).widthIn(max = 320.dp).fillMaxWidth()
                    .semantics { paneTitle = title; dismiss { onDismiss(); true } }
                    .track(level, spot)
                    .pointerInput(Unit) { follow(true, { true }, {}, {}) }
                    .drawBehind {
                        runner.frame
                        if (level == null || spot.at == Offset.Unspecified) return@drawBehind
                        val w = size.width / density.toDouble()
                        val h = size.height / density.toDouble()
                        val s = m.scale.value
                        val look = resolveLook(GlassMaterial.Regular, GlassKind.Alert, style.dark, w.toFloat(), h.toFloat(), style.tintAmount)
                        with(painter) { drawSurface(level, spot.at, Surface(listOf(Piece(Shape.centered(w / 2, h / 2, w * s, h * s), (34 * s).toFloat(), alpha = m.alpha.value.toFloat().coerceIn(0f, 1f))), look, style.dark)) }
                    }
                    .graphicsLayer { runner.frame; scaleX = m.scale.value.toFloat(); scaleY = scaleX; alpha = m.alpha.value.toFloat().coerceIn(0f, 1f) }
                    .padding(16.dp, 23.dp, 16.dp, 16.dp),
            ) {
                // Long words scroll, so that the buttons stay in reach.
                Column(Modifier.weight(1f, false).verticalScroll(rememberScrollState())) {
                    GlassText(title, Modifier.padding(horizontal = 14.dp).semantics { heading() }, weight = FontWeight.SemiBold)
                    if (message != null) GlassText(message, Modifier.padding(horizontal = 14.dp).padding(top = 4.dp).alpha(if (style.dark) 0.42f else 0.49f), 15.sp)
                }
                Spacer(Modifier.height(19.dp))
                val ordered = actions.sortedBy { if (it.style == GlassActionStyle.Cancel) 0 else 1 }
                if (actions.size == 2 && actions.all { it.text.length < 16 }) Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { ordered.forEach { ActionButton(it, Modifier.weight(1f), take, onDismiss) } }
                else Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { ordered.reversed().forEach { ActionButton(it, Modifier.fillMaxWidth(), take, onDismiss) } }
            }
        }
    }
}

/** A few choices about one thing, in a panel that grows out of the button that asked. */
@Composable
fun GlassActionSheet(state: GlassPopupState, title: String? = null, message: String? = null, actions: List<GlassAction>) =
    GrowingPanel(state, 240.dp, 34.dp, Growth.Popover) {
        Column(Modifier.padding(16.dp), Arrangement.spacedBy(8.dp)) {
            if (title != null) GlassText(title, Modifier.padding(horizontal = 14.dp), weight = FontWeight.SemiBold)
            if (message != null) GlassText(message, Modifier.padding(start = 14.dp, end = 14.dp, bottom = 6.7.dp).alpha(0.5f), 15.sp)
            actions.filter { it.style != GlassActionStyle.Cancel }.forEach { ActionButton(it, Modifier.fillMaxWidth(), { state.open }) { state.hide() } }
        }
    }

/**
 * A panel from the bottom that is dragged between heights. `stops` are shares of the screen. At its
 * tallest it turns into a solid page.
 */
@Composable
fun GlassSheet(visible: Boolean, onDismiss: () -> Unit, label: String, stops: List<Float> = listOf(0.5f, 1f), content: @Composable ColumnScope.() -> Unit) {
    class Motion : Machine {
        val height = Spring(stops.first().toDouble()); val shown = Spring()
        override fun advance(dt: Double, now: Double): Boolean { height.step(dt); return shown.step(dt) || height.active }
    }
    val m = remember { Motion() }
    val runner = rememberRunner(m, over = true)
    var showing by remember { mutableStateOf(false) }
    val close by rememberUpdatedState(onDismiss)
    val feel = tick()
    LaunchedEffect(visible) {
        if (visible) { if (!showing) m.height.snap(stops.first().toDouble()); showing = true }
        m.shown.animate(if (visible) 1.0 else 0.0, SHEET); runner.wake()
    }
    LaunchedEffect(Unit) { snapshotFlow { runner.frame }.collect { if (!m.shown.active && m.shown.target == 0.0) showing = false } }
    GlassOverlay(showing, fades = visible) {
        val style = LocalGlassStyle.current
        val level = LocalGlassLevel.current
        val painter = rememberGlassPainter()
        val spot = remember { Spot() }
        val low = stops.first().toDouble()
        val high = stops.last().toDouble()
        BackHandler(visible) { close() }
        BoxWithConstraints(Modifier.fillMaxSize().scrim(style.dark, { runner.frame; m.shown.value.toFloat() }) { close() }) {
            val statusBar = WindowInsets.statusBars.asPaddingValues().calculateTopPadding().value
            val screenH = maxHeight.value.toDouble()
            val screenW = minOf(maxWidth.value.toDouble(), 540.0)
            val left = (maxWidth.value - screenW) / 2
            fun full() = if (stops.size > 1 && high == 1.0) ((m.height.value - low) / (1 - low)).coerceIn(0.0, 1.0) else 0.0
            fun tall() = (screenH - statusBar) * m.height.value + 14 + statusBar / 2 * (1 - full())
            // Its glass is drawn on the whole screen, because it changes size on every frame.
            fun panel(): Shape {
                val inset = 8 * (1 - full())
                val h = tall()
                return Shape(left + inset, screenH - (h + inset) * m.shown.value, screenW - 2 * inset, h + 53 * full())
            }
            Box(Modifier.fillMaxSize().track(level, spot).drawBehind {
                runner.frame
                if (level == null || spot.at == Offset.Unspecified) return@drawBehind
                val p = panel()
                val look = resolveLook(GlassMaterial.Regular, GlassKind.Sheet, style.dark, p.width.toFloat(), p.height.toFloat(), style.tintAmount)
                with(painter) { drawSurface(level, spot.at, Surface(listOf(Piece(p, 37f, 53f)), look, style.dark, solid = max(0.0, 2 * m.height.value - 1).toFloat())) }
            })
            // Where it was last drawn, which is what a finger's position counts from.
            var laid = 0.0
            // How much of the page shows at the height it stands at or is heading for.
            val stop by remember(stops) { derivedStateOf { runner.frame; val h = max(m.height.value, m.height.target); stops.firstOrNull { it >= h - 0.005 } ?: stops.last() } }
            Column(
                Modifier.offset { androidx.compose.ui.unit.IntOffset(((left + 8) * density).toInt(), 0) }
                    .width((screenW - 16).dp).height((screenH - statusBar).dp)
                    .graphicsLayer { runner.frame; laid = panel().y; translationY = (laid * density).toFloat() }
                    .semantics { paneTitle = label }
                    .pointerInput(Unit) { follow(true, { true }, {}, {}) },
            ) {
                Box(
                    Modifier.fillMaxWidth().height(28.dp).semantics { contentDescription = "$label height"; onClick { close(); true } }
                        .pointerInput(stops) {
                            var from = 0.0
                            var y = 0.0
                            var speed = 0.0
                            var at = 0.0
                            var last = 0.0
                            // The handle moves with the sheet, so the finger is followed on the screen.
                            fun onScreen(p: Offset) = p.y / density + laid
                            follow(true,
                                onDown = { from = m.height.value; y = onScreen(it); last = y; at = nowMs(); speed = 0.0; true },
                                onMove = {
                                    val now = onScreen(it)
                                    val t = nowMs()
                                    if (t - at > 4) { speed = 0.6 * speed + 0.4 * (now - last) / (t - at); at = t; last = now }
                                    val raw = from - (now - y) / (screenH - statusBar)
                                    m.height.snap(raw.coerceAtMost(high).coerceAtLeast(low * 0.25)); runner.wake()
                                },
                                onEnd = {
                                    val aim = m.height.value - speed * 120 / (screenH - statusBar)
                                    if (aim < low * 0.6) close()
                                    else { m.height.animate(stops.minBy { s -> abs(s - aim) }.toDouble(), SHEET); feel() }
                                    runner.wake()
                                })
                        }
                        .drawBehind { drawRoundRect(style.label.copy(alpha = 0.3f), Offset(center.x - 28.5.dp.toPx(), 5.5.dp.toPx()), androidx.compose.ui.geometry.Size(57.dp.toPx(), 4.dp.toPx()), CornerRadius(2.dp.toPx())) },
                )
                val page = (screenH - statusBar) * stop + 14 + statusBar / 2 * (if (stop >= 1f) 0 else 1) - 28
                Column(Modifier.fillMaxWidth().heightIn(max = page.coerceIn(0.0, screenH - statusBar - 28).dp).imePadding().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp).navigationBarsPadding(), content = content)
            }
        }
    }
}

class GlassNotification(val id: Any, val title: String, val text: String, val time: String = "", val icon: (@Composable () -> Unit)? = null)

/** Messages at the top of the screen. Each drops in and can be flicked away upward. */
@Composable
fun GlassNotifications(items: List<GlassNotification>, onDismiss: (GlassNotification) -> Unit, modifier: Modifier = Modifier) {
    val style = LocalGlassStyle.current
    val gone by rememberUpdatedState(onDismiss)
    Column(modifier.widthIn(max = 420.dp).fillMaxWidth().padding(horizontal = 8.dp), Arrangement.spacedBy(8.dp)) {
        for (item in items) key(item.id) {
            val y = remember { Spring(-160.0) }
            val runner = rememberRunner(remember { object : Machine { override fun advance(dt: Double, now: Double) = y.step(dt).also { if (!it && y.target < -100) gone(item) } } })
            LaunchedEffect(Unit) { y.animate(0.0, SpringSpec(0.5, 0.8)); runner.wake() }
            Row(
                // The finger is followed where the message rests, not on the message, which moves under it.
                Modifier.fillMaxWidth().pointerInput(Unit) {
                        var start = 0f
                        follow(true, { start = it.y - (y.value * density).toFloat(); true },
                            { val d = (it.y - start) / density; y.snap(if (d > 0) liquidui.glass.motion.rubberBand(d.toDouble(), 30.0) else d.toDouble()); runner.wake() },
                            { y.animate(if (y.value < -12) -160.0 else 0.0, SpringSpec(0.4, 0.85)); runner.wake() })
                    }
                    .offset { runner.frame; androidx.compose.ui.unit.IntOffset(0, (y.value * density).toInt()) }.heightIn(min = 66.dp)
                    .semantics(true) { liveRegion = LiveRegionMode.Polite; dismiss { gone(item); true } }
                    .glass(24.dp, kind = GlassKind.Banner).padding(horizontal = 14.dp, vertical = 8.dp),
                Arrangement.spacedBy(12.dp), Alignment.CenterVertically,
            ) {
                item.icon?.let { Box(Modifier.size(38.dp), Alignment.Center) { it() } }
                Column(Modifier.weight(1f)) {
                    GlassText(item.title, size = 15.sp, weight = FontWeight.SemiBold, maxLines = 1)
                    GlassText(item.text, size = 15.sp, maxLines = 2)
                }
                if (item.time.isNotEmpty()) GlassText(item.time, Modifier.align(Alignment.Top).padding(top = 6.dp).alpha(0.5f), 13.sp)
            }
        }
    }
}

/** A short message with one thing to do about it, such as Undo. */
@Composable
fun GlassNotice(text: String, modifier: Modifier = Modifier, action: String? = null, onAction: () -> Unit = {}) {
    val style = LocalGlassStyle.current
    Row(modifier.heightIn(min = 46.dp).glass(22.dp).padding(start = 16.dp, end = 6.dp).semantics { liveRegion = LiveRegionMode.Polite }, Arrangement.spacedBy(8.dp), Alignment.CenterVertically) {
        GlassText(text, Modifier.weight(1f, false), 14.sp)
        if (action != null) {
            val press = remember { PressMachine(4.0) }
            val runner = rememberRunner(press)
            Box(Modifier.height(36.dp).pressable(press, runner, true, onAction).riding(press, runner).padding(horizontal = 10.dp), Alignment.Center) { GlassText(action, size = 14.sp, weight = FontWeight.SemiBold, color = style.accent) }
        }
    }
}
