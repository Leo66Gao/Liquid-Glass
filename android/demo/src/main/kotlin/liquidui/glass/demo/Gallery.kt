package liquidui.glass.demo

import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import java.time.LocalTime
import liquidui.glass.*

internal var pageTab by mutableIntStateOf(-1)
internal var speed by mutableStateOf("")
internal var pageMoves = false
internal val pageScroll = ScrollState(0)
private val photos = listOf("pier", "stars", "cove")

@Composable
private fun Photo(name: String, modifier: Modifier) {
    val context = LocalContext.current
    val image = remember(name) { context.assets.open("$name.jpg").use { BitmapFactory.decodeStream(it) }.asImageBitmap() }
    Image(image, null, modifier, contentScale = ContentScale.Crop)
}

@Composable
private fun Section(title: String, content: @Composable ColumnScope.() -> Unit) = Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
    GlassText(title, size = 20.sp, weight = FontWeight.Bold)
    content()
}

@Composable
fun Gallery(startDark: Boolean, startTab: Int) {
    var dark by remember { mutableStateOf(startDark) }
    var tab by remember { mutableIntStateOf(startTab) }
    LaunchedEffect(Unit) { snapshotFlow { pageTab }.collect { if (it >= 0) tab = it } }
    var ground by remember { mutableIntStateOf(0) }
    var tint by remember { mutableFloatStateOf(0.5f) }
    var clear by remember { mutableIntStateOf(0) }
    var inspector by remember { mutableStateOf(false) }
    var notes by remember { mutableStateOf(emptyList<GlassNotification>()) }
    val titles = listOf("Controls", "Pop-ups", "Panels", "Look")
    GlassScene(
        dark = dark, tintAmount = tint, material = if (clear == 1) GlassMaterial.Clear else GlassMaterial.Regular,
        backgroundMoves = pageMoves,
        background = {
            when (ground) {
                in photos.indices -> Photo(photos[ground], Modifier.fillMaxSize())
                else -> Box(Modifier.fillMaxSize().background(if (dark) Color.Black else Color.White))
            }
        },
        bars = {
            GlassNavigationBar(titles[tab], Modifier.align(Alignment.TopCenter), trailing = {
                GlassIconButton(if (dark) GlassIcon.Star else GlassIcon.Heart, "Light or dark", { dark = !dark })
            })
            GlassTabBar(
                listOf(GlassTab("Controls", GlassIcon.Home), GlassTab("Pop-ups", GlassIcon.Copy), GlassTab("Panels", GlassIcon.Folder), GlassTab("Look", GlassIcon.Star)),
                tab, { tab = it }, Modifier.align(Alignment.BottomCenter).padding(horizontal = 21.dp).navigationBarsPadding().padding(bottom = 6.dp),
            )
            GlassNotifications(notes, { gone -> notes = notes - gone }, Modifier.align(Alignment.TopCenter).statusBarsPadding())
            GlassInspector(inspector, "Details", { inspector = false }) {
                GlassText("Pier", weight = FontWeight.SemiBold); GlassText("Taken at sunrise", Modifier.alpha(0.6f), 15.sp)
            }
        },
    ) {
        Column(Modifier.fillMaxSize().imePadding().verticalScroll(pageScroll).safeDrawingPadding().padding(20.dp, 70.dp, 20.dp, 100.dp), Arrangement.spacedBy(28.dp)) {
            when (tab) {
                0 -> Controls()
                1 -> Popups()
                2 -> Panels({ inspector = true }) { notes = listOf(GlassNotification(System.nanoTime(), "Design review", "Starts in 10 minutes", "now") { GlassIconView(GlassIcon.Star, size = 28.dp) }) + notes.take(2) }
                else -> {
                    Section("Background") {
                        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            photos.forEachIndexed { i, p -> Photo(p, Modifier.weight(1f).height(80.dp).clip(RoundedCornerShape(16.dp)).clickable { ground = i }) }
                            Box(Modifier.weight(1f).height(80.dp).clip(RoundedCornerShape(16.dp)).background(if (dark) Color.Black else Color.White).clickable { ground = 9 })
                        }
                    }
                    Section("Glass") {
                        GlassSegmented(listOf("Regular", "Clear"), clear, { clear = it }, label = "Material")
                        GlassText("Clear to tinted", size = 15.sp)
                        GlassSlider(tint, { tint = it }, "Clear to tinted")
                    }
                    Section("Speed") {
                        val activity = LocalContext.current as MainActivity
                        GlassButton("Test the speed", { speed = ""; pageTab = -1; pageScroll.dispatchRawDelta(-9999f); activity.speedTest() })
                        GlassSurface(Modifier.fillMaxWidth()) { Box(Modifier.padding(16.dp)) { GlassText(speed.ifEmpty { "Takes half a minute. Under 8.3 ms is 120 frames a second." }, size = 15.sp) } }
                    }
                    Section("Appearance") { GlassSegmented(listOf("Light", "Dark"), if (dark) 1 else 0, { dark = it == 1 }) }
                }
            }
        }
    }
}

