package liquidui.glass

import kotlin.math.roundToInt
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.platform.LocalGraphicsContext
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.max
import kotlin.math.min
import liquidui.glass.motion.Box as Shape
import liquidui.glass.motion.MorphMachine
import liquidui.glass.motion.PressMachine
import liquidui.glass.motion.Spring
import liquidui.glass.motion.SpringSpec

/** Remembers where a trigger is, and whether what it opens is open. */
@Stable
class GlassPopupState {
    var open by mutableStateOf(false)
    internal var showing by mutableStateOf(false)
    internal var coordinates: LayoutCoordinates? = null
    /** The scene it opens in, which needn't begin at the window's corner. */
    internal var level: GlassLevel? = null
    internal var trigger by mutableStateOf(Rect.Zero)
    /** The button hides while its glass is part of the panel. */
    internal var hidden by mutableStateOf(false)
    /** What the button says. It leaves and comes back with the button's glass. */
    internal var face: (@Composable () -> Unit)? = null
    fun show() { measure(); open = true }
    fun hide() { open = false }
    internal fun measure() { coordinates?.takeIf { it.isAttached }?.let { c ->
        val scene = level?.root?.takeIf { it.isAttached }
        trigger = scene?.localBoundingBoxOf(c) ?: c.boundsInRoot()
    } }
}
@Composable fun rememberGlassPopup() = remember { GlassPopupState() }

/** Marks what a pop-up grows out of. */
fun Modifier.glassAnchor(state: GlassPopupState) = onGloballyPositioned { state.coordinates = it; if (state.open) state.measure() }.graphicsLayer { alpha = if (state.hidden) 0f else 1f }

/** Where a panel opens, and how. */
internal enum class Growth {
    /** Over its button, which turns into it. */
    Menu,
    /** Beside its button with a tip, above it wherever it fits. */
    Popover,
    /** Under its button, without a tip. */
    Drop,
    /** Over a spot, only fading in. */
    Strip,
    /** Beside what was held, while the rest of the page dims. */
    Context,
}

