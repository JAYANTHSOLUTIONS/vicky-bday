import { useMemo } from "react";

// Renders a hand-drawn SVG string (from art.js / carArt.js) inside any element.
// The {__html} object is memoized: React 19 re-inserts innerHTML whenever that object
// changes, which would wipe classes/animations applied to the drawing after mount.
export default function Art({ as: Tag = "div", html, ...props }) {
  const inner = useMemo(() => ({ __html: html }), [html]);
  return <Tag {...props} dangerouslySetInnerHTML={inner} />;
}
