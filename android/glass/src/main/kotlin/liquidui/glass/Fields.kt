package liquidui.glass

import androidx.compose.foundation.gestures.snapping.rememberSnapFlingBehavior
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalDensity
import kotlinx.coroutines.flow.drop
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import java.time.LocalTime
import java.time.YearMonth
import java.time.format.DateTimeFormatter
import java.time.format.FormatStyle
import java.time.format.TextStyle as DayStyle
import java.time.temporal.WeekFields
import java.util.Locale
import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin
import liquidui.glass.motion.PressMachine

@Composable
private fun RowScope.Input(value: String, onChange: (String) -> Unit, hint: String, single: Boolean, action: ImeAction, onDone: () -> Unit) {
    val style = LocalGlassStyle.current
    BasicTextField(
        value, onChange, Modifier.weight(1f).semantics { contentDescription = hint }, singleLine = single, maxLines = if (single) 1 else 6,
        textStyle = TextStyle(style.label, 17.sp), cursorBrush = SolidColor(style.accent),
        keyboardOptions = KeyboardOptions(imeAction = action), keyboardActions = KeyboardActions(onAny = { onDone() }),
        decorationBox = { field -> Box(contentAlignment = Alignment.CenterStart) { if (value.isEmpty()) GlassText(hint, Modifier.alpha(0.55f), maxLines = 1); field() } },
    )
}

/** A search box of glass. */
@Composable
fun GlassSearchField(value: String, onValueChange: (String) -> Unit, modifier: Modifier = Modifier, hint: String = "Search", onSearch: () -> Unit = {}) {
    Row(modifier.fillMaxWidth().height(48.dp).glass().padding(start = 13.dp, end = 4.dp), Arrangement.spacedBy(7.5.dp), Alignment.CenterVertically) {
        GlassIconView(GlassIcon.Search, size = 20.dp)
        Input(value, onValueChange, hint, true, ImeAction.Search, onSearch)
        if (value.isNotEmpty()) {
            val press = remember { PressMachine(4.0) }
            Box(Modifier.size(40.dp).semantics { contentDescription = "Clear" }.pressable(press, rememberRunner(press), true) { onValueChange("") }.alpha(0.6f), Alignment.Center) { GlassIconView(GlassIcon.Close, size = 15.dp) }
        }
    }
}

/** A message box that grows with its text, and a send button that lights up once there is some. */
@Composable
fun GlassComposer(value: String, onValueChange: (String) -> Unit, onSend: () -> Unit, modifier: Modifier = Modifier, hint: String = "Message") {
    val style = LocalGlassStyle.current
    val ready = value.isNotBlank()
    Row(modifier.fillMaxWidth().heightIn(min = 48.dp).glass(24.dp).padding(start = 16.dp, end = 5.dp, top = 5.dp, bottom = 5.dp), Arrangement.spacedBy(8.dp), Alignment.Bottom) {
        Box(Modifier.weight(1f).heightIn(min = 38.dp), Alignment.CenterStart) { Row { Input(value, onValueChange, hint, false, ImeAction.Default) {} } }
        val press = remember { PressMachine(4.0) }
        val runner = rememberRunner(press)
        Box(
            Modifier.size(38.dp).semantics { contentDescription = "Send" }.pressable(press, runner, ready, onSend).riding(press, runner).alpha(if (ready) 1f else 0.35f)
                .drawBehind { drawCircle(style.accent) }, Alignment.Center,
        ) { GlassIconView(GlassIcon.Send, size = 18.dp, color = Color.White) }
    }
}

/** The flat button a date or a time stands on. */
@Composable
private fun ValueButton(text: String, label: String, state: GlassPopupState, modifier: Modifier) {
    val style = LocalGlassStyle.current
    val press = remember { PressMachine(0.0, 1.0) }
    val runner = rememberRunner(press)
    Box(
        modifier.height(36.dp).glassAnchor(state).semantics { contentDescription = label }.pressable(press, runner, true) { state.show() }
            .drawBehind { runner.frame; drawRoundRect(Color(118, 118, 128, if (style.dark) 61 else 31), cornerRadius = CornerRadius(size.height / 2)) }
            .graphicsLayer { runner.frame; alpha = 1 - 0.5f * press.light.toFloat() }.padding(horizontal = 13.dp), Alignment.Center,
    ) { GlassText(text, maxLines = 1, color = if (state.open) style.accent else style.label) }
}

