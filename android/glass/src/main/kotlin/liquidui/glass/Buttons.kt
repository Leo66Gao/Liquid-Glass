package liquidui.glass

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.layer.CompositingStrategy
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.platform.LocalGraphicsContext
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathFillType
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** A button. `prominent` gives it the accent color, `tint` any other. */
@Composable
fun GlassButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    prominent: Boolean = false,
    tint: Color? = null,
    material: GlassMaterial? = null,
    enabled: Boolean = true,
    radius: Dp = Capsule,
    padding: PaddingValues = PaddingValues(horizontal = 18.dp),
    content: @Composable RowScope.() -> Unit,
) {
    val style = LocalGlassStyle.current
    val color = tint ?: if (prominent) style.accent else Color.Transparent
    GlassSurface(
        modifier.defaultMinSize(44.dp, 44.dp).alpha(if (enabled) 1f else 0.5f), radius, material,
        tint = color, enabled = enabled, onClick = onClick, alignment = Alignment.Center,
    ) {
        CompositionLocalProvider(LocalGlassLabel provides if (color.alpha > 0) Color.White else null, LocalGlassFade provides true) {
            Row(Modifier.padding(padding), Arrangement.spacedBy(8.dp), Alignment.CenterVertically, content)
        }
    }
}

@Composable
fun GlassButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, prominent: Boolean = false, tint: Color? = null, material: GlassMaterial? = null, enabled: Boolean = true) =
    GlassButton(onClick, modifier, prominent, tint, material, enabled) { GlassText(text, maxLines = 1) }

/** A round button with an icon. `label` is read aloud. */
@Composable
fun GlassIconButton(icon: GlassIcon, label: String, onClick: () -> Unit, modifier: Modifier = Modifier, prominent: Boolean = false, tint: Color? = null, material: GlassMaterial? = null, enabled: Boolean = true, size: Dp = 44.dp) =
    GlassButton(onClick, modifier.size(size).semantics { contentDescription = label }, prominent, tint, material, enabled, padding = PaddingValues(0.dp)) {
        CompositionLocalProvider(LocalGlassFade provides false) { GlassIconView(icon, size = if (size >= 48.dp) 24.dp else 22.dp) }
    }

/** A button that stays on until it is tapped again. */
@Composable
fun GlassToggleButton(pressed: Boolean, onPressedChange: (Boolean) -> Unit, modifier: Modifier = Modifier, enabled: Boolean = true, content: @Composable RowScope.() -> Unit) =
    GlassButton({ onPressedChange(!pressed) }, modifier.semantics { stateDescription = if (pressed) "On" else "Off" }, prominent = pressed, enabled = enabled, content = content)

/** A few drawn icons, so the library needs no others. Pass your own with [GlassIcon.Custom]. */
sealed class GlassIcon {
    internal class Lines(val width: Float, val fill: Boolean = false, val draw: Path.(Float) -> Unit) : GlassIcon()
    class Custom(val content: @Composable (tint: Color, size: Dp) -> Unit) : GlassIcon()

