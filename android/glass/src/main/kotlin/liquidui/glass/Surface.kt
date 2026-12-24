package liquidui.glass

import kotlin.math.abs
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.PointerInputChange
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.disabled
import androidx.compose.ui.semantics.onClick
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.min
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import liquidui.glass.motion.Box as Shape
import liquidui.glass.motion.Machine
import liquidui.glass.motion.PressMachine

/** Rounds the ends fully. */
val Capsule: Dp = Dp.Infinity

internal fun nowMs() = System.nanoTime() / 1e6

/** Runs a machine on the screen's frames, only while it has somewhere to go. */
@Stable
internal class Runner(private val machine: Machine, floor: Int) {
    /** Read this wherever the machine's state is drawn. */
    private val count = mutableIntStateOf(0).also { Movers.note(it, floor, machine is PressMachine) }
    var frame by count; private set
    private val bell = Channel<Unit>(Channel.CONFLATED)
    fun wake() { bell.trySend(Unit) }
    suspend fun run() {
        for (ring in bell) {
            var last = Double.NaN
            do {
                val moving = withFrameNanos { t ->
                    val now = t / 1e6
                    val dt = if (last.isNaN()) 1.0 / 120 else ((now - last) / 1000).coerceIn(0.0, 0.05)
                    last = now
                    machine.advance(dt, now).also { frame++ }
                }
            } while (moving)
        }
    }
}

@Composable
internal fun rememberRunner(machine: Machine, over: Boolean = false): Runner {
    // What moves a pop-up draws nothing on the floors below it.
    val floor = if (over) Int.MAX_VALUE else LocalGlassLevel.current?.depth ?: 0
    val runner = remember(machine, floor) { Runner(machine, floor) }
    LaunchedEffect(runner) { runner.run() }
    return runner
}

/**
 * After a choice: if the app didn't take it, because it asks first or opens something else instead, the
 * control goes back to what the app says. An app that needs a moment to answer gets one.
 */
@Composable
internal fun recheck(back: () -> Unit): () -> Unit {
    val scope = rememberCoroutineScope()
    val latest by rememberUpdatedState(back)
    return remember { { scope.launch { delay(400); latest() } } }
}

/** Follows one finger. `onEnd` says whether it was lifted (rather than taken over by a scroll). */
internal suspend fun androidx.compose.ui.input.pointer.PointerInputScope.follow(
    /** Take the finger for itself, so that nothing around it scrolls. */
    own: Boolean,
    onDown: (Offset) -> Boolean, onMove: (Offset) -> Unit, onEnd: (Boolean) -> Unit,
    /** Take it only once it goes sideways, so that a page still scrolls when it is touched here. */
    sideways: Boolean = false,
) = awaitEachGesture {
    val down = awaitFirstDown(requireUnconsumed = true)
    if (!onDown(down.position)) return@awaitEachGesture
    var mine = own && !sideways
    if (mine) down.consume()
    var lifted = false
    try {
        while (true) {
            val change: PointerInputChange = awaitPointerEvent().changes.firstOrNull { it.id == down.id } ?: break
            if (!mine && change.isConsumed) break
            for (h in change.historical) onMove(h.position)
            onMove(change.position)
            if (sideways && !mine) {
                val by = change.position - down.position
                mine = abs(by.x) > 4 * density && abs(by.x) * 1.5f > abs(by.y)
            }
            if (mine) change.consume()
            if (!change.pressed) { lifted = true; change.consume(); break }
            // What is around it answers after it: if the page began to scroll, this was no press.
            if (!mine && awaitPointerEvent(PointerEventPass.Final).changes.any { it.id == down.id && it.isConsumed }) break
        }
    } finally { onEnd(lifted) }
}

/** Where a piece of glass is in the scene, for the shader to look behind it. */
@Stable
internal class Spot { var at by mutableStateOf(Offset.Unspecified) }

internal fun Modifier.track(level: GlassLevel?, spot: Spot) = onGloballyPositioned { c ->
    val root = level?.root
    if (root != null && root.isAttached) spot.at = root.localPositionOf(c, Offset.Zero)
}

/** Draws glass of this shape behind the element. `radius` can be [Capsule]. */
fun Modifier.glass(
    radius: Dp = Capsule,
    material: GlassMaterial? = null,
    kind: GlassKind = GlassKind.Control,
    tint: Color = Color.Transparent,
): Modifier = composed { pressedGlass(null, null, radius, radius, material, kind, tint) }

