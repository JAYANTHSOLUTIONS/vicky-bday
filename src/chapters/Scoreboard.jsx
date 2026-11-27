import { st } from "./_shared.js";

const Flags = () => (
  <svg viewBox="0 0 80 40" aria-hidden="true">
    <defs><pattern id="chk" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><rect width="3" height="3" fill="#111"/><rect x="3" y="3" width="3" height="3" fill="#111"/></pattern></defs>
    <path d="M38 38L18 6" stroke="#cfd4da" strokeWidth="2"/><path d="M42 38L62 6" stroke="#cfd4da" strokeWidth="2"/>
    <path d="M18 6Q10 2 3 7L9 19Q16 14 24 17Z" fill="url(#chk)" stroke="#888" strokeWidth=".6"/>
    <path d="M62 6Q70 2 77 7L71 19Q64 14 56 17Z" fill="url(#chk)" stroke="#888" strokeWidth=".6"/>
  </svg>
);

/* "Your day" as a race scoreboard: LED dot-matrix digits ticking every second. */
export default function Scoreboard({ label, d, cells, future }) {
  return (
    <div className="sb s" style={st(0)}>
      <div className="sb-lamp l"><i /><i /><i /><i /></div>
      <div className="sb-lamp r"><i /><i /><i /><i /><i /></div>
      <div className="sb-crest"><Flags /></div>
      <div className="sb-board">
        <span className="sb-glow tl" /><span className="sb-glow tr" /><span className="sb-glow bl" /><span className="sb-glow br" />
        <p className="sb-title"><i className="chk" />{label}<i className="chk" /></p>
        <div className="sb-day"><b>{String(d.getDate()).padStart(2, "0")}</b></div>
        <div className="sb-month"><span>{d.toLocaleString("en", { month: "long" }).toUpperCase()} {d.getFullYear()}</span></div>
        <div className="sb-cells">
          {cells.map(([v, l]) => (
            <div className="sb-cell" key={l}><b>{String(v).padStart(l === "days" ? 1 : 2, "0")}</b><span>{l.toUpperCase()}</span></div>
          ))}
        </div>
        <p className="sb-foot"><i />{future ? "UNTIL THE DAY" : "DAYS OF YOU — AND COUNTING"}<i /></p>
      </div>
    </div>
  );
}
