package liquidui.glass

import kotlinx.coroutines.delay
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.Density
import android.graphics.BitmapShader
import android.graphics.Paint
import android.graphics.RenderEffect
import android.graphics.RuntimeShader
import androidx.annotation.RequiresApi
import androidx.compose.runtime.*
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.GraphicsContext
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.asComposeRenderEffect
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.platform.LocalGraphicsContext
import androidx.compose.ui.unit.IntSize
import kotlin.math.ceil
import kotlin.math.floor
import kotlin.math.max
import liquidui.glass.motion.Box

/** One rounded piece of a surface, dp. `merge`: how far it melts into the pieces before it. */
internal class Piece(val box: Box, val top: Float, val bottom: Float = top, val merge: Float = 0f, val alpha: Float = 1f)

/** Everything about a surface for one frame. */
internal class Surface(
    val pieces: List<Piece>,
    val look: Look,
    val dark: Boolean,
    val tint: Color = Color.Transparent,
    val glowX: Float = 0f, val glowY: Float = 0f, val light: Float = 0f,
    val pill: Box? = null, val pillAlpha: Float = 0f,
    val solid: Float = 0f,
    /** A popover's tip: its center, which way it points (1 down), its half width. */
    val tip: FloatArray? = null,
)

/** Compiled once and shared: only its uniforms differ from one piece of glass to the next. */
@RequiresApi(33)
internal object Programs {
    private val made = HashMap<String, RuntimeShader>()
    private fun get(name: String, source: () -> String) = made.getOrPut(name) { RuntimeShader(source()) }
    fun body(pieces: Int): Pair<RuntimeShader, Int> {
        val n = if (pieces <= 2) pieces else if (pieces <= 4) 4 else 8
        return get("body$n") { Shaders.body(n) } to n
    }
    fun still(pieces: Int): Pair<RuntimeShader, Int> {
        val n = if (pieces <= 2) pieces else if (pieces <= 4) 4 else 8
        return get("still$n") { Shaders.still(n) } to n
    }
    val thumb get() = get("thumb") { Shaders.THUMB }
    val bubble get() = get("bubble") { Shaders.BUBBLE }
}

/** Builds the shaders ahead of time, so that the first glass appears without a pause. */
fun preloadGlass() {
    if (glassSupported) { Programs.still(1); Programs.still(2); Programs.body(1); Programs.body(2); Programs.thumb; Programs.bubble }
}

private var warmed = false

/**
 * The graphics chip prepares a shader when it first draws with it, which would hold up the first menu
 * or the first drag. So each one draws a few pixels that nobody sees, while nothing is moving.
 */
@RequiresApi(33)
internal suspend fun warmUp(context: GraphicsContext, picture: BitmapShader) {
    if (warmed) return
    warmed = true
    val size = IntSize(8, 8)
    val out = context.createGraphicsLayer()
    val inner = context.createGraphicsLayer()
    try {
        for (n in 1..2) {
            out.record(Density(1f), LayoutDirection.Ltr, size) {
                val program = Programs.still(n).first
                program.setInputShader("content", picture)
                program.setInputShader("frosted", picture)
                drawContext.canvas.nativeCanvas.drawRect(0f, 0f, 8f, 8f, Paint().also { it.shader = program })
            }
            out.toImageBitmap()
            delay(30)
        }
        for (program in listOf(Programs.body(1).first, Programs.body(2).first, Programs.thumb, Programs.bubble)) {
            inner.record(Density(1f), LayoutDirection.Ltr, size) { drawRect(Color.Gray) }
            inner.renderEffect = RenderEffect.createRuntimeShaderEffect(program, "content").asComposeRenderEffect()
            out.record(Density(1f), LayoutDirection.Ltr, size) { drawLayer(inner) }
            out.toImageBitmap()
            delay(30)
        }
    } finally {
        context.releaseGraphicsLayer(inner)
        context.releaseGraphicsLayer(out)
    }
}

/** Draws one piece of glass: it collects what is behind it into a layer and runs the shader on that. */
internal class GlassPainter(private val context: GraphicsContext) {
    private val input = context.createGraphicsLayer()
    private val paint = Paint()
    private var level: GlassLevel? = null
    private fun lookAt(at: GlassLevel, area: Rect) {
        if (level !== at) level?.forget(this)
        level = at
        at.look(this, area)
    }
    fun release() { level?.forget(this); context.releaseGraphicsLayer(input) }