/** A panel that grows out of its trigger and goes back into it, placed as an iPhone places it. */
@Composable
internal fun GrowingPanel(
    state: GlassPopupState, width: Dp?, radius: Dp, growth: Growth, align: Alignment.Horizontal? = null,
    held: GraphicsLayer? = null, heldScale: () -> Float = { 1f }, content: @Composable () -> Unit,
) {
    val machine = remember { MorphMachine(quick = growth == Growth.Popover) }
    val runner = rememberRunner(machine, over = true)
    val melts = growth == Growth.Menu
    val popover = !melts && growth != Growth.Context
    val here = LocalGlassLevel.current
    SideEffect { state.level = here }
    LaunchedEffect(state.open) {
        if (state.open) { if (!state.showing) state.measure(); state.showing = true }
        if (state.showing) { machine.aim(state.open); runner.wake() }
    }
    GlassOverlay(state.showing, fades = growth == Growth.Popover && state.open) {
        val style = LocalGlassStyle.current
        val level = LocalGlassLevel.current
        val painter = rememberGlassPainter()
        val spot = remember { Spot() }
        val insets = WindowInsets.safeDrawing
        val density = LocalDensity.current
        BackHandler(state.open) { state.hide() }
        LaunchedEffect(Unit) {
            snapshotFlow { runner.frame }.collect {
                state.hidden = (melts || growth == Growth.Context) && machine.frameStarted
                if (machine.closed) { state.hidden = false; state.showing = false }
            }
        }
        DisposableEffect(Unit) { onDispose { state.hidden = false } }
        if (state.open) Box(Modifier.fillMaxSize().pointerInput(Unit) { follow(true, { state.hide(); true }, {}, {}) })
        var panel by remember { mutableStateOf(Rect.Zero) }
        var below by remember { mutableStateOf(true) }
        // The held thing stays bright, so the menu grows from a point at its edge.
        fun seed(d: Float): Shape {
            val t = state.trigger.box(d)
            if (growth != Growth.Context) return t
            val p = panel.box(d)
            return Shape.centered(p.cx, if (below) t.y + t.height else t.y, 30.0, 30.0)
        }
        fun MorphMachine.at(d: Float): MorphMachine.Frame {
            val p = panel.box(d)
            val f = frame(p, seed(d), min(radius.value.toDouble(), p.height / 2), below, popover)
            return if (growth != Growth.Strip) f else MorphMachine.Frame(p, min(radius.value.toDouble(), p.height / 2), f.button, 0.0, 0.0, f.grown.coerceIn(0.0, 1.0), f.grown)
        }
        Layout(
            content = {
                Box(Modifier.graphicsLayer {
                    runner.frame
                    if (panel.isEmpty) { alpha = 0f; return@graphicsLayer }
                    val f = machine.at(density.density)
                    alpha = f.contentAlpha.toFloat()
                    if (growth != Growth.Strip) {
                        translationX = ((f.panel.cx - panel.center.x / this.density) * this.density).toFloat()
                        translationY = ((f.panel.y - panel.top / this.density) * this.density).toFloat()
                        scaleX = (f.panel.width * this.density / panel.width).toFloat(); scaleY = scaleX
                        transformOrigin = androidx.compose.ui.graphics.TransformOrigin(0.5f, 0f)
                    }
                }) { content() }
                state.face?.let { face ->
                    Box(Modifier.graphicsLayer {
                        runner.frame
                        if (panel.isEmpty || !melts) { alpha = 0f; return@graphicsLayer }
                        val f = machine.at(this.density)
                        alpha = ((f.buttonAlpha - 0.55) / 0.4).coerceIn(0.0, 1.0).toFloat()
                        translationX = (f.button.cx * this.density).toFloat() - state.trigger.center.x
                        translationY = (f.button.cy * this.density).toFloat() - state.trigger.center.y
                        scaleX = (f.button.width * this.density / state.trigger.width).toFloat(); scaleY = scaleX
                    }.clearAndSetSemantics {}, Alignment.Center) { face() }
                }
            },
            modifier = Modifier.fillMaxSize().track(level, spot).drawBehind {
                runner.frame
                if (level == null || spot.at == Offset.Unspecified || panel.isEmpty) return@drawBehind
                val f = machine.at(this.density)
                val dim = if (growth == Growth.Context) f.grown.coerceIn(0.0, 1.0).toFloat() else 0f
                if (dim > 0) drawRect(Color.Black.copy(alpha = (if (style.dark) 0.48f else 0.2f) * dim))
                if (held != null) translate(state.trigger.left, state.trigger.top) { scale(heldScale(), Offset(held.size.width / 2f, held.size.height / 2f)) { drawLayer(held) } }
                val kind = when (growth) { Growth.Menu -> GlassKind.Menu; Growth.Context -> GlassKind.Alert; Growth.Strip -> GlassKind.Control; else -> GlassKind.Popover }
                val look = resolveLook(GlassMaterial.Regular, kind, style.dark, panel.width / this.density, panel.height / this.density, style.tintAmount)
                val pieces = buildList {
                    add(Piece(f.panel, f.corner.toFloat(), alpha = when (growth) { Growth.Strip -> f.contentAlpha.toFloat(); Growth.Popover -> machine.solid.toFloat(); else -> 1f }))
                    if (melts && f.buttonAlpha > 0.02) add(Piece(f.button, (f.button.height / 2).toFloat(), merge = f.merge.toFloat(), alpha = f.buttonAlpha.toFloat()))
                }
                val tip = if (growth == Growth.Popover && f.grown > 0.3) {
                    val reach = 13f * ((f.grown - 0.3) / 0.7).coerceIn(0.0, 1.0).toFloat()
                    val first = (f.panel.x + f.corner * 0.7 + 13).toFloat()
                    val x = (state.trigger.center.x / this.density).coerceIn(first, max(first, (f.panel.x + f.panel.width - f.corner * 0.7 - 13).toFloat()))
                    floatArrayOf(x, (if (below) f.panel.y + 2 else f.panel.y + f.panel.height - 2).toFloat(), if (below) -1f else 1f, reach + 3.3f)
                } else null
                with(painter) { drawSurface(level, spot.at, Surface(pieces, look, style.dark, tip = tip)) }
            },
        ) { measurables, c ->
            val d = this.density
            val t = state.trigger
            val limit = min((width?.roundToPx() ?: Int.MAX_VALUE), c.maxWidth - 16.dp.roundToPx())
            // A menu keeps further from the screen's sides than it has to.
            val edge = if (melts && width != null) (c.maxWidth - limit) / 2f else 8 * d
            val side = if (melts) edge.coerceIn(8 * d, 27 * d) else 8 * d
            val top = insets.getTop(this) + 8 * d
            val bottom = c.maxHeight - insets.getBottom(this) - 8 * d
            val gap = when (growth) { Growth.Menu -> 0f; Growth.Popover -> 13 * d; Growth.Drop -> 9 * d; Growth.Strip -> 16 * d; Growth.Context -> 17 * d }
            val roomBelow = if (melts) bottom - t.top else bottom - t.bottom - gap
            val roomAbove = if (melts) t.bottom - top else t.top - gap - top
            val placeable = measurables.first().measure(Constraints(minWidth = if (width == null) 0 else limit, maxWidth = limit, maxHeight = max(roomBelow, roomAbove).toInt().coerceAtLeast((120 * d).toInt())))
            val upFirst = growth == Growth.Popover || growth == Growth.Strip
            below = if (upFirst) placeable.height > roomAbove && roomBelow > roomAbove || roomAbove < placeable.height && placeable.height <= roomBelow
                else placeable.height <= roomBelow || roomBelow >= roomAbove
            val w = placeable.width
            val aside = t.center.x - c.maxWidth / 2f
            val lined = align ?: if (melts) (if (aside > 20 * d) Alignment.End else if (aside < -20 * d) Alignment.Start else Alignment.CenterHorizontally) else Alignment.CenterHorizontally
            val x = when (lined) { Alignment.Start -> t.left; Alignment.End -> t.right - w; else -> t.center.x - w / 2 }
                .coerceIn(side, max(side, c.maxWidth - side - w))
            val y = if (melts) (if (below) t.top else t.bottom - placeable.height) else if (below) t.bottom + gap else t.top - gap - placeable.height
            val r = Rect(x, y, x + w, y + placeable.height)
            if (r != panel) panel = r
            val face = measurables.getOrNull(1)?.measure(Constraints.fixed(t.width.roundToInt(), t.height.roundToInt()))
            layout(c.maxWidth, c.maxHeight) { placeable.place(x.toInt(), y.toInt()); face?.place(t.left.roundToInt(), t.top.roundToInt()) }
        }
    }
}
private fun Rect.box(d: Float) = Shape((left / d).toDouble(), (top / d).toDouble(), (width / d).toDouble(), (height / d).toDouble())

