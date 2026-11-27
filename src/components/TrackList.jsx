import { sfx } from "../sound.js";

// Song picker for the playlist — tap a song to switch to it.
export default function TrackList({ music }) {
  if (!music?.tracks || music.tracks.length < 2) return null;
  return (
    <ol className="tracklist" data-noswipe>
      {music.tracks.map((t, i) => {
        const cur = i === music.idx;
        return (
          <li key={t.src}>
            <button className={cur ? "on" : ""} aria-current={cur ? "true" : undefined}
              onClick={() => { sfx.play("tap"); music.select(i); }}>
              <span className="tl-n" aria-hidden="true">
                {cur && music.playing ? <span className="eq"><i /><i /><i /></span> : i + 1}
              </span>
              <span className="tl-t"><b>{t.title}</b>{t.artist && <small>{t.artist}</small>}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