    /**
     * `at`: where the glass's own (0, 0) is in the scene, px. `area`: what the shader may draw on, dp.
     * `over` is drawn on top of the page before the glass sees it, `second` in place of the frost.
     */
    @RequiresApi(33)
    private fun DrawScope.run(
        level: GlassLevel, at: Offset, area: Rect, program: RuntimeShader, frost: Float = 0f, reach: Rect = area,
        over: (DrawScope.() -> Unit)? = null, second: (DrawScope.() -> Unit)? = null, set: RuntimeShader.() -> Unit,
    ) {
        val d = density
        // On whole pixels of the screen, so that nothing is blurred by drawing it twice.
        val left = floor(at.x + area.left * d) - at.x
        val top = floor(at.y + area.top * d) - at.y
        val w = ceil(area.width * d) + 1
        val h = ceil(area.height * d) + 1
        // Scrolled out of sight: nothing to do.
        if (at.x + left + w < 0 || at.y + top + h < 0 || at.x + left > level.size.width || at.y + top > level.size.height) return
        val fx = floor(at.x / d + reach.left - 40)
        val fy = floor(at.y / d + reach.top - 40)
        val fw = if (frost > 0) ceil(reach.width + 80) else 0f
        val fh = if (frost > 0) ceil(reach.height + 80) else 0f
        lookAt(level, Rect(minOf(at.x + left, fx * d), minOf(at.y + top, fy * d), maxOf(at.x + left + w, (fx + fw) * d), maxOf(at.y + top + h, (fy + fh) * d)))
        val full = if (second != null) h * 2 + 2 else h + 2 + fh
        input.capture(this, IntSize(max(w, fw).toInt(), full.toInt())) {
            clipRect(0f, 0f, w, h) {
                translate(-at.x - left, -at.y - top) { drawLayer(level.sharp) }
                if (over != null) translate(-left, -top) { over() }
            }
            if (second != null) clipRect(0f, h + 2, w, full) { translate(-left, h + 2 - top) { second() } }
            else if (frost > 0) {
                val blurred = level.frost(this, frost)
                clipRect(0f, h + 2, fw, full) { translate(-fx, h + 2 - fy) { drawLayer(blurred) } }
            }
        }
        program.setFloatUniform("uOrigin", left / d, top / d)
        program.setFloatUniform("uSize", w, h)
        program.setFloatUniform("uDensity", d)
        program.setFloatUniform("uSeen", (-at.x + 0.5f) / d, (-at.y + 0.5f) / d, (level.size.width - at.x - 0.5f) / d, (level.size.height - at.y - 0.5f) / d)
        if (second == null && program !== Programs.thumb) {
            program.setFloatUniform("uFrostAt", fx - at.x / d, fy - at.y / d)
            program.setFloatUniform("uFrostSize", fw, fh)
        }
        program.set()
        input.renderEffect = RenderEffect.createRuntimeShaderEffect(program, "content").asComposeRenderEffect()
        translate(left, top) { drawLayer(input) }
    }

