package liquidui.glass

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.*
import androidx.compose.runtime.snapshots.Snapshot
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import android.graphics.BitmapShader
import android.graphics.Shader
import androidx.compose.ui.graphics.BlurEffect
import androidx.compose.ui.graphics.asAndroidBitmap
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.update
import java.util.Collections
import java.util.WeakHashMap
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.GraphicsContext
import androidx.compose.ui.graphics.TileMode
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.ui.graphics.drawscope.ContentDrawScope
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.layer.CompositingStrategy
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.onPlaced
import androidx.compose.ui.platform.LocalGraphicsContext
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.LayoutDirection
import kotlin.math.ceil
import kotlin.math.max
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.drawscope.clipRect

/** Set before the first glass is drawn: `simple` uses the look for older phones everywhere, for example on a very slow one. */
object GlassSettings { var simple = false }

/** Real glass needs shaders (Android 13). Older phones get blurred or plain panels in the same places. */
val glassSupported: Boolean get() = Build.VERSION.SDK_INT >= 33 && !GlassSettings.simple
internal val blurSupported get() = Build.VERSION.SDK_INT >= 31

/** Which states belong to glass in motion, and the floor below that glass. */
internal object Movers {
    private val floors = Collections.synchronizedMap(WeakHashMap<Any, Int>())
    private val presses = Collections.synchronizedMap(WeakHashMap<Any, Unit>())
    fun note(state: Any, floor: Int, press: Boolean = false) { floors[state] = floor; if (press) presses[state] = Unit }
    /** A button springing back under a pop-up doesn't count for it either: nobody can see that through its blur. */
    fun above(state: Any, depth: Int) = (floors[state] ?: -1) >= depth || depth >= 2 && state in presses
}

/** What every piece of glass in a scene shares. */
@Immutable
class GlassStyle(
    val dark: Boolean,
    val material: GlassMaterial,
    /** Apple's own slider: 0 is clear, 1 is tinted. */
    val tintAmount: Float,
    /** Colors main buttons, selections and sliders. */
    val accent: Color,
    /** How far the page's colors have faded behind a popover, an alert or a sheet. Read it while drawing. */
    internal val faded: () -> Float = { 0f },
) {
    val label get() = GlassColors.label(dark)
    /** Apple's third label color, for names of buttons that rest. */
    internal val quiet get() = if (dark) Color(0x4DEBEBF5) else Color(0x4D3C3C43)
    internal val gray get() = if (dark) Color(0xFF929292) else Color(0xFF888888)
    /** An accent as it looks now. */
    internal fun live(color: Color) = faded().let { if (it <= 0f) color else lerp(color, gray, it) }
}

val LocalGlassStyle = staticCompositionLocalOf { GlassStyle(false, GlassMaterial.Regular, 0.5f, GlassColors.blue(false)) }
internal val LocalGlassLevel = compositionLocalOf<GlassLevel?> { null }
internal val LocalGlassHost = staticCompositionLocalOf<GlassHost> { error("Put glass inside a GlassScene") }

/**
 * One floor of the scene. Glass on the floor above shows this one and all below it, never itself.
 * `sharp` is that picture, and `frost` the same one blurred once for every piece of glass.
 */
internal class GlassLevel(private val context: GraphicsContext, val below: GlassLevel?, private val base: Color) {
    val depth: Int = if (below == null) 0 else below.depth + 1
    private val own = context.createGraphicsLayer()
    // Finished pictures, so that each piece of glass copies from them instead of drawing the page again.
    val sharp: GraphicsLayer = context.createGraphicsLayer().also { it.compositingStrategy = CompositingStrategy.Offscreen }
    private val settled = HashMap<Float, GraphicsLayer>()
    private val frosts = HashMap<Float, GraphicsLayer>()
    var root: LayoutCoordinates? = null
    var size by mutableStateOf(IntSize.Zero)

    /** Finished pictures of a page that stands still: itself, and its blur by strength. */
    private class Still(val sharp: BitmapShader, val frosts: Map<Float, BitmapShader>)
    private val kept = mutableStateOf<Still?>(null).also { Movers.note(it, Int.MAX_VALUE) }
    private var still by kept
    private val drawings = MutableStateFlow(0)

    /** The page and its blur as pictures, if it stands still and they are ready. */
    fun still(sigma: Float): Pair<BitmapShader, BitmapShader?>? {
        val s = still ?: return null
        if (sigma <= 0) return s.sharp to null
        return s.sharp to (s.frosts[sigma] ?: return null)
    }

    /**
     * Drops the pictures as soon as anything on this floor may have changed: any state of the app that
     * isn't the motion of glass above it. A page that scrolls redraws parts of itself without telling
     * its parent, so its own drawing isn't a sign to go by.
     */
    fun watch(): AutoCloseable {
        val handle = Snapshot.registerApplyObserver { changed, _ ->
            if (changed.any { !Movers.above(it, depth) }) { if (kept.value != null) kept.value = null; drawings.update { it + 1 } }
        }
        return AutoCloseable { handle.dispose() }
    }