@Composable
internal fun Modifier.pressedGlass(
    press: PressMachine?, runner: Runner?, top: Dp, bottom: Dp, material: GlassMaterial?, kind: GlassKind, tint: Color,
): Modifier {
    val level = LocalGlassLevel.current
    val style = LocalGlassStyle.current
    val painter = rememberGlassPainter()
    val spot = remember { Spot() }
    return track(level, spot).drawBehind {
        if (level == null || spot.at == Offset.Unspecified) return@drawBehind
        runner?.frame
        val w = size.width / density
        val h = size.height / density
        val look = resolveLook(material ?: style.material, kind, style.dark, w, h, style.tintAmount)
        press?.size(w.toDouble(), h.toDouble())
        val body = press?.body ?: Shape(0.0, 0.0, w.toDouble(), h.toDouble())
        val grown = if (press == null) 1f else (min(body.width, body.height) / min(w, h)).toFloat()
        fun corner(r: Dp) = (if (r == Capsule) min(w, h) / 2 else min(r.value, min(w, h) / 2)) * grown
        with(painter) {
            drawSurface(level, spot.at, Surface(
                listOf(Piece(body, corner(top), corner(bottom))), look, style.dark, if (tint.alpha > 0) lerp(tint, if (style.dark) Color(143, 143, 143, 44) else Color(122, 122, 122, 40), style.faded()) else tint,
                press?.spotX?.toFloat() ?: 0f, press?.spotY?.toFloat() ?: 0f, press?.light?.toFloat() ?: 0f,
            ))
        }
    }
}

/** Moves labels along with pressed glass. */
internal fun Modifier.riding(press: PressMachine, runner: Runner) = graphicsLayer {
    runner.frame
    scaleX = press.scaleX.toFloat(); scaleY = press.scaleY.toFloat()
    translationX = (press.shiftX * density).toFloat(); translationY = (press.shiftY * density).toFloat()
}

/** Makes glass answer to a finger: it grows, stretches toward it and lights up. */
internal fun Modifier.pressable(press: PressMachine, runner: Runner, enabled: Boolean, onClick: () -> Unit) = composed {
    val click by rememberUpdatedState(onClick)
    pointerInput(enabled) {
        if (!enabled) return@pointerInput
        val d = density.toDouble()
        var last = Offset.Zero
        follow(own = false,
            onDown = { last = it; press.size(size.width / d, size.height / d); press.press(it.x / d, it.y / d); runner.wake(); true },
            onMove = { last = it; press.move(it.x / d, it.y / d); runner.wake() },
            onEnd = { lifted ->
                // As forgiving as Apple's: a finger may slide well off the button and still count.
                val near = last.x > -70 * d && last.y > -70 * d && last.x < size.width + 70 * d && last.y < size.height + 70 * d
                press.release(); runner.wake()
                if (lifted && near) click()
            })
    }.semantics { role = Role.Button; if (!enabled) disabled(); onClick { if (enabled) click(); enabled } }
}

/** Any panel, card or bar of glass. With `onClick` it answers to a finger. */
@Composable
fun GlassSurface(
    modifier: Modifier = Modifier,
    radius: Dp = 24.dp,
    material: GlassMaterial? = null,
    kind: GlassKind = GlassKind.Control,
    tint: Color = Color.Transparent,
    enabled: Boolean = true,
    onClick: (() -> Unit)? = null,
    alignment: Alignment = Alignment.TopStart,
    content: @Composable BoxScope.() -> Unit,
) {
    if (onClick == null) return Box(modifier.glass(radius, material, kind, tint), alignment, content = content)
    val press = remember { PressMachine() }
    val runner = rememberRunner(press)
    Box(modifier.pressable(press, runner, enabled, onClick = onClick).pressedGlass(press, runner, radius, radius, material, kind, tint).riding(press, runner), alignment, content = content)
}

/** Text in the scene's label color. */
@Composable
fun GlassText(
    text: String, modifier: Modifier = Modifier, size: TextUnit = 17.sp, weight: FontWeight = FontWeight.Normal,
    color: Color = LocalGlassLabel.current ?: LocalGlassStyle.current.label, maxLines: Int = Int.MAX_VALUE, align: TextAlign = TextAlign.Unspecified,
) {
    val fade = LocalGlassFade.current
    val style = LocalGlassStyle.current
    BasicText(text, modifier, TextStyle(fontSize = size, fontWeight = weight, textAlign = align, lineHeight = lineHeight(size), lineHeightStyle = LineHeightStyle(LineHeightStyle.Alignment.Center, LineHeightStyle.Trim.None)), maxLines = maxLines, overflow = TextOverflow.Ellipsis, color = { if (fade) lerp(color, style.quiet, style.faded()) else color })
}

/** Apple's line heights for its text sizes, so that panels come out as tall as on an iPhone. */
private fun lineHeight(size: TextUnit): TextUnit = if (!size.isSp) TextUnit.Unspecified else when (val s = size.value) {
    11f -> 13f; 12f -> 16f; 13f -> 18f; 15f -> 20f; 16f -> 21f; 17f -> 22f; 20f -> 25f; 22f -> 28f
    else -> s * 1.22f
}.sp

/** Names on buttons, which fade while a pop-up has the attention. */
internal val LocalGlassFade = staticCompositionLocalOf { false }

/** The color of labels and icons here, when it isn't the scene's own. */
val LocalGlassLabel = compositionLocalOf<Color?> { null }

internal val tick: @Composable () -> () -> Unit = {
    val haptic = LocalHapticFeedback.current
    remember(haptic) { { haptic.performHapticFeedback(HapticFeedbackType.SegmentFrequentTick) } }
}
