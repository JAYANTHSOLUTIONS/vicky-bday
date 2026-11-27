import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Art from "../components/Art.jsx";
import { mapSVG } from "../art.js";
import { st } from "./_shared.js";
import { theme, label } from "../themes.js";
import { sfx } from "../sound.js";

const VISIBLE = 270; // px of the sheet showing when collapsed (incl. the part behind the dock)

export default function Places({ C }) {
  const P = C.places || [];
  const sheet = useRef(null), mapRef = useRef(null);
  const [closed, setClosed] = useState(0);
  const [y, setY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);

  useLayoutEffect(() => {
    const measure = () => {
      const c = Math.max(0, sheet.current.offsetHeight - VISIBLE);
      setClosed(c); setY(c);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const down = (e) => {
    if (y === 0 && e.target.closest(".plist button")) return;
    drag.current = { sy: e.clientY, y0: y, moved: false };
    setDragging(true);
    sheet.current.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const dy = e.clientY - d.sy;
    if (Math.abs(dy) > 4) d.moved = true;
    setY(Math.min(closed, Math.max(0, d.y0 + dy)));
  };
  const up = () => {
    const d = drag.current; if (!d) return;
    drag.current = null; setDragging(false);
    const open = d.moved ? y < closed * 0.55 : d.y0 !== 0;
    if (open !== (d.y0 === 0)) sfx.play(open ? "sheetUp" : "sheetDown");
    setY(open ? 0 : closed);
  };
  const highlight = (k) => {
    sfx.play("pin");
    mapRef.current?.querySelectorAll(".pin").forEach((p) => p.classList.toggle("hot", +p.dataset.k === k));
    setY(closed);
  };

  return (
    <>
      {P.length > 0 && <Art ref={mapRef} className="map paper s" style={st(0)} html={mapSVG(P, theme.id)} />}
      <section ref={sheet} data-noswipe
        className={`sheetx ${dragging ? "dragging" : ""} ${y < closed * 0.6 ? "open" : ""}`}
        style={{ transform: `translateY(${y}px)` }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="grab" />
        <p className="eyebrow">On the map</p>
        <h2 className="title">{label("places")}</h2>
        <p className="lede">{P.length ? "Drag up to see the places that shaped you." : "The places that shaped you will appear here on the map."}</p>
        {P.length > 0 && (
          <ul className="plist">
            {P.map((p, k) => (
              <li key={k}><button onClick={() => highlight(k)}><i>{k + 1}</i><span><b>{p.name}</b>{p.note}</span></button></li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
