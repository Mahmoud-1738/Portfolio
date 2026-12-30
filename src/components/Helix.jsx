import { useAnimatedCanvas } from "../hooks/useAnimatedCanvas.js";

const TAU = Math.PI * 2;
const PERIOD = 16000;

// Every point has the same glow. Rasterize it once and scale it with the music.
let glow;
function pointGlow() {
  if (glow) return glow;
  glow = document.createElement("canvas");
  glow.width = glow.height = 100;
  const ctx = glow.getContext("2d");
  const bloom = ctx.createRadialGradient(50, 50, 0, 50, 50, 50);
  bloom.addColorStop(0, "#87dfff");
  bloom.addColorStop(0.28, "#379aff80");
  bloom.addColorStop(1, "#2185ff00");
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 100, 100);
  ctx.fillStyle = "#ebfaff";
  ctx.beginPath();
  ctx.arc(50, 50, 10, 0, TAU);
  ctx.fill();
  return glow;
}

// Project two opposing helices onto a diagonal axis. A strand's depth controls
// its brightness, and its cross-section opens into a fan of fine filaments.
function drawHelix(ctx, width, height, time, { bass, mid, high, beat }) {
  const phase = (TAU * (time % PERIOD)) / PERIOD;
  if (!width || !height) return;
  ctx.clearRect(0, 0, width, height);
  const portrait = width < height;
  const rise = height * (portrait ? 0.62 : 0.52);
  const length = Math.hypot(width, rise);
  const radius = Math.min(height * 0.115, length * 0.095);
  // Open the double helix on a kick without changing the spacing of its links.
  const spread = radius * (1 + 0.23 * bass + 0.32 * beat);
  const twist = 0.22 + 0.16 * mid;
  const pitch = Math.min(radius * 6.1, length * 0.44);
  const size = Math.min(1.5, Math.max(0.65, radius / 98));
  const step = pitch / 30;
  const limit = length / 2 + radius;
  const sprite = pointGlow();

  ctx.save();
  ctx.translate(width / 2, height * 0.47);
  ctx.rotate(-Math.atan2(rise, width));
  ctx.lineCap = "round";

  // The axis bows slightly, leaving space around the title and navigation.
  const bow = -radius * (0.38 + 0.24 * mid);
  const arcRate = TAU / length;
  const twistRate = TAU / pitch;
  const axis = (x) => bow * Math.sin(arcRate * x);
  const angle = (x) => twistRate * x - phase;
  const point = (x, strand, offset = 0) => {
    const a = angle(x) + strand + offset * twist;
    const r = spread * (1 + offset * 0.16);
    return axis(x) + r * Math.cos(a);
  };

  // Paired links turn edge-on at the crossings.
  for (let i = -Math.ceil(limit / step); i <= limit / step; i++) {
    const x = step * i;
    const from = point(x, 0);
    const to = point(x, Math.PI);
    const strength = Math.pow(Math.abs(Math.cos(angle(x))), 0.7);
    ctx.strokeStyle = `rgba(153,211,255,${0.46 * strength})`;
    ctx.lineWidth = 1.15 * size;
    ctx.beginPath();
    ctx.moveTo(x, from);
    ctx.lineTo(x, to);
    ctx.stroke();
  }

  for (const strand of [0, Math.PI]) {
    const ink = ctx.createLinearGradient(-limit, 0, limit, 0);
    for (let i = 0; i <= 64; i++) {
      const depth = Math.sin(angle(limit * (i / 32 - 1)) + strand);
      ink.addColorStop(
        i / 64,
        `rgba(${133 + depth * 77},${194 + depth * 42},255,${0.6 + 0.38 * depth})`,
      );
    }
    ctx.strokeStyle = ink;
    for (let j = -10; j <= 10; j++) {
      const t = j / 10;
      ctx.globalAlpha = j === 0 ? 1 : 0.55 - 0.32 * Math.abs(t);
      ctx.lineWidth = (j === 0 ? 1.8 : 0.8) * size;
      // Match the helix slope at both ends of each arc. Twelve smooth
      // curves per turn replace 144 short lines per filament.
      const stepX = pitch / 12;
      const handle = stepX / 3;
      const r = spread * (1 + t * 0.16);
      const offset = strand + t * twist;
      let prevY, prevSlope;
      ctx.beginPath();
      for (let x = -limit; x < limit + stepX; x += stepX) {
        const a = angle(x) + offset;
        const y = axis(x) + r * Math.cos(a);
        const slope =
          bow * arcRate * Math.cos(arcRate * x) - r * twistRate * Math.sin(a);
        if (prevY === undefined) ctx.moveTo(x, y);
        else
          ctx.bezierCurveTo(
            x - 2 * handle,
            prevY + prevSlope * handle,
            x - handle,
            y - slope * handle,
            x,
            y,
          );
        prevY = y;
        prevSlope = slope;
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (let i = -Math.ceil(limit / step); i <= limit / step; i++) {
      const x = i * step;
      const y = point(x, strand);
      const near = 0.5 + 0.5 * Math.sin(angle(x) + strand);
      const r = size * (1.45 + near * 1.65) * (1 + 0.65 * high);
      ctx.globalAlpha = 0.36 + 0.64 * near;
      ctx.drawImage(sprite, x - 5 * r, y - 5 * r, 10 * r, 10 * r);
    }
  }
  ctx.restore();
}

export default function Helix() {
  const ref = useAnimatedCanvas(drawHelix);
  return <canvas ref={ref} className="helix" aria-hidden="true" />;
}
