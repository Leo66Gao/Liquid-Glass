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
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import liquidui.glass.motion.Box as Shape
import liquidui.glass.motion.Machine
import liquidui.glass.motion.PressMachine
import liquidui.glass.motion.Spring
import liquidui.glass.motion.SpringSpec

/** Navigation beside the page, for tablets. */
@Composable
fun GlassSidebar(tabs: List<GlassTab>, selected: Int, onSelect: (Int) -> Unit, modifier: Modifier = Modifier, title: String? = null) {
    val style = LocalGlassStyle.current
    val feel = tick()
    Column(modifier.width(260.dp).fillMaxHeight().glass(24.dp).padding(10.dp).verticalScroll(rememberScrollState()).semantics { selectableGroup() }) {
        if (title != null) GlassText(title, Modifier.padding(10.dp, 8.dp, 10.dp, 12.dp).semantics { heading() }, 22.sp, FontWeight.Bold)
        tabs.forEachIndexed { i, tab ->
            val press = remember { PressMachine(0.0, 1.0) }
            val runner = rememberRunner(press)
            val on = i == selected
            val color = if (on) style.accent else style.label
            Row(
                Modifier.fillMaxWidth().height(44.dp).semantics(true) { this.selected = on }.pressable(press, runner, tab.enabled) { if (!on) { feel(); onSelect(i) } }
                    .drawBehind { runner.frame; val a = (if (on) 0.1f else 0f) + 0.06f * press.light.toFloat(); if (a > 0.003f) drawRoundRect(style.label.copy(alpha = a), cornerRadius = CornerRadius(size.height / 2)) }
                    .padding(horizontal = 14.dp).alpha(if (tab.enabled) 1f else 0.35f),
                Arrangement.spacedBy(12.dp), Alignment.CenterVertically,
            ) { GlassIconView(tab.icon, size = 21.dp, color = color); GlassText(tab.label, color = color, maxLines = 1) }
        }
    }
}

/** A pane of details about what is selected, sliding in from the side. */
@Composable
fun BoxScope.GlassInspector(visible: Boolean, title: String, onClose: () -> Unit, modifier: Modifier = Modifier, width: Dp = 300.dp, content: @Composable ColumnScope.() -> Unit) {
    val at = remember { Spring() }
    val runner = rememberRunner(remember { object : Machine { override fun advance(dt: Double, now: Double) = at.step(dt) } })
    LaunchedEffect(visible) { at.animate(if (visible) 1.0 else 0.0, SpringSpec(0.34, 1.0)); runner.wake() }
    BackHandler(visible, onClose)
    runner.frame
    if (!visible && at.value < 0.002) return
    Column(
        modifier.align(Alignment.CenterEnd).safeDrawingPadding().padding(8.dp).width(width).fillMaxHeight()
            .offset { runner.frame; androidx.compose.ui.unit.IntOffset(((1 - at.value) * (width.toPx() + 24.dp.toPx())).toInt(), 0) }
            .glass(24.dp).padding(16.dp).semantics { paneTitle = title },
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            GlassText(title, Modifier.weight(1f).semantics { heading() }, 20.sp, FontWeight.Bold)
            val press = remember { PressMachine(4.0) }
            Box(Modifier.size(44.dp).semantics { contentDescription = "Close" }.pressable(press, rememberRunner(press), true, onClose), Alignment.Center) { GlassIconView(GlassIcon.Close, size = 17.dp) }
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()), content = content)
    }
}

/**
 * Round pieces of glass that melt together when they come closer than `spacing`. With `spread` false
 * they gather into one, and flow apart again when it turns true.
 */