/** What goes inside a menu. */
class GlassMenuScope internal constructor(column: ColumnScope, internal val state: GlassPopupState) : ColumnScope by column {
    @Composable
    fun Item(text: String, onClick: () -> Unit, icon: GlassIcon? = null, subtitle: String? = null, destructive: Boolean = false, enabled: Boolean = true, checked: Boolean? = null, keepOpen: Boolean = false) {
        val style = LocalGlassStyle.current
        val color = if (destructive) (if (style.dark) Color(0xFFFF898D) else Color(0xFFF83337)) else style.label
        val press = remember { PressMachine(0.0, 1.0) }
        val runner = rememberRunner(press)
        val feel = tick()
        Row(
            Modifier.fillMaxWidth().heightIn(min = 42.dp).semantics(true) { if (checked != null) this.selected = checked }
                .pressable(press, runner, enabled) { if (state.open) { feel(); onClick(); if (!keepOpen) state.hide() } }
                .drawBehind { runner.frame; val a = 0.11f * press.light.toFloat(); if (a > 0.003f) drawRoundRect(style.label.copy(alpha = a), cornerRadius = CornerRadius(min(size.height / 2, 21.dp.toPx()))) }
                .alpha(if (enabled) 1f else 0.35f).padding(start = if (checked != null) 10.dp else 18.dp, end = 12.dp, top = 5.dp, bottom = 5.dp),
            Arrangement.spacedBy(10.dp), Alignment.CenterVertically,
        ) {
            if (checked != null) Box(Modifier.width(16.dp)) { if (checked) GlassIconView(GlassIcon.Check, size = 15.dp, color = color) }
            Column(Modifier.weight(1f)) {
                GlassText(text, color = color, maxLines = 1)
                if (subtitle != null) GlassText(subtitle, Modifier.alpha(if (style.dark) 0.6f else 0.46f), 13.sp, maxLines = 1)
            }
            if (icon != null) GlassIconView(icon, size = 20.dp, color = color)
        }
    }
    @Composable
    fun Separator() { val style = LocalGlassStyle.current; Box(Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 9.dp).height(1.dp).drawBehind { drawRect(style.label.copy(alpha = 0.12f)) }) }

    /** A row of up to four actions side by side. */
    @Composable
    fun Actions(content: @Composable GlassMenuActionsScope.() -> Unit) = Row(Modifier.fillMaxWidth()) { GlassMenuActionsScope(this, this@GlassMenuScope.state).content() }

    /** More items under one row, which unfolds in place. */
    @Composable
    fun Submenu(text: String, icon: GlassIcon? = null, content: @Composable GlassMenuScope.() -> Unit) {
        var open by remember { mutableStateOf(false) }
        Item(text, { open = !open }, icon = if (open) GlassIcon.Down else icon ?: GlassIcon.Forward, keepOpen = true)
        Unfolding(open) { Column(Modifier.padding(start = 12.dp)) { GlassMenuScope(this, this@GlassMenuScope.state).content() } }
    }
}
class GlassMenuActionsScope internal constructor(row: RowScope, private val state: GlassPopupState) : RowScope by row {
    @Composable
    fun Action(text: String, icon: GlassIcon, onClick: () -> Unit) {
        val style = LocalGlassStyle.current
        val press = remember { PressMachine(0.0, 1.0) }
        val runner = rememberRunner(press)
        Column(
            Modifier.weight(1f).height(56.dp).semantics(true) {}.pressable(press, runner, true) { if (state.open) { onClick(); state.hide() } }
                .drawBehind { runner.frame; val a = 0.11f * press.light.toFloat(); if (a > 0.003f) drawRoundRect(style.label.copy(alpha = a), cornerRadius = CornerRadius(18.dp.toPx())) },
            Arrangement.spacedBy(4.dp, Alignment.CenterVertically), Alignment.CenterHorizontally,
        ) { GlassIconView(icon, size = 20.dp); GlassText(text, size = 13.sp, maxLines = 1) }
    }
}