    companion object {
        private fun lines(width: Float = 0.085f, draw: Path.(Float) -> Unit): GlassIcon = Lines(width, false, draw)
        private fun filled(draw: Path.(Float) -> Unit): GlassIcon = Lines(0.04f, true, draw)
        private fun Path.oval(l: Float, t: Float, r: Float, b: Float) = addOval(androidx.compose.ui.geometry.Rect(l, t, r, b))
        private fun Path.box(l: Float, t: Float, r: Float, b: Float, c: Float) = addRoundRect(androidx.compose.ui.geometry.RoundRect(l, t, r, b, CornerRadius(c)))
        val Plus = lines { s -> moveTo(s * .5f, s * .16f); lineTo(s * .5f, s * .84f); moveTo(s * .16f, s * .5f); lineTo(s * .84f, s * .5f) }
        val Minus = lines { s -> moveTo(s * .16f, s * .5f); lineTo(s * .84f, s * .5f) }
        val Close = lines { s -> moveTo(s * .22f, s * .22f); lineTo(s * .78f, s * .78f); moveTo(s * .78f, s * .22f); lineTo(s * .22f, s * .78f) }
        val Check = lines(0.1f) { s -> moveTo(s * .18f, s * .54f); lineTo(s * .4f, s * .76f); lineTo(s * .82f, s * .24f) }
        val Back = lines(0.1f) { s -> moveTo(s * .62f, s * .16f); lineTo(s * .3f, s * .5f); lineTo(s * .62f, s * .84f) }
        val Forward = lines(0.1f) { s -> moveTo(s * .38f, s * .16f); lineTo(s * .7f, s * .5f); lineTo(s * .38f, s * .84f) }
        val Down = lines(0.1f) { s -> moveTo(s * .2f, s * .38f); lineTo(s * .5f, s * .66f); lineTo(s * .8f, s * .38f) }
        val UpDown = lines(0.1f) { s -> moveTo(s * .28f, s * .38f); lineTo(s * .5f, s * .16f); lineTo(s * .72f, s * .38f); moveTo(s * .28f, s * .62f); lineTo(s * .5f, s * .84f); lineTo(s * .72f, s * .62f) }
        val Search = lines(0.095f) { s -> oval(s * .14f, s * .14f, s * .68f, s * .68f); moveTo(s * .62f, s * .62f); lineTo(s * .86f, s * .86f) }
        val Send = lines(0.11f) { s -> moveTo(s * .5f, s * .84f); lineTo(s * .5f, s * .18f); moveTo(s * .22f, s * .46f); lineTo(s * .5f, s * .18f); lineTo(s * .78f, s * .46f) }
        val More = filled { s -> for (x in listOf(.2f, .5f, .8f)) oval(s * (x - .08f), s * .42f, s * (x + .08f), s * .58f) }
        val Home = filled { s -> moveTo(s * .5f, s * .1f); lineTo(s * .93f, s * .48f); lineTo(s * .82f, s * .48f); lineTo(s * .82f, s * .88f); lineTo(s * .18f, s * .88f); lineTo(s * .18f, s * .48f); lineTo(s * .07f, s * .48f); close() }
        val Person = filled { s -> oval(s * .32f, s * .1f, s * .68f, s * .48f); addRoundRect(androidx.compose.ui.geometry.RoundRect(s * .14f, s * .56f, s * .86f, s * .92f, CornerRadius(s * .3f))) }
        val Heart = filled { s -> moveTo(s * .5f, s * .88f); cubicTo(s * .1f, s * .6f, s * .04f, s * .42f, s * .08f, s * .3f); cubicTo(s * .14f, s * .08f, s * .42f, s * .08f, s * .5f, s * .28f); cubicTo(s * .58f, s * .08f, s * .86f, s * .08f, s * .92f, s * .3f); cubicTo(s * .96f, s * .42f, s * .9f, s * .6f, s * .5f, s * .88f); close() }
        val Star = filled { s -> for (i in 0 until 10) { val a = Math.PI * i / 5 - Math.PI / 2; val r = if (i % 2 == 0) .46 else .2; val x = (s * (.5 + r * Math.cos(a))).toFloat(); val y = (s * (.53 + r * Math.sin(a))).toFloat(); if (i == 0) moveTo(x, y) else lineTo(x, y) }; close() }
        val Folder = filled { s -> box(s * .08f, s * .2f, s * .5f, s * .5f, s * .07f); box(s * .08f, s * .28f, s * .92f, s * .82f, s * .1f) }
        val Trash = lines(0.075f) { s -> moveTo(s * .14f, s * .24f); lineTo(s * .86f, s * .24f); moveTo(s * .38f, s * .22f); lineTo(s * .4f, s * .12f); lineTo(s * .6f, s * .12f); lineTo(s * .62f, s * .22f); moveTo(s * .23f, s * .26f); lineTo(s * .28f, s * .88f); lineTo(s * .72f, s * .88f); lineTo(s * .77f, s * .26f) }
        val Share = lines(0.08f) { s -> moveTo(s * .34f, s * .38f); lineTo(s * .2f, s * .38f); lineTo(s * .2f, s * .9f); lineTo(s * .8f, s * .9f); lineTo(s * .8f, s * .38f); lineTo(s * .66f, s * .38f); moveTo(s * .5f, s * .62f); lineTo(s * .5f, s * .1f); moveTo(s * .34f, s * .24f); lineTo(s * .5f, s * .08f); lineTo(s * .66f, s * .24f) }
        val Copy = lines(0.08f) { s -> box(s * .12f, s * .28f, s * .66f, s * .9f, s * .1f); moveTo(s * .36f, s * .12f); lineTo(s * .78f, s * .12f); quadraticTo(s * .88f, s * .12f, s * .88f, s * .22f); lineTo(s * .88f, s * .72f) }
    }
}

