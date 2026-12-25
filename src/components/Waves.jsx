import Helix from "./Helix.jsx";
import { memo, useId } from "react";
import "./Waves.css";

// Interior pages keep the original static wave.
const strands = Array.from({ length: 68 }, (_, i) => {
  const t = i / 67;
  const d = `M-40 ${420 + 280 * t}
    C${160 + 80 * t} ${682 - 40 * t} ${310 - 80 * t} ${680 - 550 * t}
    725 ${406 + 30 * t} S${1260 - 20 * t} ${40 + 125 * t} 1480 ${315 - 200 * t}`;
  return { d, opacity: 0.16 + 0.6 * (1 - t) ** 2 };
});

const Waves = memo(function Waves({ helix = false, paused = false }) {
  const id = useId();
  return (
    <div className="wave-sky" aria-hidden="true">
      {helix ? (
        <Helix paused={paused} />
      ) : (
        <svg viewBox="0 0 1440 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={id}>
              <stop stopColor="#80c0ff" />
              <stop offset=".23" stopColor="#377aff" />
              <stop offset=".5" stopColor="#1c57fb" stopOpacity=".12" />
              <stop offset=".8" stopColor="#679bff" />
              <stop offset="1" stopColor="#96caff" />
            </linearGradient>
          </defs>
          <g fill="none" stroke={`url(#${id})`} strokeWidth=".85">
            {strands.map(({ d, opacity }, i) => (
              <path key={i} d={d} opacity={opacity} />
            ))}
          </g>
        </svg>
      )}
    </div>
  );
});
export default Waves;