    /** Takes those pictures whenever the page has stood still for a moment. */
    suspend fun keepStill(after: Long) = drawings.collectLatest {
        // Without glass above it there is nothing to take them for.
        if (it == 0 || !glassSupported || frosts.isEmpty()) return@collectLatest
        delay(after)
        copy(true)
        val sharpened = picture(sharp)
        // Every strength in use, and the ones a pop-up may soon need are made when they are.
        still = Still(sharpened, settled.toMap().mapValues { (_, layer) -> picture(layer) })
        copy(false)
        if (Build.VERSION.SDK_INT >= 33) warmUp(context, sharpened)
    }
    private suspend fun picture(layer: GraphicsLayer) = BitmapShader(layer.toImageBitmap().asAndroidBitmap(), Shader.TileMode.CLAMP, Shader.TileMode.CLAMP).also {
        if (Build.VERSION.SDK_INT >= 33) it.filterMode = BitmapShader.FILTER_MODE_LINEAR
    }

    /** This floor on top of those below it. Only a list of what to draw, not a picture. */
    private val whole = context.createGraphicsLayer()
    private var units: Density = Density(1f)
    private var direction = LayoutDirection.Ltr

    /** The parts that glass looks at, px. While the page moves, only those are copied. */
    private val seen = HashMap<Any, Rect>()
    fun look(who: Any, area: Rect) {
        val old = seen[who]
        if (old != null && old.left <= area.left && old.top <= area.top && old.right >= area.right && old.bottom >= area.bottom) return
        // One that moves gets some room, so that this isn't repeated on every frame.
        seen[who] = if (old == null) area else area.inflate(48 * units.density)
        copy(false)
    }
    fun forget(who: Any) { seen.remove(who) }

    private fun copy(everything: Boolean) {
        if (size == IntSize.Zero) return
        sharp.record(units, direction, size) {
            if (everything) return@record drawLayer(whole)
            var top = 0f
            var bottom = -1f
            fun strip() { if (bottom > top) clipRect(0f, top, size.width.toFloat(), bottom) { drawLayer(whole) } }
            for (r in seen.values.sortedBy { it.top }) {
                if (r.top > bottom) { strip(); top = r.top; bottom = r.bottom } else bottom = max(bottom, r.bottom)
            }
            strip()
        }
    }

    fun ContentDrawScope.drawLevel() {
        // Not observed: storing the pictures mustn't draw the page again.
        if (Snapshot.withoutReadObservation { still } != null) still = null
        drawings.value++
        val scope = this
        val all = IntSize(size.width.toInt(), size.height.toInt())
        units = Density(density, fontScale)
        direction = layoutDirection
        own.record(size = all) { scope.drawContent() }
        whole.capture(this, all) {
            if (below != null) drawLayer(below.whole) else drawRect(base)
            drawLayer(own)
        }
        if (this@GlassLevel.size != all) this@GlassLevel.size = all
        copy(false)
        for ((sigma, layer) in frosts) fill(layer, sigma, all)
        drawLayer(own)
    }

    private fun DrawScope.fill(layer: GraphicsLayer, sigma: Float, whole: IntSize) {
        // One pixel per dp is plenty under a blur, and a seventh of the work.
        val small = IntSize(ceil(whole.width / density).toInt(), ceil(whole.height / density).toInt())
        layer.capture(this, small) { scale(1 / density, Offset.Zero) { drawLayer(sharp) } }
        if (blurSupported && layer.renderEffect == null) {
            val radius = (sigma - 0.5f) / 0.57735f
            layer.renderEffect = BlurEffect(radius, radius, TileMode.Clamp)
        }
        val out = settled.getOrPut(sigma) { context.createGraphicsLayer().also { it.compositingStrategy = CompositingStrategy.Offscreen } }
        out.capture(this, small) { drawLayer(layer) }
    }

    /** The blurred picture, one pixel per dp. */
    fun frost(scope: DrawScope, sigma: Float): GraphicsLayer {
        if (sigma !in frosts) drawings.value++
        if (sigma !in frosts) frosts[sigma] = context.createGraphicsLayer().also { with(scope) { fill(it, sigma, this@GlassLevel.size) } }
        return settled.getValue(sigma)
    }

    fun release() {
        context.releaseGraphicsLayer(own)
        context.releaseGraphicsLayer(whole)
        context.releaseGraphicsLayer(sharp)
        frosts.values.forEach(context::releaseGraphicsLayer)
        settled.values.forEach(context::releaseGraphicsLayer)
        settled.clear()
        frosts.clear()
    }
}