/** Opens and closes a part of a column on a spring. */
@Composable
internal fun Unfolding(open: Boolean, content: @Composable () -> Unit) {
    val at = remember { Spring(if (open) 1.0 else 0.0) }
    val machine = remember { object : liquidui.glass.motion.Machine { override fun advance(dt: Double, now: Double) = at.step(dt) } }
    val runner = rememberRunner(machine)
    LaunchedEffect(open) { at.animate(if (open) 1.0 else 0.0, SpringSpec(0.35, 1.0)); runner.wake() }
    val shown by remember { derivedStateOf { runner.frame; at.value > 0.001 } }
    if (shown || open) Layout({ Box(Modifier.graphicsLayer { runner.frame; alpha = at.value.toFloat().coerceIn(0f, 1f) }) { content() } }) { m, c ->
        runner.frame
        val p = m.first().measure(c.copy(minHeight = 0))
        layout(p.width, (p.height * at.value.coerceIn(0.0, 1.2)).toInt()) { p.place(0, 0) }
    }
}

/** The menu of any trigger marked with [glassAnchor]. */
@Composable
fun GlassMenu(state: GlassPopupState, width: Dp = 250.dp, align: Alignment.Horizontal? = null, content: @Composable GlassMenuScope.() -> Unit) =
    GrowingPanel(state, width, 32.dp, Growth.Menu, align) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(10.dp)) { GlassMenuScope(this, state).content() }
    }

/** A button that opens a menu. */
@Composable
fun GlassMenuButton(text: String, modifier: Modifier = Modifier, width: Dp = 250.dp, enabled: Boolean = true, content: @Composable GlassMenuScope.() -> Unit) {
    val state = rememberGlassPopup()
    state.face = { GlassText(text, maxLines = 1) }
    GlassButton(text, { state.show() }, modifier.glassAnchor(state), enabled = enabled)
    GlassMenu(state, width, content = content)
}

/** Hold anything to open a menu about it. */
@Composable
fun GlassContextMenu(modifier: Modifier = Modifier, width: Dp = 250.dp, menu: @Composable GlassMenuScope.() -> Unit, content: @Composable BoxScope.() -> Unit) {
    val state = rememberGlassPopup()
    val feel = tick()
    val lift = remember { Spring(1.0) }
    val context = LocalGraphicsContext.current
    val layer = remember { context.createGraphicsLayer() }
    DisposableEffect(Unit) { onDispose { context.releaseGraphicsLayer(layer) } }
    val runner = rememberRunner(remember { object : liquidui.glass.motion.Machine { override fun advance(dt: Double, now: Double) = lift.step(dt) } })
    LaunchedEffect(state.open) { lift.animate(if (state.open) 1.04 else 1.0, SpringSpec(0.35, 0.75)); runner.wake() }
    Box(
        modifier.onGloballyPositioned { state.coordinates = it }
            .graphicsLayer { runner.frame; scaleX = lift.value.toFloat(); scaleY = scaleX; alpha = if (state.hidden) 0f else 1f }
            .drawWithContent { layer.record { this@drawWithContent.drawContent() }; drawLayer(layer) }
            .semantics { onLongClick { state.show(); true } }
            .pointerInput(Unit) { detectTapGestures(onLongPress = { feel(); state.show() }) },
        content = content,
    )
    GrowingPanel(state, width, 32.dp, Growth.Context, Alignment.Start, layer, { lift.value.toFloat() }) {
        Column(Modifier.verticalScroll(rememberScrollState()).padding(10.dp)) { GlassMenuScope(this, state).menu() }
    }
}

