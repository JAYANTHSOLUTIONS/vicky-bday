import { useEffect, useMemo, useRef } from "react";
import { gaugeSVG } from "../carArt.js";

const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const ORD = ["N", "1st", "2nd", "3rd", "4th", "5th", "6th"];
export const gearName = (g) => ORD[g] || `${g}th`;

/* Rev gauge. The needle is never still: a spring pulls it toward the RPM for the
   current gear (with an overshoot on every shift) and an engine-like tremble rides
   on top — small at idle, stronger each gear, violent at the redline. */
export function Gauge({ gear, n }) {
  const inner = useMemo(() => ({ __html: gaugeSVG() }), []);
  const ref = useRef(null);
  const st = useRef({ angle: -110, vel: 0, target: -110, amp: 1.2, kick: 0 });

  useEffect(() => {
    const v = gear === 0 ? 0.08 : (gear / n) * 0.94;           // last gear lands in the red zone
    const s = st.current;
    s.target = -120 + v * 240;
    s.amp = gear === 0 ? 1.3 : gear >= n ? 5 : 1.4 + gear * 0.7;
    if (gear > 0) s.vel += 420;                                // throttle blip on each shift
    const el = ref.current;
    el.querySelector(".g-arc").style.strokeDashoffset = String(1 - v);
    el.querySelector(".g-read").textContent = gear === 0 ? "N" : String(gear);
  }, [gear, n]);

  useEffect(() => {
    const needle = ref.current.querySelector(".g-needle");
    let raf = 0, last = 0;
    const frame = (t) => {
      const s = st.current, dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t;
      const acc = (s.target - s.angle) * 70 - s.vel * 7.5;    // underdamped spring → overshoot
      s.vel += acc * dt; s.angle += s.vel * dt;
      const k = t / 1000;
      const wob = reduce ? 0 : s.amp * (Math.sin(k * 29) * 0.55 + Math.sin(k * 47 + 1.3) * 0.3 + (Math.random() - 0.5) * 0.5);
      needle.setAttribute("transform", `rotate(${(s.angle + wob).toFixed(2)} 150 160)`);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <div className={`gauge-in ${gear >= n ? "redline" : ""}`} ref={ref} dangerouslySetInnerHTML={inner} />;
}