    fun DrawScope.drawSurface(level: GlassLevel, at: Offset, s: Surface) {
        val shown = s.pieces.filter { it.alpha > 0.003f && it.box.width > 0.5 && it.box.height > 0.5 }
        if (shown.isEmpty() || level.size == IntSize.Zero) return
        if (!glassSupported) return drawPlain(level, at, s, shown)
        val k = s.look
        var bounds = shown.first().box.rect()
        for (p in shown) { val r = p.box.rect(); bounds = Rect(minOf(bounds.left, r.left), minOf(bounds.top, r.top), maxOf(bounds.right, r.right), maxOf(bounds.bottom, r.bottom)) }
        s.tip?.let { bounds = Rect(bounds.left, minOf(bounds.top, it[1] - it[3]), bounds.right, maxOf(bounds.bottom, it[1] + it[3])) }
        val pad = 2.5f * k.shadowSoft + 3
        val area = Rect(bounds.left - pad, bounds.top - max(3f, pad - k.shadowY), bounds.right + pad, bounds.bottom + pad + k.shadowY)
        val still = level.still(k.frost)
        val (program, n) = shown.size.coerceAtMost(8).let { if (still != null) Programs.still(it) else Programs.body(it) }
        val set: RuntimeShader.() -> Unit = {
            val boxes = FloatArray(4 * n)
            val forms = FloatArray(4 * n)
            shown.take(n).forEachIndexed { i, p ->
                boxes[4 * i] = p.box.cx.toFloat(); boxes[4 * i + 1] = p.box.cy.toFloat()
                boxes[4 * i + 2] = (p.box.width / 2).toFloat(); boxes[4 * i + 3] = (p.box.height / 2).toFloat()
                forms[4 * i] = p.top; forms[4 * i + 1] = p.bottom; forms[4 * i + 2] = p.merge; forms[4 * i + 3] = p.alpha
            }
            setFloatUniform("uBox", boxes)
            setFloatUniform("uForm", forms)
            setFloatUniform("uTip", s.tip ?: FloatArray(4))
            setFloatUniform("uDark", if (s.dark) 1f else 0f)
            setFloatUniform("uOptics", k.bezel, k.pull, k.crisp)
            setFloatUniform("uFace", k.lift, k.gain, k.bend, k.color)
            setFloatUniform("uLighting", k.shine, k.sheen, k.hairline, k.cap)
            setFloatUniform("uMix", k.sharp, k.lighten, k.veil, k.spread)
            setFloatUniform("uParams", k.beside, k.dim, k.shadow, s.solid)
            setFloatUniform("uShadow", k.shadowY, k.shadowSoft)
            setFloatUniform("uTint", s.tint.red, s.tint.green, s.tint.blue, s.tint.alpha)
            setFloatUniform("uGlow", s.glowX, s.glowY, s.light, 0f)
            val pill = s.pill
            setFloatUniform("uPill", pill?.cx?.toFloat() ?: 0f, pill?.cy?.toFloat() ?: 0f, ((pill?.width ?: 2.0) / 2).toFloat(), ((pill?.height ?: 2.0) / 2).toFloat())
            setFloatUniform("uPillAlpha", if (pill == null) 0f else s.pillAlpha)
        }
        if (still != null) direct(level, at, area, program, still, set) else run(level, at, area, program, k.frost, bounds, set = set)
    }

    /** One step, straight onto the screen: nothing is copied first. */
    @RequiresApi(33)
    private fun DrawScope.direct(level: GlassLevel, at: Offset, area: Rect, program: RuntimeShader, still: Pair<BitmapShader, BitmapShader?>, set: RuntimeShader.() -> Unit) {
        val d = density
        val left = floor(at.x + area.left * d) - at.x
        val top = floor(at.y + area.top * d) - at.y
        val right = ceil(at.x + area.right * d) - at.x
        val bottom = ceil(at.y + area.bottom * d) - at.y
        val w = level.size.width
        val h = level.size.height
        if (at.x + right < 0 || at.y + bottom < 0 || at.x + left > w || at.y + top > h) return
        program.setInputShader("content", still.first)
        program.setInputShader("frosted", still.second ?: still.first)
        program.setFloatUniform("uOrigin", -at.x / d, -at.y / d)
        program.setFloatUniform("uDensity", d)
        program.setFloatUniform("uSeen", (-at.x + 0.5f) / d, (-at.y + 0.5f) / d, (w - at.x - 0.5f) / d, (h - at.y - 0.5f) / d)
        program.setFloatUniform("uFrostAt", -at.x / d, -at.y / d)
        program.setFloatUniform("uFrostSize", if (still.second == null) 0f else w / d, if (still.second == null) 0f else h / d)
        program.set()
        paint.shader = program
        drawContext.canvas.nativeCanvas.drawRect(left, top, right, bottom, paint)
    }

