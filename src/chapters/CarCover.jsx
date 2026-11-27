import { useState } from "react";
import { st } from "./_shared.js";
import { sfx } from "../sound.js";
import { theme } from "../themes.js";

// Car theme cover: press ENGINE START → engine sound, headlights on, road starts rolling.
export default function CarCover({ C, go, toast, music, onStart }) {
  const [on, setOn] = useState(false);
  const start = () => {
    if (on) return;
    setOn(true);
    sfx.play("engine");
    if (sfx.enabled) music?.play(); // inside the tap so phones allow sound
    onStart?.();
    toast("Starting the engine…");
    setTimeout(() => go(1), 1700);
  };
  return (
    <div className="cover car-cover">
      <p className="eyebrow s" style={st(0)}>{theme.coverEyebrow}</p>
      <h1 className="you s" style={st(1)}>{C.recipient}</h1>
      <button className={`start s ${on ? "on" : ""}`} style={st(2)} onClick={start} aria-label="Start the engine">
        <span className="ring" />
        <span className="face"><b>ENGINE</b><small>START · STOP</small></span>
      </button>
      <p className="script s" style={st(3)}>{C.closing ?? "with warm wishes,"} {C.from}</p>
      <p className="hint s" style={st(4)}>{on ? "Vroom…" : "Press the button to start"}</p>
    </div>
  );
}
