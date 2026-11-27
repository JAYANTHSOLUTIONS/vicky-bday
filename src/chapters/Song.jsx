import CdPlayer from "./CdPlayer.jsx";
import { useMemo } from "react";
import Art from "../components/Art.jsx";
import { vinylSVG } from "../art.js";
import { cassetteSVG } from "../carArt.js";
import { theme, label } from "../themes.js";
import { st } from "./_shared.js";
import TrackList from "../components/TrackList.jsx";
import { sfx } from "../sound.js";

// The record spins while the background music plays; its button pauses / resumes it.
export default function Song({ C, music }) {
  if (theme.id === "car") return <CdPlayer C={C} music={music} label={label("song")} />;
  const song = music?.track || {};
  const html = useMemo(() => (theme.id === "car" ? cassetteSVG(song.title) : vinylSVG(song.title)), [song.title]);
  const on = !!music?.playing;
  return (
    <>
      <p className="eyebrow s" style={st(0)}>{label("song")}</p>
      <Art className={`${theme.id === "car" ? "cassette" : "vinyl"} s ${on ? "playing" : ""}`} style={st(1)} html={html} />
      <div className="track s" style={st(2)}>
        {song.title && <><b>{song.title}</b><span>{song.artist}</span></>}
        <br />
        {music?.enabled && (
          <button className="play" onClick={() => { sfx.play(on ? "stop" : "needle"); music.toggle(); }} aria-label={on ? "Pause" : "Play"}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
              <path d={on ? "M7 4h4v16H7zM13 4h4v16h-4z" : "M7 4l13 8-13 8z"} />
            </svg>
          </button>
        )}
        <TrackList music={music} />
      </div>
    </>
  );
}
