package liquidui.glass

import liquidui.glass.motion.*
import org.junit.Assert.*
import org.junit.Test

class MotionTest {
    private fun Machine.settle(from: Double = 0.0, seconds: Double = 3.0): Double {
        var now = from
        repeat((seconds * 120).toInt()) { now += 1000.0 / 120; advance(1.0 / 120, now) }
        return now
    }
    private fun tabs(selected: Int = 0) = LensMachine(selected, false).apply {
        layout(Box(0.0, 0.0, 320.0, 62.0), List(4) { Box(4 + 78.0 * it, 4.0, 78.0, 54.0) })
        settle()
    }

    @Test fun springIsTheSameAtAnyFrameRate() {
        val a = Spring(); val b = Spring()
        a.animate(1.0, SpringSpec(0.4, 0.6)); b.animate(1.0, SpringSpec(0.4, 0.6))
        repeat(12) { a.step(1.0 / 60) }; repeat(24) { b.step(1.0 / 120) }
        assertEquals(a.value, b.value, 1e-9)
    }
    @Test fun tapSelectsAndArrives() {
        val m = tabs()
        m.press(2, 200.0, 30.0, 0.0); m.advance(1.0 / 120, 8.0)
        assertEquals(2, m.release(true, 60.0))
        m.settle(60.0)
        assertEquals(199.0, m.lens.cx, 0.1)
        assertEquals(0.0, m.progress, 0.01)
    }
    @Test fun shortDragGoesOnToTheNextTab() {
        val m = tabs()
        m.press(0, 40.0, 30.0, 0.0)
        for (i in 1..3) { m.move(40.0 + 5 * i, 30.0, 8.0 * i); m.advance(1.0 / 120, 8.0 * i) }
        assertEquals(1, m.release(true, 25.0))
    }
    @Test fun fastSwipeStaysInTheBar() {
        val m = tabs()
        m.press(0, 40.0, 30.0, 0.0)
        var now = 0.0
        var past = 0.0
        fun step() { now += 1000.0 / 120; m.advance(1.0 / 120, now); past = maxOf(past, m.lens.x + m.lens.width - m.body.x - m.body.width) }
        for (i in 1..8) { m.move(40.0 + 34 * i, 30.0, now); step() }
        m.release(true, now)
        repeat(120) { step() }
        assertTrue("$past", past < 15)
    }
    @Test fun flickReleasedBetweenFramesStillLands() {
        val m = tabs()
        m.press(0, 40.0, 30.0, 0.0); m.move(290.0, 30.0, 4.0)
        assertEquals(3, m.release(true, 5.0))
        m.settle(5.0)
        assertEquals(0.0, m.progress, 0.01)
    }
    @Test fun dragNeverLandsOnADisabledTab() {
        val m = LensMachine(0, false)
        m.layout(Box(0.0, 0.0, 240.0, 62.0), List(3) { Box(80.0 * it, 4.0, 80.0, 54.0) }, listOf(true, true, false))
        m.press(0, 40.0, 30.0, 0.0); m.move(220.0, 30.0, 40.0)
        assertEquals(1, m.release(true, 60.0))
    }
    @Test fun switchTurnsOnATapAndOnADrag() {
        val s = SwitchMachine(false); s.layout(64.0, 21.0, 39.0, 24.0)
        s.press(10.0, 0.0); assertTrue(s.release(true, 50.0)); s.set(true); s.settle(50.0)
        assertEquals(1.0, s.at, 1e-3)
        s.press(50.0, 0.0); s.drag(5.0); assertFalse(s.release(true, 100.0))
    }
    @Test fun pressComesBackToRest() {
        val p = PressMachine(); p.size(100.0, 44.0); p.press(50.0, 22.0); p.release()
        p.advance(1.0 / 120, 8.0); assertTrue(p.light > 0)
        p.settle(8.0); assertEquals(1.0, p.scaleX, 1e-3); assertEquals(0.0, p.light, 1e-3)
    }
    @Test fun menuOpensToItsPanelAndClosesIntoItsButton() {
        val m = MorphMachine(); val panel = Box(20.0, 100.0, 250.0, 300.0); val button = Box(20.0, 40.0, 100.0, 44.0)
        m.aim(true); m.settle()
        val f = m.frame(panel, button, 34.0, true, false)
        assertEquals(250.0, f.panel.width, 0.1); assertEquals(100.0, f.panel.y, 0.1); assertEquals(34.0, f.corner, 0.1)
        m.aim(false); m.settle(); assertTrue(m.closed)
    }
}
