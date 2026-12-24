package liquidui.glass

import androidx.compose.ui.graphics.Color
import kotlin.math.max
import kotlin.math.min

enum class GlassMaterial {
    /** The usual glass: it blurs and evens out what is behind it, so labels stay readable. */
    Regular,
    /** See-through glass, for buttons over photos and video. */
    Clear,
}

/** What a piece of glass is for. It decides its blur, brightness and shadow. */
enum class GlassKind { Control, Menu, Popover, Banner, Alert, Sheet }

/** The numbers the shader draws with, resolved from a piece of glass's size. Measured on iOS 27.3. */
internal class Look(
    val bezel: Float, val pull: Float, val crisp: Float,
    val lift: Float, val gain: Float, val bend: Float, val color: Float,
    val shine: Float, val sheen: Float, val hairline: Float, val cap: Float,
    val sharp: Float, val lighten: Float, val veil: Float, val spread: Float,
    val beside: Float, val dim: Float, val shadow: Float, val shadowY: Float, val shadowSoft: Float,
    /** Blur of the frosted picture, dp. 0 where it isn't needed. */
    val frost: Float,
)

private fun unit(v: Float) = v.coerceIn(0f, 1f)
private fun mix(a: Float, b: Float, t: Float) = a + (b - a) * t

/** How far the page behind an alert or a sheet is darkened, as its glass sees it. */
internal const val DIM_LIGHT = 0.23f
internal const val DIM_DARK = 0.48f

internal fun resolveLook(material: GlassMaterial, kind: GlassKind, dark: Boolean, width: Float, height: Float, tintAmount: Float): Look {
    val shorter = max(1f, min(width, height))
    val low = unit(tintAmount * 2)
    val high = unit(tintAmount * 2 - 1)
    val panel = unit((shorter - 64) / 96)
    if (material == GlassMaterial.Clear) {
        val floating = kind != GlassKind.Control
        return Look(
            min(20f, shorter * 0.356f), min(1.296f, 120.2f / shorter), 0.8f,
            0.12f, 0.967f, 0f, 1.06f, 0.3f, 0.43f, 0.25f, 0.26f,
            if (floating) 0f else if (high > 0) 0.69f else 1f, 0f, if (high > 0) 0.93f else 0.62f * low, 14f,
            0f, 0f, 0f, 0f, 1f, if (floating) 3f else 0f,
        )
    }
    val flat = if (dark) 0.5f * high else 0.2f * low + 0.3f * high
    val floating = kind != GlassKind.Control
    val black = if (dark) (if (kind == GlassKind.Banner) 0.12f else if (floating) 0.1251f else mix(0.1251f, 0.116f, panel)) else 0.407f
    val white = if (dark) 1.121f else mix(0.995f, 1.05f, panel)
    val rampTo = unit((shorter - 63) / 41)
    val ceiling = mix(0.603f, mix(0.45f, 0.357f, low), rampTo)
    var lift = black * (1 - flat) + (if (dark) black else 1f) * flat
    var gain = (white - black) * (1 - flat)
    var bend = if (dark) 1 - ceiling else 0f
    var color = (if (dark) 1.28f else 1.17f) * (1 - flat)
    var frost = 5f
    var spread = 14f
    var dim = 0f
    when (kind) {
        GlassKind.Menu -> {
            // An open menu blurs wider, in slightly quieter colors.
            frost = 9f; spread = 21f
            color = (if (dark) 1.2f else 1f) * (1 - flat)
            if (!dark) { lift += 0.01f; gain -= 0.022f }
        }
        GlassKind.Alert -> {
            dim = if (dark) DIM_DARK else DIM_LIGHT
            if (dark) { lift = 0.1255f; gain = 0.878f * (1 - flat); bend = 0.504f }
            else { lift = 0.417f * (1 - flat) + flat; gain = 0.739f * (1 - flat); bend = 0.179f }
        }
        GlassKind.Sheet -> {
            dim = if (dark) DIM_DARK else DIM_LIGHT
            if (!dark) { lift = 0.402f * (1 - flat) + flat; gain = 0.649f * (1 - flat); bend = 0.05f }
        }
        else -> Unit
    }
    val shadow = when (kind) {
        GlassKind.Popover -> Triple(if (dark) 0.145f else 0.098f, 6f, 13f)
        GlassKind.Menu, GlassKind.Alert, GlassKind.Sheet -> Triple(if (dark) 0.17f else 0.113f, 10.5f, 17f)
        else -> Triple(mix(0.012f, if (dark) 0.18f else 0.12f, panel), mix(7f, 8f, panel), mix(2.2f, 15f, panel))
    }
    return Look(
        min(20f, shorter * 0.25f), min(1f, 120 / shorter), if (kind == GlassKind.Control || kind == GlassKind.Banner) 0.8f else 1f,
        lift, gain, bend, color, 0.22f, -0.128f,
        if (dark) mix(0.11f, 0.325f, unit(2 * panel)) else mix(0.233f, 0.26f, unit(2 * panel)), if (dark) -3f else -8f,
        1 - unit((shorter - 64) / 72), mix(0.675f, 0.92f, low) * (if (dark) -1 else 1), 0.5f * low + 0.5f * high, spread,
        unit(2 * panel), dim, shadow.first, shadow.second, shadow.third, frost,
    )
}

/** Apple's system colors, light and dark. */
object GlassColors {
    fun blue(dark: Boolean) = if (dark) Color(0xFF0091FF) else Color(0xFF0088FF)
    fun green(dark: Boolean) = if (dark) Color(0xFF30D158) else Color(0xFF34C759)
    fun red(dark: Boolean) = if (dark) Color(0xFFFF4245) else Color(0xFFFF383C)
    fun label(dark: Boolean) = if (dark) Color.White else Color.Black
}