    /** `kind`: 0 slider, 1 switch, 2 segmented. */
    fun DrawScope.drawThumb(level: GlassLevel, at: Offset, box: Box, lift: Float, kind: Int, dark: Boolean, over: DrawScope.() -> Unit) {
        if (!glassSupported || lift <= 0.002f || level.size == IntSize.Zero) return
        val r = box.rect()
        run(level, at, Rect(r.left - 14, r.top - 10, r.right + 14, r.bottom + 22), Programs.thumb, over = over) {
            setFloatUniform("uBox0", box.cx.toFloat(), box.cy.toFloat(), (box.width / 2).toFloat(), (box.height / 2).toFloat())
            setFloatUniform("uLift", lift)
            setFloatUniform("uAlpha", if (kind == 2) (4 * lift).coerceAtMost(1f) else lift)
            setFloatUniform("uKind", kind.toFloat())
            setFloatUniform("uDark", if (dark) 1f else 0f)
            setFloatUniform("uMagnify", 1f)
        }
    }

    fun DrawScope.drawBubble(
        level: GlassLevel, at: Offset, box: Box, lift: Float, expansion: Float, magnify: Float, dark: Boolean,
        bar: DrawScope.() -> Unit, labels: DrawScope.() -> Unit,
    ) {
        if (!glassSupported || lift <= 0.002f || level.size == IntSize.Zero) return
        val r = box.rect()
        run(level, at, Rect(r.left - 14, r.top - 10, r.right + 14, r.bottom + 22), Programs.bubble, over = bar, second = labels) {
            setFloatUniform("uBox0", box.cx.toFloat(), box.cy.toFloat(), (box.width / 2).toFloat(), (box.height / 2).toFloat())
            setFloatUniform("uLift", lift)
            setFloatUniform("uExpansion", expansion.coerceAtLeast(0f))
            setFloatUniform("uAlpha", (4 * lift).coerceAtMost(1f))
            setFloatUniform("uMagnify", magnify)
            setFloatUniform("uDark", if (dark) 1f else 0f)
        }
    }

    /** Before Android 13: a blurred (or plain) panel with the same shape, color and place. */
    private fun DrawScope.drawPlain(level: GlassLevel, at: Offset, s: Surface, shown: List<Piece>) {
        val d = density
        val path = Path()
        for (p in shown) {
            val t = CornerRadius(minOf(p.top.toDouble(), p.box.width / 2, p.box.height / 2).toFloat() * d)
            val b = CornerRadius(minOf(p.bottom.toDouble(), p.box.width / 2, p.box.height / 2).toFloat() * d)
            val r = p.box.rect()
            path.addRoundRect(RoundRect(Rect(r.left * d, r.top * d, r.right * d, r.bottom * d), t, t, b, b))
        }
        val base = if (s.dark) Color(0xFF1C1C1E) else Color.White
        if (blurSupported && s.look.frost > 0) clipPath(path) {
            lookAt(level, Rect(at.x, at.y, at.x + size.width, at.y + size.height).inflate(400 * d))
            translate(-at.x, -at.y) { scale(d, Offset.Zero) { drawLayer(level.frost(this, s.look.frost)) } }
        }
        drawPath(path, base.copy(alpha = if (blurSupported) 0.6f else 0.86f))
        if (s.tint.alpha > 0) drawPath(path, s.tint)
        s.pill?.let { drawRoundRect((if (s.dark) Color.White else Color.Black).copy(alpha = 0.09f * s.pillAlpha), Offset(it.x.toFloat() * d, it.y.toFloat() * d), androidx.compose.ui.geometry.Size(it.width.toFloat() * d, it.height.toFloat() * d), CornerRadius(it.height.toFloat() * d / 2)) }
        drawPath(path, Color.White.copy(alpha = if (s.dark) 0.14f else 0.5f), style = Stroke(d * 0.7f))
        if (s.light > 0) drawPath(path, Color.White.copy(alpha = 0.18f * s.light))
        if (s.solid > 0) drawPath(path, base.copy(alpha = s.solid))
    }
}

internal fun Box.rect() = Rect(x.toFloat(), y.toFloat(), (x + width).toFloat(), (y + height).toFloat())

@Composable
internal fun rememberGlassPainter(): GlassPainter {
    val context = LocalGraphicsContext.current
    val painter = remember(context) { GlassPainter(context) }
    DisposableEffect(painter) { onDispose { painter.release() } }
    return painter
}