@Composable
fun GlassIconView(icon: GlassIcon, modifier: Modifier = Modifier, size: Dp = 22.dp, color: Color = LocalGlassLabel.current ?: LocalGlassStyle.current.label) {
    val fade = LocalGlassFade.current
    val style = LocalGlassStyle.current
    when (icon) {
        is GlassIcon.Custom -> Box(modifier) { icon.content(color, size) }
        is GlassIcon.Lines -> Spacer(modifier.size(size).drawBehind {
            val s = this.size.minDimension
            val path = Path().apply { fillType = PathFillType.NonZero; icon.draw(this, s) }
            val ink = if (fade) lerp(color, style.quiet, style.faded()) else color
            if (icon.fill) drawPath(path, ink)
            drawPath(path, ink, style = Stroke(icon.width * s, cap = StrokeCap.Round, join = StrokeJoin.Round))
        })
    }
}

/** Minus and plus in one piece of glass. */
@Composable
fun GlassStepper(value: Int, onValueChange: (Int) -> Unit, label: String, modifier: Modifier = Modifier, range: IntRange = 0..100, step: Int = 1) {
    val style = LocalGlassStyle.current
    val feel = tick()
    val plain = if (style.dark) Color(0x14EBEBFF) else Color(0x163A3A42)
    Row(modifier.size(94.dp, 32.dp).drawBehind { drawRoundRect(plain, cornerRadius = CornerRadius(size.height / 2)) }.semantics { contentDescription = label; stateDescription = "$value" }) {
        @Composable fun half(icon: GlassIcon, name: String, by: Int) {
            // The last step goes as far as it can, as Apple's does.
            val can = if (by > 0) value < range.last else value > range.first
            val press = remember { liquidui.glass.motion.PressMachine(4.0) }
            val runner = rememberRunner(press)
            Box(
                Modifier.weight(1f).fillMaxHeight().semantics { contentDescription = name }
                    .pressable(press, runner, can) { onValueChange((value + by).coerceIn(range)); feel() }
                    .drawBehind { runner.frame; val l = press.light.toFloat(); if (l > 0.01f) drawRoundRect(style.label.copy(alpha = 0.1f * l), cornerRadius = CornerRadius(this.size.height / 2)) }
                    .alpha(if (can) 1f else 0.3f),
                Alignment.Center,
            ) { GlassIconView(icon, size = 17.dp) }
        }
        half(GlassIcon.Minus, "Less", -step)
        Box(Modifier.width(1.dp).fillMaxHeight().padding(vertical = 4.5.dp).drawBehind { drawRect(style.quiet) })
        half(GlassIcon.Plus, "More", step)
    }
}

/**
 * A row of tools on one piece of glass. As on iPhone, tools that belong together share one, and others
 * get their own: put a few of these in a `Row`, with a [GlassIconButton] of 48 dp for the main one.
 */
