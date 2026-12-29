import Helix from "./Helix.jsx";
import { useAnimatedCanvas } from "../hooks/useAnimatedCanvas.js";
import "./Waves.css";

// Sample each half of the original Bézier ribbon so smaller travelling
// waves can ride on its surface. Both halves share the same phase at x=725.
function ribbon(ctx, t, y, left, mid, right, phase, music) {
  const x1 = 160 + 80 * t;
  const x2 = 310 - 80 * t;
  const x4 = 1140 + 80 * t;
  const x5 = 1260 - 20 * t;
  const y0 = 420 + 280 * t + left;
  const y1 = 682 - 40 * t + left;
  const y5 = 40 + 125 * t + right;
  const y6 = 315 - 200 * t + right;
  if (!music.mid && !music.high) {
    ctx.moveTo(-40, y0);
    ctx.bezierCurveTo(x1, y1, x2, y, 725, mid);
    ctx.bezierCurveTo(x4, 2 * mid - y, x5, y5, 1480, y6);
    return;
  }

  const steps = 24;
  let previousX, previousY;
  for (let j = 0; j <= 2 * steps; j++) {
    const second = j > steps;
    const u = second ? j / steps - 1 : j / steps;
    const v = 1 - u;
    const a = v * v * v,
      b = 3 * v * v * u,
      c = 3 * v * u * u,
      d = u * u * u;
    const x = second
      ? 725 * a + x4 * b + x5 * c + 1480 * d
      : -40 * a + x1 * b + x2 * c + 725 * d;
    const base = second
      ? mid * a + (2 * mid - y) * b + y5 * c + y6 * d
      : y0 * a + y1 * b + y * c + mid * d;
    const wave =
      base +
      58 * music.mid * Math.sin(x * 0.008 - phase * 1.65) +
      22 * music.high * Math.sin(x * 0.021 - phase * 2.4 + t * 3);
    if (!j) ctx.moveTo(x, wave);
    else
      ctx.quadraticCurveTo(
        previousX,
        previousY,
        (previousX + x) / 2,
        (previousY + wave) / 2,
      );
    previousX = x;
    previousY = wave;
  }
  ctx.lineTo(previousX, previousY);
}

function drawEcho(ctx, width, height, time, music) {
  if (!width || !height) return;
  const { bass, mid, high, beat } = music;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.scale(width / 1440, height / 800);
  const ink = ctx.createLinearGradient(0, 0, 1440, 0);
  ink.addColorStop(0, "#cde8ff");
  ink.addColorStop(0.28, "#81baff");
  ink.addColorStop(0.5, `rgba(98,155,255,${0.22 + 0.25 * mid})`);
  ink.addColorStop(0.8, "#96caff");
  ink.addColorStop(1, "#e1f4ff");
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.8, 820 / width);

  // The bass drives the wide arcs. A kick opens the strands at the crossing.
  const amplitude = 68 + 115 * bass;
  for (let i = 0; i < 60; i++) {
    const t = i / 59;
    const phase = time * 0.00115 - 3.2 * t;
    const left = amplitude * Math.sin(phase) - 86 * beat;
    const right = amplitude * Math.sin(phase - 2.45) + 86 * beat;
    const middle =
      425 + (30 + 70 * mid) * Math.sin(phase - 1.2) + 112 * beat * (t - 0.5);
    const y = 680 - 550 * t + left;
    ctx.globalAlpha =
      (0.13 + 0.55 * (1 - t) ** 2) * (1 + 0.22 * high + 0.2 * beat);
    ctx.beginPath();
    ribbon(ctx, t, y, left, middle, right, phase, music);
    ctx.stroke();
  }
  ctx.restore();
}

function EchoWave() {
  const ref = useAnimatedCanvas(drawEcho);
  return <canvas className="echo-wave" ref={ref} />;
}

export default function Waves({ helix = false }) {
  return (
    <div className="wave-sky" aria-hidden="true">
      {helix ? <Helix /> : <EchoWave />}
    </div>
  );
}
