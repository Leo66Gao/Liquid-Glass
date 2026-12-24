package liquidui.glass.demo

import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import liquidui.glass.*

/** The same screens as the iPhone reference app, for laying one picture over the other. */
@Composable
fun Compare(ground: String, dark: Boolean, open: String, more: Boolean) {
    val context = LocalContext.current
    val image = remember(ground) { runCatching { context.assets.open("$ground.png").use { BitmapFactory.decodeStream(it) }.asImageBitmap() }.getOrNull() }
    GlassScene(dark = dark, background = {
        if (image != null) Image(image, null, Modifier.fillMaxSize(), contentScale = ContentScale.FillBounds)
        else Box(Modifier.fillMaxSize().background(when (ground) { "white" -> Color.White; "black" -> Color.Black; else -> Color(ground.drop(1).toInt(), ground.drop(1).toInt(), ground.drop(1).toInt()) }))
    }) { if (more) More(open) else Main(open, dark) }
}

@Composable
private fun at(x: Int, y: Int, text: String, w: Int = 110, state: GlassPopupState? = null, material: GlassMaterial? = null, tint: Color? = null, onClick: () -> Unit = {}) =
    GlassButton(text, onClick, Modifier.offset(x.dp, y.dp).size(w.dp, 44.dp).then(if (state != null) Modifier.glassAnchor(state) else Modifier), material = material, tint = tint)

@Composable
private fun BoxScope.Main(open: String, dark: Boolean) {
    val menu = rememberGlassPopup(); val pop = rememberGlassPopup()
    var alert by remember { mutableStateOf(false) }; var sheet by remember { mutableStateOf(false) }
    LaunchedEffect(open) { if (open.isNotEmpty()) { delay(700); when (open) { "Menu" -> menu.show(); "Popover" -> pop.show(); "Alert" -> alert = true; "Sheet" -> sheet = true } } }
    at(20, 80, "Regular"); at(146, 80, "Clear", material = GlassMaterial.Clear)
    at(272, 80, "Main", tint = GlassColors.blue(dark)); at(20, 140, "Red", tint = GlassColors.red(dark))
    at(146, 140, "Menu", state = menu) { menu.show() }; at(272, 140, "Alert") { alert = true }
    at(20, 200, "Sheet") { sheet = true }; at(146, 200, "Popover", state = pop) { pop.show() }
    GlassMenu(menu) { Item("Open", {}); Item("Rename", {}); Submenu("Share") { Item("Copy link", {}); Item("Send to a friend", {}) }; Item("Delete", {}, destructive = true) }
    GlassPopover(pop) { Spacer(Modifier.height(80.dp)) }
    GlassAlert(alert, { alert = false }, "Delete this photo?", "You can't undo this.", listOf(GlassAction("Cancel", GlassActionStyle.Cancel), GlassAction("Delete", GlassActionStyle.Destructive)))
    GlassSheet(sheet, { sheet = false }, "Sheet") {}
    var a by remember { mutableStateOf(true) }; var b by remember { mutableStateOf(false) }
    GlassSwitch(a, { a = it }, "One", Modifier.offset(20.dp, 270.dp)); GlassSwitch(b, { b = it }, "Two", Modifier.offset(110.dp, 270.dp))
    var v by remember { mutableFloatStateOf(0.5f) }
    GlassSlider(v, { v = it }, "Volume", Modifier.offset(20.dp, 325.dp).width(362.dp))
    var g by remember { mutableIntStateOf(0) }
    GlassSegmented(listOf("Day", "Week", "Month"), g, { g = it }, Modifier.offset(20.dp, 390.dp).width(362.dp))
    var t by remember { mutableIntStateOf(0) }
    GlassTabBar(listOf(GlassTab("Home", GlassIcon.Home), GlassTab("Radio", GlassIcon.Star), GlassTab("Search", GlassIcon.Search), GlassTab("Library", GlassIcon.Folder)), t, { t = it }, Modifier.offset(21.dp, 791.dp).width(360.dp))
}

@Composable
private fun BoxScope.More(open: String) {
    val act = rememberGlassPopup(); val edit = rememberGlassPopup()
    LaunchedEffect(open) { if (open.isNotEmpty()) { delay(700); when (open) { "Actions" -> act.show(); "Edit" -> edit.show() } } }
    at(20, 80, "Clear main", 150, material = GlassMaterial.Clear)
    at(146, 620, "Actions", state = act) { act.show() }
    GlassActionSheet(act, "Photo", "Choose what to do", listOf(GlassAction("Duplicate"), GlassAction("Delete", GlassActionStyle.Destructive)))
    Box(Modifier.offset(201.dp, 500.dp).size(1.dp).glassAnchor(edit)); GlassEditMenu(edit, listOf("Cut" to {}, "Copy" to {}, "Paste" to {}))
    GlassStepper(1, {}, "Copies", Modifier.offset(20.dp, 150.dp))
    GlassPageControl(4, 1, {}, Modifier.offset(208.dp, 153.dp))
    Row(Modifier.offset(20.dp, 210.dp), Arrangement.spacedBy(5.3.dp)) { GlassDatePicker(java.time.LocalDate.of(2026, 12, 23), {}, "Date"); GlassTimePicker(java.time.LocalTime.of(18, 0), {}, "Time") }
    GlassContextMenu(Modifier.offset(20.dp, 300.dp), menu = { Item("Copy", {}); Item("Share", {}); Item("Delete", {}, destructive = true) }) { Box(Modifier.size(160.dp, 90.dp).background(if (LocalGlassStyle.current.dark) Color.Black else Color.White, androidx.compose.foundation.shape.RoundedCornerShape(20.dp))) }
    GlassToolbar(Modifier.offset(16.dp, 760.dp)) { Item(GlassIcon.Search, "A", {}); Item(GlassIcon.Search, "B", {}) }
    GlassToolbar(Modifier.offset(177.dp, 760.dp)) { Item(GlassIcon.Search, "C", {}) }
    GlassIconButton(GlassIcon.Check, "Done", {}, Modifier.offset(338.dp, 760.dp), prominent = true, size = 48.dp)
}

@Composable
fun Demo(page: String?, look: String?, open: String) { if (page == null || page.length == 1) Gallery(look == "dark", page?.toInt() ?: 0) else Compare(page.removePrefix("more-"), look == "dark", open, page.startsWith("more-")) }