/** A date, chosen from a month that opens under it. */
@Composable
fun GlassDatePicker(date: LocalDate, onDateChange: (LocalDate) -> Unit, label: String, modifier: Modifier = Modifier, min: LocalDate = LocalDate.MIN, max: LocalDate = LocalDate.MAX) {
    val state = rememberGlassPopup()
    val style = LocalGlassStyle.current
    val locale = Locale.getDefault()
    ValueButton(date.format(DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM)), label, state, modifier)
    GrowingPanel(state, 320.dp, 34.dp, Growth.Drop, Alignment.Start) {
        var month by remember { mutableStateOf(YearMonth.from(date)) }
        Column(Modifier.height(331.5.dp)) {
            Row(Modifier.fillMaxWidth().height(64.dp).padding(top = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                GlassText(month.month.getDisplayName(DayStyle.FULL_STANDALONE, locale).replaceFirstChar { it.uppercase(locale) } + " " + month.year, Modifier.weight(1f).padding(start = 21.7.dp), weight = FontWeight.SemiBold)
                Tap(GlassIcon.Back, "Previous month") { month = month.minusMonths(1) }
                Tap(GlassIcon.Forward, "Next month") { month = month.plusMonths(1) }
            }
            val first = WeekFields.of(locale).firstDayOfWeek
            Column(Modifier.padding(horizontal = 10.7.dp)) {
                Row(Modifier.height(22.dp), verticalAlignment = Alignment.Bottom) { for (i in 0L..6L) GlassText(first.plus(i).getDisplayName(DayStyle.SHORT, locale).uppercase(locale), Modifier.weight(1f).alpha(0.45f), 13.sp, FontWeight.SemiBold, maxLines = 1, align = TextAlign.Center) }
                val lead = (month.atDay(1).dayOfWeek.value - first.value + 7) % 7
                val weeks = (lead + month.lengthOfMonth() + 6) / 7
                for (week in 0 until weeks) Row(Modifier.height(if (weeks == 6) 38.dp else 45.7.dp), verticalAlignment = Alignment.CenterVertically) {
                    for (day in 0..6) {
                        val n = week * 7 + day - lead + 1
                        if (n !in 1..month.lengthOfMonth()) { Spacer(Modifier.weight(1f)); continue }
                        val d = month.atDay(n)
                        val on = d == date
                        val can = d in min..max
                        val press = remember(d) { PressMachine(4.0) }
                        Box(
                            Modifier.weight(1f).fillMaxHeight().semantics(true) { selected = on }.pressable(press, rememberRunner(press), can) { onDateChange(d) }
                                .drawBehind { if (on) drawCircle(style.accent, min(min(size.width, size.height) / 2, 21.3.dp.toPx())) }, Alignment.Center,
                        ) { GlassText("$n", Modifier.alpha(if (can) 1f else 0.3f), 20.sp, if (on) FontWeight.SemiBold else FontWeight.Normal, if (on) Color.White else if (d == LocalDate.now()) style.accent else style.label) }
                    }
                }
            }
        }
    }
}

@Composable
private fun Tap(icon: GlassIcon, label: String, onClick: () -> Unit) {
    val press = remember { PressMachine(4.0) }
    val runner = rememberRunner(press)
    Box(Modifier.size(45.dp, 44.dp).semantics { contentDescription = label }.pressable(press, runner, true, onClick).riding(press, runner), Alignment.Center) { GlassIconView(icon, size = 20.dp) }
}

/** A time, chosen on two wheels that open under it. */
@Composable
fun GlassTimePicker(time: LocalTime, onTimeChange: (LocalTime) -> Unit, label: String, modifier: Modifier = Modifier) {
    val state = rememberGlassPopup()
    val now by rememberUpdatedState(time)
    val style = LocalGlassStyle.current
    ValueButton(time.format(DateTimeFormatter.ofLocalizedTime(FormatStyle.SHORT)), label, state, modifier)
    GrowingPanel(state, 232.dp, 34.dp, Growth.Drop, Alignment.Start) {
        Row(
            Modifier.height(204.dp).padding(horizontal = 16.dp)
                .drawBehind { drawRoundRect(Color(118, 118, 128, if (style.dark) 77 else 46), Offset(0f, size.height / 2 - 17.dp.toPx()), androidx.compose.ui.geometry.Size(size.width, 34.dp.toPx()), CornerRadius(17.dp.toPx())) }
                .padding(horizontal = 22.dp),
        ) {
            GlassWheel(24, time.hour, { onTimeChange(now.withHour(it)) }, "Hour", Modifier.weight(1f)) { "%02d".format(it) }
            GlassWheel(60, time.minute, { onTimeChange(now.withMinute(it)) }, "Minute", Modifier.weight(1f)) { "%02d".format(it) }
        }
    }
}

private const val DRUM = 78f
private const val TURN = 0.42f

