package liquidui.glass

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalGraphicsContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import liquidui.glass.motion.Box as Shape
import liquidui.glass.motion.LensMachine

class GlassTab(val label: String, val icon: GlassIcon, val enabled: Boolean = true)

/**
 * The main navigation of a phone app, floating over the page. Tap a tab, or drag the bubble: let go
 * anywhere and it lands on the tab it was heading for.
 */
@Composable
fun GlassTabBar(tabs: List<GlassTab>, selected: Int, onSelect: (Int) -> Unit, modifier: Modifier = Modifier, accent: Color? = null, material: GlassMaterial? = null) {
    val style = LocalGlassStyle.current
    val level = LocalGlassLevel.current
    val ink = accent ?: if (style.accent == GlassColors.blue(false)) Color(0xFF0071E2) else style.accent
    val rtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val m = remember { LensMachine(selected, false) }
    val runner = rememberRunner(m)
    val glass = rememberGlassPainter()
    val lensGlass = rememberGlassPainter()
    val spot = remember { Spot() }
    val context = LocalGraphicsContext.current
    val labels = remember { context.createGraphicsLayer() }
    val chosen = remember { context.createGraphicsLayer() }
    DisposableEffect(Unit) { onDispose { context.releaseGraphicsLayer(labels); context.releaseGraphicsLayer(chosen) } }
    val pick by rememberUpdatedState(onSelect)
    val feel = tick()
    val current by rememberUpdatedState(selected)
    val recheck = recheck { m.select(current); runner.wake() }
    LaunchedEffect(selected) { m.select(selected); runner.wake() }
    Row(
        modifier.widthIn(max = 420.dp).fillMaxWidth().height(62.dp).track(level, spot).semantics { selectableGroup() }
            .pointerInput(tabs.size, rtl) {
                fun slot(x: Float) = ((x / density - 10.25f) / ((size.width / density - 20.5f) / tabs.size)).toInt().coerceIn(0, tabs.size - 1).let { if (rtl) tabs.size - 1 - it else it }
                follow(true,
                    onDown = { m.press(slot(it.x), it.x / density.toDouble(), it.y / density.toDouble(), nowMs()); runner.wake(); m.touching },
                    onMove = { if (m.move(it.x / density.toDouble(), it.y / density.toDouble(), nowMs())) feel(); runner.wake() },
                    onEnd = { lifted -> val before = m.selected; val to = m.release(lifted, nowMs()); runner.wake(); if (to != before) { feel(); pick(to); recheck() } })
            }
            .drawWithContent {
                runner.frame
                val w = size.width / density.toDouble()
                // Neighboring pills overlap by an eighth, as Apple's do.
                val step = (w - 8 - 12.5) / tabs.size
                m.layout(Shape(0.0, 0.0, w, 62.0), List(tabs.size) { Shape(4 + step * if (rtl) tabs.size - 1 - it else it, 4.0, step + 12.5, 54.0) }, tabs.map { it.enabled })
                val scope = this
                val whole = androidx.compose.ui.unit.IntSize(size.width.toInt(), size.height.toInt())
                labels.record(size = whole) { scope.drawContent() }
                chosen.colorFilter = ColorFilter.tint(lerp(ink, style.quiet, style.faded()), BlendMode.SrcIn)
                chosen.capture(this, whole) { drawLayer(labels) }
                val body = m.body
                val lens = m.lens
                val lift = m.progress.toFloat()
                // Labels ride on the bar as a press stretches it.
                val ride: DrawScope.(DrawScope.() -> Unit) -> Unit = { draw ->
                    val d = density
                    withTransform({
                        translate((body.x * d).toFloat(), (body.y * d).toFloat())
                        scale((body.width / w).toFloat(), (body.height / 62).toFloat(), Offset.Zero)
                    }) { draw() }
                }
                val ready = level != null && spot.at != Offset.Unspecified
                val surface: DrawScope.() -> Unit = {
                    if (ready) with(glass) {
                        val look = resolveLook(material ?: style.material, GlassKind.Control, style.dark, w.toFloat(), 62f, style.tintAmount)
                        drawSurface(level!!, spot.at, Surface(listOf(Piece(body, (body.height / 2).toFloat())), look, style.dark, pill = lens, pillAlpha = 1 - lift))
                    }
                }
                surface()
                val hole = Path().apply {
                    val r = lens.rect()
                    addRoundRect(RoundRect(Rect(r.left * density, r.top * density, r.right * density, r.bottom * density), CornerRadius(r.height * density / 2)))
                }
                clipPath(hole, ClipOp.Difference) { ride { drawLayer(labels) } }
                if (lift < 0.25f || !glassSupported) clipPath(hole) { ride { drawLayer(chosen) } }
                if (ready) with(lensGlass) {
                    drawBubble(level!!, spot.at, lens, lift, m.expansion.toFloat(), m.magnify.toFloat(), style.dark, bar = surface, labels = { ride { drawLayer(chosen) } })
                }
            }.padding(horizontal = 10.25.dp),
    ) {
        tabs.forEachIndexed { i, tab ->
            Column(
                Modifier.weight(1f).fillMaxHeight().semantics(true) { this.selected = i == selected; role = Role.Tab; if (!tab.enabled) disabled(); onClick { if (tab.enabled) pick(i); tab.enabled } },
                Arrangement.spacedBy(3.dp, Alignment.CenterVertically), Alignment.CenterHorizontally,
            ) {
                CompositionLocalProvider(LocalGlassLabel provides style.label.copy(alpha = if (tab.enabled) 1f else 0.35f)) {
                    GlassIconView(tab.icon, size = 25.dp)
                    GlassText(tab.label, size = 10.sp, weight = FontWeight.SemiBold, maxLines = 1)
                }
            }
        }
    }
}