@Composable
private fun Controls() {
    Section("Buttons") {
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            GlassButton("Glass", {}); GlassButton("Main", {}, prominent = true); GlassButton("Clear", {}, material = GlassMaterial.Clear)
        }
        var bold by remember { mutableStateOf(false) }
        var copies by remember { mutableIntStateOf(1) }
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
            GlassToggleButton(bold, { bold = it }) { GlassText("Bold") }
            GlassIconButton(GlassIcon.Heart, "Like", {}); GlassButton("Delete", {}, tint = GlassColors.red(false))
        }
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
            GlassStepper(copies, { copies = it }, "Copies", range = 0..9); GlassText("$copies")
        }
    }
    Section("Switches and sliders") {
        var a by remember { mutableStateOf(true) }; var b by remember { mutableStateOf(false) }
        Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) { GlassSwitch(a, { a = it }, "Wi-Fi"); GlassSwitch(b, { b = it }, "Bluetooth") }
        var v by remember { mutableFloatStateOf(0.6f) }; var s by remember { mutableFloatStateOf(0.5f) }
        GlassSlider(v, { v = it }, "Volume"); GlassSlider(s, { s = it }, "Steps", steps = 3)
    }
    Section("Choices") {
        var d by remember { mutableIntStateOf(1) }; var p by remember { mutableIntStateOf(0) }; var f by remember { mutableIntStateOf(0) }
        GlassSegmented(listOf("Day", "Week", "Month"), d, { d = it }, label = "View")
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp), verticalAlignment = Alignment.CenterVertically) { GlassSelect(listOf("Apple", "Pear", "Plum", "Cherry"), f, { f = it }, "Fruit"); GlassPageControl(5, p, { p = it }) }
        var date by remember { mutableStateOf(LocalDate.of(2026, 12, 24)) }; var time by remember { mutableStateOf(LocalTime.of(9, 30)) }
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) { GlassDatePicker(date, { date = it }, "Date"); GlassTimePicker(time, { time = it }, "Time") }
    }
    Section("Text") {
        var q by remember { mutableStateOf("") }; var m by remember { mutableStateOf("") }
        GlassSearchField(q, { q = it }); GlassComposer(m, { m = it }, { m = "" })
    }
}