/** A drum of values that is flicked and settles on one. It goes round without an end. */
@Composable
fun GlassWheel(count: Int, selected: Int, onSelect: (Int) -> Unit, label: String, modifier: Modifier = Modifier, text: (Int) -> String) {
    val list = rememberLazyListState(count * 500 + selected)
    val pick by rememberUpdatedState(onSelect)
    val at by rememberUpdatedState(selected)
    val feel = tick()
    val row = DRUM * TURN
    fun LazyListState.place(px: Float) = firstVisibleItemIndex + firstVisibleItemScrollOffset / px
    val px = with(LocalDensity.current) { row.dp.toPx() }
    val middle by remember(px) { derivedStateOf { (list.place(px) + 0.5f).toInt() } }
    LaunchedEffect(count) { snapshotFlow { middle % count }.drop(1).collect { feel() } }
    // Chosen once it has settled, as on iPhone.
    var told by remember { mutableIntStateOf(selected) }
    LaunchedEffect(count) { snapshotFlow { if (list.isScrollInProgress) -1 else middle % count }.drop(1).collect { if (it >= 0 && it != at && it != told) { told = it; pick(it) } } }
    // Turns to a value the app sets, by the shorter way round.
    LaunchedEffect(selected, count) {
        val by = ((selected - middle) % count + count) % count
        told = selected
        if (by != 0 && !list.isScrollInProgress) list.animateScrollToItem((middle + if (by > count / 2) by - count else by).coerceAtLeast(0))
    }
    LazyColumn(
        modifier.fillMaxHeight().semantics { contentDescription = label; stateDescription = text(selected) },
        list, PaddingValues(vertical = (102 - row / 2).dp), flingBehavior = rememberSnapFlingBehavior(list),
    ) {
        items(count * 1000) { i ->
            Box(Modifier.fillMaxWidth().height(row.dp).graphicsLayer {
                val k = i - list.place(px)
                val a = (k * TURN).coerceIn(-1.5f, 1.5f)
                translationY = (sin(a) * DRUM - k * row) * density
                scaleY = cos(a).coerceAtLeast(0.01f)
                scaleX = 0.86f + 0.14f * cos(a)
                val far = kotlin.math.abs(k)
                alpha = if (far > 3.4f) 0f else if (far < 1) 1 - 0.55f * far else 0.45f * cos(a) / cos(TURN)
            }, Alignment.Center) { GlassText(text(i % count), size = 23.4.sp, maxLines = 1) }
        }
    }
}

/** A wheel of colors with a slider for brightness. */
@Composable
fun GlassColorPicker(color: Color, onColorChange: (Color) -> Unit, label: String, modifier: Modifier = Modifier, size: Dp = 220.dp) {
    val hsv = remember(color) { FloatArray(3).also { android.graphics.Color.RGBToHSV((color.red * 255).roundToInt(), (color.green * 255).roundToInt(), (color.blue * 255).roundToInt(), it) } }
    // Gray and black have no hue of their own: keep the last one.
    var hue by remember { mutableFloatStateOf(hsv[0]) }
    if (hsv[1] > 0.01f && hsv[2] > 0.01f) hue = hsv[0]
    // Nor has black a strength of color.
    var strength by remember { mutableFloatStateOf(hsv[1]) }
    if (hsv[2] > 0.01f) strength = hsv[1]
    val change by rememberUpdatedState(onColorChange)
    val value by rememberUpdatedState(hsv[2])
    Column(modifier.width(size), Arrangement.spacedBy(12.dp), Alignment.CenterHorizontally) {
        Box(Modifier.size(size).semantics { contentDescription = label }.pointerInput(Unit) {
            fun pick(p: Offset) {
                val c = this.size.width / 2f
                val x = p.x - c
                val y = p.y - c
                hue = ((atan2(y, x) * 180 / PI + 360) % 360).toFloat()
                change(Color.hsv(hue, min(1f, hypot(x, y) / c), value.coerceAtLeast(0.05f)))
            }
            follow(true, { pick(it); true }, { pick(it) }, {})
        }.drawBehind {
            val r = this.size.width / 2
            drawCircle(Brush.sweepGradient(List(13) { Color.hsv(it * 30f % 360, 1f, 1f) }))
            drawCircle(Brush.radialGradient(listOf(Color.White, Color.White.copy(alpha = 0f))))
            drawCircle(Color.Black.copy(alpha = 1 - hsv[2]))
            val a = hue * PI / 180
            val at = Offset(center.x + (cos(a) * strength * (r - 14.dp.toPx())).toFloat(), center.y + (sin(a) * strength * (r - 14.dp.toPx())).toFloat())
            drawCircle(Color.Black.copy(alpha = 0.18f), 14.5.dp.toPx(), at)
            drawCircle(color, 13.dp.toPx(), at)
            drawCircle(Color.White, 13.dp.toPx(), at, style = Stroke(3.dp.toPx()))
        })
        GlassSlider(hsv[2], { change(Color.hsv(hue, strength, it)) }, "Brightness", color = color)
    }
}