/** A small panel with a tip that points at its trigger. */
@Composable
fun GlassPopover(state: GlassPopupState, width: Dp = 260.dp, content: @Composable ColumnScope.() -> Unit) =
    GrowingPanel(state, width, 34.dp, Growth.Popover) { Column(Modifier.padding(20.dp), content = content) }

/** Pick one of many. */
@Composable
fun GlassSelect(options: List<String>, selected: Int, onSelect: (Int) -> Unit, label: String, modifier: Modifier = Modifier, enabled: Boolean = true) {
    val state = rememberGlassPopup()
    val face: @Composable () -> Unit = {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            GlassText(options.getOrElse(selected) { "" }, maxLines = 1)
            GlassIconView(GlassIcon.UpDown, size = 14.dp)
        }
    }
    state.face = face
    GlassButton({ state.show() }, modifier.glassAnchor(state).semantics { contentDescription = label; stateDescription = options.getOrElse(selected) { "" } }, enabled = enabled) {
        face()
    }
    GlassMenu(state) { options.forEachIndexed { i, o -> Item(o, { onSelect(i) }, checked = i == selected) } }
}

/** A main action with a menu of others beside it. */
@Composable
fun GlassSplitButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, menu: @Composable GlassMenuScope.() -> Unit) {
    val state = rememberGlassPopup()
    val style = LocalGlassStyle.current
    val press = remember { PressMachine() }
    val runner = rememberRunner(press)
    val more = remember { PressMachine() }
    // Drawn once as the button, and once, without touch, on the glass that melts back into it.
    val face: @Composable (Modifier, Modifier) -> Unit = { main, side ->
        CompositionLocalProvider(LocalGlassFade provides true) {
            Row(Modifier.height(44.dp), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.fillMaxHeight().then(main).padding(start = 18.dp, end = 14.dp), Alignment.Center) { GlassText(text, maxLines = 1) }
                Box(Modifier.width(1.dp).height(24.dp).drawBehind { drawRect(style.label.copy(alpha = 0.16f)) })
                Box(Modifier.fillMaxHeight().then(side).padding(start = 12.dp, end = 15.dp), Alignment.Center) { GlassIconView(GlassIcon.Down, size = 14.dp) }
            }
        }
    }
    state.face = { face(Modifier, Modifier) }
    Box(modifier.glassAnchor(state).pressedGlass(press, runner, Capsule, Capsule, null, GlassKind.Control, Color.Transparent)) {
        face(Modifier.pressable(press, runner, true, onClick), Modifier.semantics { contentDescription = "More" }.pressable(more, runner, true) { state.show() })
    }
    GlassMenu(state, content = menu)
}

/** Cut, Copy, Paste: a short strip over selected text. */
@Composable
fun GlassEditMenu(state: GlassPopupState, actions: List<Pair<String, () -> Unit>>) =
    GrowingPanel(state, null, 22.dp, Growth.Strip) {
        val style = LocalGlassStyle.current
        Row(Modifier.height(44.dp).padding(horizontal = 4.2.dp), verticalAlignment = Alignment.CenterVertically) {
            actions.forEachIndexed { i, (text, act) ->
                if (i > 0) Box(Modifier.width(1.dp).height(18.dp).drawBehind { drawRect(style.label.copy(alpha = 0.12f)) })
                val press = remember { PressMachine(0.0, 1.0) }
                val runner = rememberRunner(press)
                Box(Modifier.fillMaxHeight().pressable(press, runner, true) { if (state.open) { act(); state.hide() } }.graphicsLayer { runner.frame; alpha = 1 - 0.6f * press.light.toFloat() }.padding(horizontal = 16.3.dp), Alignment.Center) { GlassText(text, size = 15.sp, maxLines = 1) }
            }
        }
    }
