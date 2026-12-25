import { memo, useId, useSyncExternalStore } from "react";
import "./Waves.css";

const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
function onMotionChange(callback) {
  motion.addEventListener("change", callback);
  return () => motion.removeEventListener("change", callback);
}

// Keep the two fans connected while their crests travel in opposite directions.
function curve(t, x, y) {
  return `M-40 ${420 + 280 * t + y}
    C${160 + 80 * t + x} ${682 - 40 * t - y}
    ${310 - 80 * t + x} ${680 - 550 * t - y} 725 ${406 + 30 * t + x / 3}
    S${1260 - 20 * t + x} ${40 + 125 * t + y} 1480 ${315 - 200 * t - y}`;
}

const strands = Array.from({ length: 68 }, (_, i) => {
  const t = i / 67;
  const d = curve(t, 0, 0);
  return {
    d,
    opacity: 0.16 + 0.6 * (1 - t) ** 2,
    frames: [
      d,
      curve(t, 90, 90 - 45 * t),
      curve(t, -45, 10),
      curve(t, -95, -70 + 30 * t),
      d,
    ].join(";"),
  };
});

const Waves = memo(function Waves({ animated = false }) {
  const id = useId();
  const allowMotion = useSyncExternalStore(
    onMotionChange,
    () => motion.matches,
  );
  return (
    <div className="wave-sky" aria-hidden="true">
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
          {strands.map(({ d, opacity, frames }, i) => (
            <path key={i} d={d} opacity={opacity}>
              {animated && allowMotion && (
                <animate
                  attributeName="d"
                  values={frames}
                  dur="14s"
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;.25;.5;.75;1"
                  keySplines=".32 0 .58 1;.42 0 .58 1;.42 0 .58 1;.42 0 .68 1"
                />
              )}
            </path>
          ))}
        </g>
      </svg>
    </div>
  );
});
export default Waves;
