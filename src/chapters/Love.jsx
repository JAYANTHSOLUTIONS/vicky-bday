import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { asset } from "../art.js";
import { st } from "./_shared.js";
import { sfx } from "../sound.js";
import Fireworks from "../components/Fireworks.jsx";
import { theme } from "../themes.js";
import { Gauge } from "./CarReasons.jsx";

// spots in a 300×300 box where each reason's rose sits
const SPOTS = [[150, 112], [104, 132], [196, 132], [70, 172], [150, 162], [230, 172], [118, 196], [182, 196], [56, 120], [244, 120], [150, 66], [100, 84], [200, 84]];
const TONES = ["rose", "rose-pink", "rose-red", "rose-blush"]; // photo roses in public/assets
const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// phase: "bloom" (tapping reasons) → "hiding" (bouquet fades) → "party" (fireworks + Happy Birthday) → "after"
export default function Love({ C, toast, onFireworks }) {
  const reasons = C.reasons || [];
  const n = Math.min(reasons.length, theme.id === "car" ? 6 : SPOTS.length);
  const car = theme.id === "car";
  const F = C.finale || {};
  const [i, setI] = useState(-1);
  const [text, setText] = useState(theme.loveIntro);
  const [swap, setSwap] = useState(false);
  const [phase, setPhase] = useState("bloom");
  const [closing, setClosing] = useState(false);
  const [round, setRound] = useState(0);
  const [fireworksComplete, setFireworksComplete] = useState(false);
  const onFireworksComplete = useCallback(() => setFireworksComplete(true), []);
  const timers = useRef([]);
  const finishTimers = useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const finishLater = (fn, ms) => finishTimers.current.push(setTimeout(fn, ms));
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    finishTimers.current.forEach(clearTimeout);
  }, []);

  const celebrate = () => {
    onFireworks?.();
    setFireworksComplete(false);
    setClosing(false); setRound((r) => r + 1); setPhase("party");
    later(() => sfx.play("wind"), 1300); // sparkle as the words appear
  };

  const next = () => {
    if (!n) { sfx.play("paper"); return; }
    if (phase === "hiding" || phase === "party") return;
    if (phase === "after") { celebrate(); return; }
    if (i >= n - 1) return;
    const k = i + 1;
    if (theme.id === "car") sfx.play("shift");      // clunk into the next gear…
    sfx.play("bloom", k);                          // …and rev (rose theme: bloom chime)
    setI(k); setSwap(true);
    later(() => { setText(reasons[k]); setSwap(false); }, 300);
    if (k === n - 1 && F.enabled !== false) {
      finishLater(() => setPhase("hiding"), 1500);  // let it bloom, then the bouquet melts away
      finishLater(celebrate, 2400);
    }
  };

  const previous = () => {
    if (!car || (phase !== "bloom" && phase !== "hiding" && phase !== "after") || i < 0) return;
    finishTimers.current.forEach(clearTimeout);
    finishTimers.current = [];
    if (phase !== "bloom") setPhase("bloom");
    sfx.play("shift");
    const k = i - 1;
    setI(k); setSwap(true);
    later(() => { setText(k < 0 ? theme.loveIntro : reasons[k]); setSwap(false); }, 300);
  };

  const closeParty = () => {
    if (closing || !fireworksComplete) return;
    setClosing(true);
    later(() => { setPhase("after"); setClosing(false); }, 650);
  };

  const done = phase === "after";
  const small = !n ? null
    : done ? "Tap the tag to celebrate again"
    : car ? (i < 0 ? `Tap here or shift up for a reason · 0 of ${n}` : `Reason ${i + 1} of ${n} · ${i === n - 1 ? "redline… wait for it" : "shift to change gear"}`)
    : i < 0 ? `Tap the tag for a reason · 0 of ${n}`
    : `Reason ${i + 1} of ${n} · ${i === n - 1 ? "wait for it…" : "tap for the next"}`;

  return (
    <>
      <div className="love">
        {n > 0 && theme.id === "car" && (
          <div className={`cockpit s ${phase !== "bloom" ? "gone" : ""}`} style={st(0)}>
            <div className="gauge-tap" onClick={next} role="button" aria-label="Next reason"><Gauge gear={i + 1} n={n} /></div>
          </div>
        )}
        {n > 0 && theme.id !== "car" && (
          <div className="bouquet s" style={st(0)}>
            <div className={`bq ${phase !== "bloom" ? "gone" : ""}`} onClick={next}>
              <svg viewBox="0 0 300 300">
                {SPOTS.slice(0, n).map(([x, y], k) => (
                  <path key={k} d={`M150 290Q${(x + 150) / 2} ${y + 80} ${x} ${y}`} stroke="#6f8460" strokeWidth="2" fill="none" />
                ))}
                <path d="M128 246q22 10 44 0l-6 22h-32z" fill="url(#silk)" />
                <path d="M150 252c-24-18-40-6-26 4s26-4 26-4c24-18 40-6 26 4s-26-4-26-4z" fill="#d99b9e" />
              </svg>
              {SPOTS.slice(0, n).map(([x, y], k) => (
                <img key={k} src={asset(`assets/${TONES[k % 4]}.webp`)} alt=""
                  className={`bud ${k <= i ? "on" : ""}`}
                  style={{ left: `${(x / 300) * 100}%`, top: `${(y / 300) * 100}%` }} />
              ))}
            </div>
          </div>
        )}
        <div className="love-card s" style={st(1)}>
          <button className="tag paper" onClick={next}>
            <p className="eyebrow gold">{theme.loveEyebrow}</p>
            <p className={swap ? "swap" : ""}>{text}</p>
            {small && <small>{small}</small>}
          </button>
          {car && n > 0 && (
            <div className="gear-shifters" data-noswipe aria-label="Gear shifters">
              <button className="mini shift-down" onClick={previous} disabled={i < 0} aria-label="Shift down">
                <i className="bolt top-left" /><i className="bolt top-right" />
                <i className="bolt bottom-left" /><i className="bolt bottom-right" />
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
              </button>
              <button className="mini shift-up" onClick={next} disabled={i + 1 >= n} aria-label="Shift up">
                <i className="bolt top-left" /><i className="bolt top-right" />
                <i className="bolt bottom-left" /><i className="bolt bottom-right" />
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {phase === "party" && (
        <div className={`finale ${closing ? "closing" : ""}`} onClick={closeParty} data-noswipe role="dialog" aria-label={F.title || "Happy Birthday"}>
          <Fireworks key={round} reduce={reduce} onComplete={onFireworksComplete} />
          <div className="hb">
            {F.eyebrow && <p className="hb-eyebrow">{F.eyebrow}</p>}
            <h2 className="hb-title">{F.title || "Happy Birthday"}</h2>
            {F.subtitle && <p className="hb-sub">{F.subtitle}</p>}
            <small className="hb-tap">{fireworksComplete ? "Tap anywhere to continue" : "Enjoy the fireworks"}</small>
          </div>
        </div>
      )}
    </>
  );
}