@Composable
fun GlassToolbar(modifier: Modifier = Modifier, material: GlassMaterial? = null, content: @Composable GlassToolbarScope.() -> Unit) {
    val press = remember { liquidui.glass.motion.PressMachine() }
    val runner = rememberRunner(press)
    Layout({ GlassToolbarScope().content() }, modifier.pressedGlass(press, runner, Capsule, Capsule, material, GlassKind.Control, Color.Transparent)) { children, c ->
        val placed = children.map { it.measure(Constraints()) }
        // One tool sits in a circle. More get a little extra room at the ends.
        val end = (if (placed.size > 1) 4 else 2).dp.roundToPx()
        val gap = 12.dp.roundToPx()
        layout(placed.sumOf { it.width } + gap * (placed.size - 1).coerceAtLeast(0) + 2 * end, 48.dp.roundToPx()) {
            var x = end
            for (p in placed) { p.placeRelative(x, (48.dp.roundToPx() - p.height) / 2); x += p.width + gap }
        }
    }
}
class GlassToolbarScope internal constructor() {
    @Composable
    fun Item(icon: GlassIcon, label: String, onClick: () -> Unit, selected: Boolean = false, enabled: Boolean = true) {
        val style = LocalGlassStyle.current
        val press = remember { liquidui.glass.motion.PressMachine(6.0) }
        val runner = rememberRunner(press)
        Box(
            Modifier.size(44.dp).semantics { contentDescription = label }.pressable(press, runner, enabled, onClick)
                .drawBehind { runner.frame; val a = maxOf(if (selected) 0.12f else 0f, 0.14f * press.light.toFloat()); if (a > 0.005f) drawCircle(style.label.copy(alpha = a), this.size.minDimension * 0.46f) }
                .riding(press, runner).alpha(if (enabled) 1f else 0.35f),
            Alignment.Center,
        ) { GlassIconView(icon, size = 24.dp) }
    }
    @Composable
    fun Separator() { val style = LocalGlassStyle.current; Box(Modifier.width(1.dp).height(24.dp).drawBehind { drawRect(style.label.copy(alpha = 0.16f)) }) }
}

/** The title bar: buttons at the ends, the title between them. */
@Composable
fun GlassNavigationBar(title: String, modifier: Modifier = Modifier, subtitle: String? = null, leading: @Composable () -> Unit = {}, trailing: @Composable () -> Unit = {}) {
    Box(modifier.fillMaxWidth().softEdge().statusBarsPadding().padding(horizontal = 16.dp).height(54.dp)) {
        Box(Modifier.align(Alignment.CenterStart)) { leading() }
        Column(Modifier.align(Alignment.Center), horizontalAlignment = Alignment.CenterHorizontally) {
            GlassText(title, weight = FontWeight.SemiBold, maxLines = 1)
            if (subtitle != null) GlassText(subtitle, Modifier.alpha(0.6f), 12.sp, maxLines = 1)
        }
        Box(Modifier.align(Alignment.CenterEnd)) { trailing() }
    }
}

/** What scrolls under a bar blurs and fades out toward the top, so that the title stays readable. */
@Composable
private fun Modifier.softEdge(): Modifier {
    val level = LocalGlassLevel.current
    val dark = LocalGlassStyle.current.dark
    val context = LocalGraphicsContext.current
    val spot = remember { Spot() }
    val masked = remember { context.createGraphicsLayer().also { it.compositingStrategy = CompositingStrategy.Offscreen } }
    DisposableEffect(Unit) { onDispose { context.releaseGraphicsLayer(masked); level?.forget(spot) } }
    return track(level, spot).drawBehind {
        if (level == null || spot.at == Offset.Unspecified || level.size == IntSize.Zero || !blurSupported) return@drawBehind
        val d = density
        val tall = size.height + 28 * d
        level.look(spot, Rect(spot.at, Size(size.width, tall + 40 * d)))
        masked.capture(this, IntSize(size.width.toInt(), tall.toInt())) {
            translate(-spot.at.x, -spot.at.y) { scale(d, Offset.Zero) { drawLayer(level.frost(this, 5f)) } }
            drawRect((if (dark) Color.Black else Color.White).copy(alpha = 0.12f))
            drawRect(Brush.verticalGradient(0f to Color.Black, 0.55f to Color.Black, 1f to Color.Transparent), blendMode = BlendMode.DstIn)
        }
        drawLayer(masked)
    }
}
