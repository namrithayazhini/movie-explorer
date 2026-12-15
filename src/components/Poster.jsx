import { useState } from "react";

export default function Poster({ src, title }) {
  const [broken, setBroken] = useState(false);
  if (!src || src === "N/A" || broken) return <div className="poster empty">No poster</div>;
  return <img className="poster" src={src} alt={`${title} poster`} onError={() => setBroken(true)} />;
}
