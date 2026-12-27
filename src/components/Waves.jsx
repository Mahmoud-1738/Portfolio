import Helix from "./Helix.jsx";
import { useAnimatedCanvas } from "../hooks/useAnimatedCanvas.js";
import "./Waves.css";

const spectrum = new Uint8Array(16);

function drawEcho(ctx, width, height, time, analyser) {
  if (!width || !height) return;
  let bass = 0;
  if (analyser?.context.state === "running") {
    analyser.getByteFrequencyData(spectrum);
    bass = (spectrum[1] + spectrum[2] + spectrum[3]) / (3 * 255);
  }
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.scale(width / 1440, height / 800);
  const ink = ctx.createLinearGradient(0, 0, 1440, 0);
  ink.addColorStop(0, "#cde8ff");
  ink.addColorStop(0.28, "#81baff");
  ink.addColorStop(0.5, "rgba(98,155,255,0.22)");
  ink.addColorStop(0.8, "#96caff");
  ink.addColorStop(1, "#e1f4ff");
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(0.8, 820 / width);

  // Offset each strand in time so a crest travels through the whole ribbon.
  const amplitude = 68 + 72 * bass;
  for (let i = 0; i < 60; i++) {
    const t = i / 59;
    const phase = time * 0.00115 - 3.2 * t;
    const left = amplitude * Math.sin(phase);
    const right = amplitude * Math.sin(phase - 2.45);
    const mid = 425 + 30 * Math.sin(phase - 1.2);
    const y = 680 - 550 * t + left;
    ctx.globalAlpha = (0.13 + 0.55 * (1 - t) ** 2) * (1 + 0.3 * bass);
    ctx.beginPath();
    ctx.moveTo(-40, 420 + 280 * t + left);
    ctx.bezierCurveTo(
      160 + 80 * t,
      682 - 40 * t + left,
      310 - 80 * t,
      y,
      725,
      mid,
    );
    // Reflect the previous control point to keep the middle tangent smooth.
    ctx.bezierCurveTo(
      1140 + 80 * t,
      2 * mid - y,
      1260 - 20 * t,
      40 + 125 * t + right,
      1480,
      315 - 200 * t + right,
    );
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
