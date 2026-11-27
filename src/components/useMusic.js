import { useCallback, useEffect, useRef, useState } from "react";

/* Background music playlist.
   - starts when the cover is tapped (phones only allow sound after a tap)
   - plays the songs in order and loops the playlist; one song alone loops itself
   - fades in/out, switching songs crossfades, pauses while the tab is hidden
   tracks: [{ src, title, artist }] with src already resolved to a URL */
export function useMusic(tracks = [], volume = 0.7) {
  const el = useRef(null), fadeT = useRef(0), resume = useRef(false), wantPlay = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const idxRef = useRef(0);
  const list = useRef(tracks); list.current = tracks;

  const fade = (to, ms, done) => {
    const a = el.current; if (!a) return;
    clearInterval(fadeT.current);
    const from = a.volume, steps = Math.max(1, Math.round(ms / 40)); let k = 0;
    fadeT.current = setInterval(() => {
      k++; a.volume = Math.min(1, Math.max(0, from + (to - from) * (k / steps)));
      if (k >= steps) { clearInterval(fadeT.current); done && done(); }
    }, 40);
  };

  // load song i into the player; keep playing if we were playing
  const load = useCallback((i, autoplay) => {
    const a = el.current, t = list.current[i]; if (!a || !t) return;
    idxRef.current = i; setIdx(i);
    a.src = t.src; a.loop = list.current.length === 1;
    if (autoplay) { a.volume = 0; a.play().then(() => fade(volume, 900)).catch(() => {}); }
  }, [volume]);

  useEffect(() => {
    if (!tracks.length) return;
    const a = new Audio();
    a.preload = "auto";
    const on = () => setPlaying(true), off = () => setPlaying(false);
    const ended = () => load((idxRef.current + 1) % list.current.length, true);   // next song, playlist loops
    a.addEventListener("play", on); a.addEventListener("pause", off); a.addEventListener("ended", ended);
    el.current = a;
    a.src = tracks[0].src; a.loop = tracks.length === 1;
    const vis = () => {
      if (document.hidden) { resume.current = !a.paused; a.pause(); }
      else if (resume.current) { a.play().catch(() => {}); resume.current = false; }
    };
    document.addEventListener("visibilitychange", vis);
    return () => { a.pause(); document.removeEventListener("visibilitychange", vis); el.current = null; };
  }, [tracks.length]); // eslint-disable-line

  const play = useCallback(() => {
    const a = el.current; if (!a || !a.paused) return;
    wantPlay.current = true;
    a.volume = 0;
    a.play().then(() => fade(volume, 1800)).catch(() => {});
  }, [volume]);

  const pause = useCallback(() => {
    const a = el.current; if (!a || a.paused) return;
    wantPlay.current = false;
    fade(0, 500, () => a.pause());
  }, []);

  const toggle = useCallback(() => (el.current && !el.current.paused ? pause() : play()), [play, pause]);

  // switch to song i (crossfade if something is playing)
  const select = useCallback((i) => {
    const a = el.current; if (!a || !list.current.length) return;
    i = ((i % list.current.length) + list.current.length) % list.current.length;
    if (i === idxRef.current) { if (a.paused) play(); return; }
    if (!a.paused) fade(0, 300, () => load(i, true));
    else load(i, true);
  }, [load, play]);
  const next = useCallback(() => select(idxRef.current + 1), [select]);
  const prev = useCallback(() => {
    const a = el.current;
    if (a && a.currentTime > 3) { a.currentTime = 0; return; }   // like any player: restart first
    select(idxRef.current - 1);
  }, [select]);

  // timeline helpers: current time / duration (seconds) and seeking
  const time = useCallback(() => { const a = el.current; return a ? [a.currentTime || 0, isFinite(a.duration) ? a.duration : 0] : [0, 0]; }, []);
  const seek = useCallback((t) => { const a = el.current; if (a && isFinite(a.duration)) a.currentTime = Math.max(0, Math.min(a.duration - 0.05, t)); }, []);

  return { enabled: tracks.length > 0, playing, play, pause, toggle, time, seek,
           tracks, idx, track: tracks[idx] || {}, select, next, prev };
}
