package liquidui.glass

import androidx.compose.ui.graphics.Path
import kotlin.math.PI
import kotlin.math.atan
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

/** How far Apple's corner lies from its center at an angle, in radii. The same curve as in the shaders. */
private fun reach(s: Double, psi: Double): Double {
    val from = PI / 2 - PI / 4 * s
    if (s < 0.001 || psi <= from) return 1.0
    val span = PI / 2 + atan(s) - from
    val root = sqrt(1 + s * s)
    val m = s * root * span
    val k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)))
    val k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)))
    val u = ((psi - from) / span).coerceIn(0.0, 1.0)
    val v = 1 - u
    val bump = u * u * v * v
    return 1 + u * u * ((3 - 2 * u) * (root - 1) + (u - 1) * m) + k1 * bump + k2 * bump * u
}

/** A capsule with Apple's continuous corners, px. */
internal fun continuousCapsule(x: Float, y: Float, width: Float, height: Float): Path {
    val path = Path()
    val r = min(width, height) / 2.0
    if (r <= 0) return path
    val sx = (width / 2 / r - 1).coerceIn(0.0, 0.72)
    val sy = (height / 2 / r - 1).coerceIn(0.0, 0.72)
    val cx = x + width / 2.0
    val cy = y + height / 2.0
    val dx = width / 2.0 - r
    val dy = height / 2.0 - r
    // One corner, from its side to its top, then mirrored round.
    val lowest = -atan(sy)
    val highest = PI / 2 + atan(sx)
    val steps = 24
    val corner = List(steps + 1) {
        val phi = lowest + (highest - lowest) * it / steps
        val c = if (phi > PI / 4) reach(sx, phi) else reach(sy, PI / 2 - phi)
        dx + r * c * cos(phi) to dy + r * c * sin(phi)
    }
    fun add(points: List<Pair<Double, Double>>, a: Int, b: Int) = points.forEach { (px, py) ->
        val tx = (cx + a * px).toFloat()
        val ty = (cy + b * py).toFloat()
        if (path.isEmpty) path.moveTo(tx, ty) else path.lineTo(tx, ty)
    }
    add(corner, 1, 1); add(corner.reversed(), -1, 1); add(corner, -1, -1); add(corner.reversed(), 1, -1)
    path.close()
    return path
}
