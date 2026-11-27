import { useEffect, useRef, useState } from "react";
import { sfx } from "../sound.js";
import { st } from "./_shared.js";
import TrackList from "../components/TrackList.jsx";

const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const HUBS = ["#c4061a", "#1f6fff", "#ffb020", "#16a34a", "#9b5cff"]; // hub colour per song
// song change (ms): old tyre rolls out → new tyre drops in from the top
const PIT = [["out", 0], ["drop", 600], ["idle", 1250]];

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* Car theme "Now playing": a black racing tyre on an alloy wheel that spins with the music,
   a media-player timeline (drag or tap to seek), previous / play / next, and the song list. */
export default function CdPlayer({ C, music, label }) {
  const song = music?.track || {};
  const on = !!music?.playing;
  const [[cur, dur], setT] = useState([0, 0]);
  const bar = useRef(null), dragging = useRef(false);

  // tyre swap whenever the song changes
  const [pit, setPit] = useState("idle");
  const [shown, setShown] = useState(music?.idx ?? 0);     // which song's tyre is on the car
  const firstIdx = useRef(music?.idx), timers = useRef([]);
  useEffect(() => {
    const idx = music?.idx ?? 0;
    if (idx === firstIdx.current) return;
    firstIdx.current = idx;
    timers.current.forEach(clearTimeout); timers.current = [];
    if (reduce) { setShown(idx); return; }
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    PIT.forEach(([ph, ms]) => at(ms, () => setPit(ph)));
    at(0, () => sfx.play("passby"));
    at(600, () => setShown(idx));
    at(990, () => sfx.play("thud"));
  }, [music?.idx]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (!music?.enabled) return;
    const tick = () => { if (!dragging.current) setT(music.time()); };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [music]);

  const at = (e) => { const r = bar.current.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (dur || 0); };
  const down = (e) => { if (!dur) return; dragging.current = true; bar.current.setPointerCapture(e.pointerId); setT([at(e), dur]); };
  const move = (e) => { if (dragging.current) setT([at(e), dur]); };
  const up = (e) => { if (!dragging.current) return; dragging.current = false; const t = at(e); music.seek(t); setT([t, dur]); sfx.play("tap"); };
  const skip = (d) => { const [c] = music.time(); music.seek(c + d); setT(music.time()); sfx.play("tap"); };
  const key = (e) => { if (e.key === "ArrowRight") skip(5); if (e.key === "ArrowLeft") skip(-5); };
  const pct = dur ? (cur / dur) * 100 : 0;

  return (
    <>
      <p className="eyebrow s" style={st(0)}>{label}</p>
      <div className={`pit s ph-${pit}`} style={{ ...st(1), "--hub": HUBS[shown % HUBS.length] }} aria-hidden="true">
        <div className={`tyre-wrap ${on ? "playing" : ""}`}>
          <div className="tyre"><div className="rim"><div className="hub" /></div></div>
          <div className="tyre-glare" />
        </div>
      </div>
      <div className="mp s" style={st(2)}>
        <div className="mp-meta"><b>{song.title || "No song yet"}</b>{song.artist && <span>{song.artist}</span>}</div>
        <div className="mp-bar" ref={bar} data-noswipe role="slider" tabIndex={0} aria-label="Seek"
          aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(cur)} aria-valuetext={`${fmt(cur)} of ${fmt(dur)}`}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
          <div className="mp-track"><div className="mp-fill" style={{ width: `${pct}%` }} /></div>
          <div className="mp-thumb" style={{ left: `${pct}%` }} />
        </div>
        <div className="mp-times"><span>{fmt(cur)}</span><span>{dur ? fmt(dur) : "--:--"}</span></div>
        {music?.enabled && (
          <div className="mp-ctrls">
            <button className="mp-skip" onClick={() => { sfx.play("tap"); music.prev(); }} aria-label="Previous song">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.5v14H6zM20 5v14L9.5 12z" /></svg>
            </button>
            <button className="play" onClick={() => { sfx.play(on ? "stop" : "needle"); music.toggle(); }} aria-label={on ? "Pause" : "Play"}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d={on ? "M7 4h4v16H7zM13 4h4v16h-4z" : "M7 4l13 8-13 8z"} /></svg>
            </button>
            <button className="mp-skip" onClick={() => { sfx.play("tap"); music.next(); }} aria-label="Next song">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 5H18v14h-2.5zM4 5v14l10.5-7z" /></svg>
            </button>
          </div>
        )}
        <TrackList music={music} />
      </div>
    </>
  );
}