@Composable
private fun Popups() {
    var alert by remember { mutableStateOf(false) }
    var sheet by remember { mutableStateOf(false) }
    Section("Menus") {
        val rich: @Composable GlassMenuScope.() -> Unit = {
            Actions { Action("Copy", GlassIcon.Copy) {}; Action("Share", GlassIcon.Share) {}; Action("Save", GlassIcon.Folder) {} }
            Separator()
            Item("Name", {}, checked = true); Item("Date", {}, subtitle = "Newest first", checked = false)
            Separator()
            Submenu("More") { Item("Rename", {}); Item("Duplicate", {}) }
            Item("Delete", {}, GlassIcon.Trash, destructive = true)
        }
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) { GlassMenuButton("Menu", content = rich); GlassSplitButton("Save", {}) { Item("Save as…", {}); Item("Export", {}) } }
        GlassContextMenu(menu = { Item("Copy", {}, GlassIcon.Copy); Item("Delete", {}, GlassIcon.Trash, destructive = true) }) {
            Photo("cove", Modifier.fillMaxWidth().height(110.dp).clip(RoundedCornerShape(24.dp)))
            GlassText("Hold me", Modifier.align(Alignment.Center), weight = FontWeight.SemiBold, color = Color.White)
        }
    }
    Section("Panels") {
        val pop = rememberGlassPopup(); val edit = rememberGlassPopup(); val ask = rememberGlassPopup()
        var light by remember { mutableFloatStateOf(0.7f) }
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            GlassButton("Popover", { pop.show() }, Modifier.glassAnchor(pop)); GlassButton("Edit menu", { edit.show() }, Modifier.glassAnchor(edit))
        }
        GlassPopover(pop) { GlassText("Brightness", weight = FontWeight.SemiBold); GlassSlider(light, { light = it }, "Brightness") }
        GlassEditMenu(edit, listOf("Cut" to {}, "Copy" to {}, "Paste" to {}))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            GlassButton("Alert", { alert = true }); GlassButton("Actions", { ask.show() }, Modifier.glassAnchor(ask)); GlassButton("Sheet", { sheet = true })
        }
        GlassActionSheet(ask, "Clear history?", "This also signs you out.", listOf(GlassAction("Clear history", GlassActionStyle.Destructive), GlassAction("Clear last hour")))
    }
    GlassAlert(alert, { alert = false }, "Delete this photo?", "You can't undo this.", listOf(GlassAction("Cancel", GlassActionStyle.Cancel), GlassAction("Delete", GlassActionStyle.Destructive)))
    GlassSheet(sheet, { sheet = false }, "Details") {
        GlassText("Details", size = 22.sp, weight = FontWeight.Bold)
        repeat(12) { GlassText("Line ${it + 1}", Modifier.padding(vertical = 12.dp)) }
    }
}

@Composable
private fun Panels(onInspector: () -> Unit, onNotify: () -> Unit) {
    Section("Bars") {
        Row(Modifier.fillMaxWidth(), Arrangement.SpaceBetween) {
            GlassToolbar { Item(GlassIcon.Copy, "Copy", {}); Item(GlassIcon.Share, "Share", {}) }
            GlassToolbar { Item(GlassIcon.Trash, "Delete", {}) }
            GlassIconButton(GlassIcon.Check, "Done", {}, prominent = true, size = 48.dp)
        }
        GlassNotice("Message deleted", action = "Undo")
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) { GlassButton("Notify", onNotify); GlassButton("Inspector", onInspector) }
    }
    Section("Melting") {
        var spread by remember { mutableStateOf(true) }
        GlassGroup(spread = spread) { listOf(GlassIcon.Plus, GlassIcon.Heart, GlassIcon.Share, GlassIcon.Star).forEach { icon -> Box(Modifier.size(52.dp).clickable(null, null) { spread = !spread }, Alignment.Center) { GlassIconView(icon) } } }
        var big by remember { mutableStateOf(false) }
        GlassMorph(big, Modifier.clickable(null, null) { big = !big }, small = { Box(Modifier.size(120.dp, 44.dp), Alignment.Center) { GlassText("Open me") } }, large = { Column(Modifier.size(280.dp, 130.dp).padding(20.dp)) { GlassText("One piece of glass", weight = FontWeight.SemiBold); GlassText("It grows into a card, and back.", Modifier.alpha(0.6f), 15.sp) } })
    }
    Section("Color") { var c by remember { mutableStateOf(Color.hsv(200f, 0.7f, 0.9f)) }; GlassColorPicker(c, { c = it }, "Color") }
    Section("Sidebar") { var s by remember { mutableIntStateOf(0) }; Box(Modifier.height(230.dp)) { GlassSidebar(listOf(GlassTab("Lagoon", GlassIcon.Heart), GlassTab("Iris", GlassIcon.Star), GlassTab("Ember", GlassIcon.Folder)), s, { s = it }, title = "Palette") } }
}