@Composable
internal fun rememberGlassLevel(below: GlassLevel?): GlassLevel {
    val context = LocalGraphicsContext.current
    val base = if (LocalGlassStyle.current.dark) Color.Black else Color.White
    val level = remember(context, below, base) { GlassLevel(context, below, base) }
    DisposableEffect(level) { onDispose { level.release() } }
    return level
}

internal fun Modifier.glassLevel(level: GlassLevel) = this
    .onPlaced { level.root = it }
    // A list of its own, so that a moving bar doesn't draw the page under it again.
    .graphicsLayer { }
    .drawWithContent { with(level) { drawLevel() } }

/** Records into a layer from inside another drawing, which `record` alone can't. */
internal fun GraphicsLayer.capture(from: DrawScope, size: IntSize, block: DrawScope.() -> Unit) =
    record(Density(from.density, from.fontScale), from.layoutDirection, size, block)

/** What is open above the scene: menus, alerts, sheets, notifications. Each sees all below it. */
internal class GlassHost {
    var fading by mutableIntStateOf(0)
    class Entry(val key: Any, var content: @Composable BoxScope.() -> Unit)
    val entries = mutableStateListOf<Entry>()
    fun show(key: Any, content: @Composable BoxScope.() -> Unit) {
        val at = entries.indexOfFirst { it.key === key }
        if (at < 0) entries.add(Entry(key, content))
    }
    fun hide(key: Any) { entries.removeAll { it.key === key } }
}

/**
 * Put your whole screen in one of these. `background` is what glass bends: a photo, a color, or the page
 * itself. `content` goes above it and can hold glass. `bars` floats above both, so its glass also shows
 * what scrolls by in `content`.
 *
 * The background is taken to stand still, which makes glass in `content` nearly free. Set
 * `backgroundMoves` if something in it does: a video, an animation, a scrolling list.
 */
@Composable
fun GlassScene(
    modifier: Modifier = Modifier,
    dark: Boolean = isSystemInDarkTheme(),
    material: GlassMaterial = GlassMaterial.Regular,
    tintAmount: Float = 0.5f,
    accent: Color = GlassColors.blue(dark),
    backgroundMoves: Boolean = false,
    background: @Composable BoxScope.() -> Unit = {},
    bars: (@Composable BoxScope.() -> Unit)? = null,
    content: @Composable BoxScope.() -> Unit,
) {
    val host = remember { GlassHost() }
    val faded = animateFloatAsState(if (host.fading > 0) 1f else 0f, tween(140))
    val style = remember(dark, material, tintAmount, accent) { GlassStyle(dark, material, tintAmount, accent) { faded.value } }
    val above = remember(dark, material, tintAmount, accent) { GlassStyle(dark, material, tintAmount, accent) }
    CompositionLocalProvider(LocalGlassStyle provides style, LocalGlassHost provides host) {
        Box(modifier.fillMaxSize()) {
            val ground = rememberGlassLevel(null)
            Box(Modifier.fillMaxSize().glassLevel(ground), content = background)
            if (!backgroundMoves) LaunchedEffect(ground) { ground.keepStill(120) }
            val page = rememberGlassLevel(ground)
            Watched(page, backgroundMoves)
            CompositionLocalProvider(LocalGlassLevel provides ground) {
                Box(Modifier.fillMaxSize().glassLevel(page), content = content)
            }
            var top = page
            if (bars != null) {
                val over = rememberGlassLevel(page)
                Watched(over, backgroundMoves)
                CompositionLocalProvider(LocalGlassLevel provides page) {
                    Box(Modifier.fillMaxSize().glassLevel(over), content = bars)
                }
                top = over
            }
            for (entry in host.entries) key(entry.key) {
                val below = top
                val over = rememberGlassLevel(below)
                Watched(over, backgroundMoves)
                CompositionLocalProvider(LocalGlassLevel provides below, LocalGlassStyle provides above) {
                    Box(Modifier.fillMaxSize().glassLevel(over)) { entry.content(this) }
                }
                top = over
            }
        }
    }
}

/** Keeps pictures of a floor for the glass above it, while nothing on it moves. */
@Composable
private fun Watched(level: GlassLevel, moves: Boolean) {
    val after = if (level.depth >= 2) 20L else 40L
    if (moves) return
    DisposableEffect(level) { val watch = level.watch(); onDispose { watch.close() } }
    LaunchedEffect(level) { level.keepStill(after) }
}

/** Show `content` above everything while `visible`. */
@Composable
internal fun GlassOverlay(visible: Boolean, fades: Boolean = false, content: @Composable BoxScope.() -> Unit) {
    val host = LocalGlassHost.current
    val key = remember { Any() }
    val latest by rememberUpdatedState(content)
    DisposableEffect(visible) {
        if (visible) host.show(key) { latest() }
        onDispose { host.hide(key) }
    }
    if (fades) DisposableEffect(Unit) { host.fading++; onDispose { host.fading-- } }
}