@Composable
fun GlassGroup(modifier: Modifier = Modifier, spread: Boolean = true, gap: Dp = 10.dp, spacing: Dp = 24.dp, material: GlassMaterial? = null, content: @Composable () -> Unit) {
    val style = LocalGlassStyle.current
    val level = LocalGlassLevel.current
    val painter = rememberGlassPainter()
    val spot = remember { Spot() }
    val at = remember { Spring(if (spread) 1.0 else 0.0) }
    val runner = rememberRunner(remember { object : Machine { override fun advance(dt: Double, now: Double) = at.step(dt) } })
    LaunchedEffect(spread) { at.animate(if (spread) 1.0 else 0.0, SpringSpec(0.5, 0.75)); runner.wake() }
    var boxes by remember { mutableStateOf(emptyList<Shape>()) }
    Layout(content, modifier.track(level, spot).drawBehind {
        runner.frame
        if (level == null || spot.at == Offset.Unspecified || boxes.isEmpty()) return@drawBehind
        val h = boxes.maxOf { it.height }.toFloat()
        val look = resolveLook(material ?: style.material, GlassKind.Control, style.dark, h, h, style.tintAmount)
        val t = at.value
        with(painter) {
            // Melted glass meets where its edges are `spacing` apart, and settled neighbors keep their gap.
            drawSurface(level, spot.at, Surface(boxes.take(8).mapIndexed { i, b ->
                Piece(Shape(boxes[0].x + (b.x - boxes[0].x) * t, b.y, b.width, b.height), (b.height / 2).toFloat(), merge = if (i == 0) 0f else {
                    // Pieces in the same place are one piece: melting them would only make it swell.
                    val apart = (kotlin.math.abs((b.x - boxes[i - 1].x) * t) / (h / 2)).coerceAtMost(1.0)
                    (spacing.value * (1 - t).coerceIn(0.0, 1.0) * apart).toFloat()
                })
            }, look, style.dark))
        }
    }) { m, c ->
        val p = m.map { it.measure(c.copy(minWidth = 0, minHeight = 0)) }
        val h = p.maxOfOrNull { it.height } ?: 0
        var x = 0
        val xs = p.map { val at = x; x += it.width + gap.roundToPx(); at }
        val d = density.toDouble()
        boxes = p.mapIndexed { i, q -> Shape(xs[i] / d, (h - q.height) / 2 / d, q.width / d, q.height / d) }
        layout((x - gap.roundToPx()).coerceAtLeast(0), h) {
            // Gathered, only the first one is there to be touched.
            runner.frame
            p.forEachIndexed { i, q -> if (i == 0 || spread || at.value > 0.02) q.placeWithLayer(0, (h - q.height) / 2, -i.toFloat()) { runner.frame; translationX = (xs[i] * at.value).toFloat(); alpha = if (i == 0) 1f else at.value.toFloat().coerceIn(0f, 1f) } }
        }
    }
}

/** One piece of glass that turns into another: from its `small` contents to its `large` ones. */
@Composable
fun GlassMorph(expanded: Boolean, modifier: Modifier = Modifier, smallRadius: Dp = Capsule, largeRadius: Dp = 34.dp, small: @Composable () -> Unit, large: @Composable () -> Unit) {
    val style = LocalGlassStyle.current
    val level = LocalGlassLevel.current
    val painter = rememberGlassPainter()
    val spot = remember { Spot() }
    val at = remember { Spring(if (expanded) 1.0 else 0.0) }
    val runner = rememberRunner(remember { object : Machine { override fun advance(dt: Double, now: Double) = at.step(dt) } })
    LaunchedEffect(expanded) { at.animate(if (expanded) 1.0 else 0.0, SpringSpec(if (expanded) 0.35 else 0.49, if (expanded) 0.75 else 0.8)); runner.wake() }
    Layout(
        { Box(Modifier.graphicsLayer { runner.frame; alpha = (1 - 2.2 * at.value).toFloat().coerceIn(0f, 1f) }) { small() }; Box(Modifier.graphicsLayer { runner.frame; alpha = ((at.value - 0.45) / 0.45).toFloat().coerceIn(0f, 1f) }) { if (expanded || at.value > 0.02) large() } },
        modifier.track(level, spot).drawBehind {
            runner.frame
            if (level == null || spot.at == Offset.Unspecified) return@drawBehind
            val w = size.width / density
            val h = size.height / density
            val r0 = if (smallRadius == Capsule) minOf(w, h) / 2 else smallRadius.value
            val r = (r0 + (largeRadius.value - r0) * at.value.toFloat()).coerceIn(0f, minOf(w, h) / 2)
            with(painter) { drawSurface(level, spot.at, Surface(listOf(Piece(Shape(0.0, 0.0, w.toDouble(), h.toDouble()), r)), resolveLook(style.material, GlassKind.Control, style.dark, w, h, style.tintAmount), style.dark)) }
        },
    ) { m, c ->
        runner.frame
        val loose = c.copy(minWidth = 0, minHeight = 0)
        val a = m[0].measure(loose)
        val b = m[1].measure(loose)
        val t = at.value.coerceAtLeast(0.0)
        fun mid(from: Int, to: Int) = if (to == 0) from else (from + (to - from) * t).toInt().coerceAtLeast(0)
        val w = mid(a.width, b.width)
        val h = mid(a.height, b.height)
        layout(w, h) { if (!expanded || t < 0.5) a.place((w - a.width) / 2, (h - a.height) / 2); b.placeWithLayer((w - b.width) / 2, (h - b.height) / 2) { val fit = if (b.width > 0) minOf(1f, w.toFloat() / b.width) else 1f; scaleX = fit; scaleY = fit } }
    }
}
