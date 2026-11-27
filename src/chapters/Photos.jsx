import { useMemo, useState } from "react";
import { asset, reseed, R } from "../art.js";
import { st } from "./_shared.js";
import { sfx } from "../sound.js";

export default function Photos({ C }) {
  const P = C.photos || [];
  const tilt = useMemo(() => { reseed(8); return P.map(() => [R(-7, 7), R(-8, 8), R(-6, 6)]); }, [P]);
  const [order, setOrder] = useState(() => P.map((_, k) => k)); // order[0] is on top
  const [flying, setFlying] = useState(-1);

  if (!P.length) return <p className="empty s">This letter has no photos yet.</p>;

  const next = () => {
    if (flying >= 0) return;
    const top = order[0];
    sfx.play("photo");
    setFlying(top);
    setTimeout(() => { setOrder((o) => [...o.slice(1), o[0]]); setFlying(-1); }, 550);
  };

  return (
    <>
      <div className="stack s" style={st(0)} data-noswipe onClick={next}>
        {P.map((p, k) => {
          const [r, x, y] = tilt[k];
          return (
            <figure key={k} className={`pola ${flying === k ? "fly" : ""}`}
              style={{ zIndex: P.length - order.indexOf(k), transform: `rotate(${r}deg) translate(${x}px, ${y}px)` }}>
              {p.src ? <img className="ph" src={asset(p.src)} alt={p.caption} /> : <div className="ph" />}
              <figcaption>{p.caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <p className="hint s" style={st(1)}>Tap the photo to see the next one</p>
    </>
  );
}
