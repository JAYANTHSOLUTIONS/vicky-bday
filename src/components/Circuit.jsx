import { useEffect, useMemo, useRef } from "react";
import { asset } from "../art.js";
import { carGroup } from "../carArt.js";

/* Race-circuit background (public/assets/circuit.webp, 941 × 1672).
   The photo sits inside an SVG with the same coordinates, so the cars can drive
   along the real track in the picture. Paths below are traced from the photo:
   change them if you swap the image. */
const W = 941, H = 1672;
const TRACKS = {
  start:   "M590 -60 C620 0 700 120 775 200 S860 330 890 400 S940 480 990 560",          // start/finish straight (top-right)
  hairpin: "M-40 470 C0 400 40 340 100 290 S230 240 285 205 S335 120 300 98 S180 90 130 118 S40 160 -60 205", // top-left
  back:    "M-40 1215 C20 1280 70 1330 110 1370 S220 1480 300 1590 S350 1680 370 1760",  // bottom-left straight
  esses:   "M1000 1295 C930 1310 870 1322 800 1345 S700 1395 668 1440 S650 1530 660 1590 S690 1700 700 1760" // bottom-right S
};
const ORDER = ["start", "esses", "back", "hairpin"];
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

export default function Circuit({ pose, running, lap, track }) {
  const svg = useRef(null), paths = useRef({}), cars = useRef({});
  const runs = useRef([]);
  const inner = useMemo(() => ({
    red: { __html: carGroup("red") },
    blue: { __html: carGroup("blue") }
  }), []);

  // queue a car to drive one stretch of track
  const drive = (which, track, dur = 2300, delay = 0, from = 0) => {
    runs.current.push({ which, track, dur, from, start: performance.now() + delay });
  };

  // engine start on the cover → both cars race down the start straight
  const started = useRef(false);
  useEffect(() => {
    if (running && !started.current) { started.current = true; drive("red", "start", 2000, 250, 300); drive("blue", "start", 2300, 500); }
  }, [running]);

  // every chapter change → the red car takes the next stretch of the circuit
  useEffect(() => { if (lap > 0) drive("red", track || ORDER[lap % ORDER.length], 2300, 250); }, [lap]); // eslint-disable-line

  // now and then the rival car passes by on its own
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      if (!runs.current.some((r) => r.which === "blue")) drive("blue", ORDER[Math.floor(Math.random() * ORDER.length)], 2600);
    }, 9000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    let raf = 0;
    const frame = (now) => {
      for (const which of ["red", "blue"]) {
        const g = cars.current[which]; if (!g) continue;
        const r = runs.current.find((x) => x.which === which && now >= x.start);
        if (!r && which === "red" && !started.current) {          // waiting on the grid before ENGINE START
          const path = paths.current.start, a = path.getPointAtLength(300), b = path.getPointAtLength(302);
          const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
          g.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(.44)`);
          g.style.opacity = 1; continue;
        }
        if (!r) { g.style.opacity = 0; continue; }
        const path = paths.current[r.track], len = path.getTotalLength();
        const p = Math.min(1, (now - r.start) / r.dur), d = r.from + ease(p) * (len - r.from);
        const a = path.getPointAtLength(d), b = path.getPointAtLength(Math.min(len, d + 2));
        const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
        g.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(.44)`);
        g.style.opacity = 1;
        if (p >= 1) runs.current.splice(runs.current.indexOf(r), 1);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const [x, y, s] = pose;
  return (
    <div className="circuit" aria-hidden="true">
      <div className="cam" style={{ transform: `translate(${x}%, ${y}%) scale(${s})` }}>
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" overflow="visible">
          <image href={asset("assets/circuit.webp")} x="0" y="0" width={W} height={H} />
          {Object.entries(TRACKS).map(([k, d]) => (
            <path key={k} d={d} fill="none" stroke="none" ref={(e) => (paths.current[k] = e)} />
          ))}
          <g ref={(e) => (cars.current.blue = e)} style={{ opacity: 0 }} dangerouslySetInnerHTML={inner.blue} />
          <g ref={(e) => (cars.current.red = e)} style={{ opacity: 0 }} dangerouslySetInnerHTML={inner.red} />
        </svg>
      </div>
      <div className="sunlight" />
    </div>
  );
}
