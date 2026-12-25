import { useEffect, useRef, useSyncExternalStore } from "react";

const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
function onMotionChange(callback) {
  motion.addEventListener("change", callback);
  return () => motion.removeEventListener("change", callback);
}

const TAU = Math.PI * 2;
const PERIOD = 16000;

// Project two opposing helices onto a diagonal axis. A strand's depth controls
// its brightness, and its cross-section opens into a fan of fine filaments.
function drawHelix(ctx, width, height, phase) {
  if (!width || !height) return;
  ctx.clearRect(0, 0, width, height);
  const portrait = width < height;
  const rise = height * (portrait ? 0.62 : 0.52);
  const length = Math.hypot(width, rise);
  const radius = Math.min(height * 0.115, length * 0.095);
  const pitch = Math.min(radius * 6.1, length * 0.44);
  const size = Math.min(1.5, Math.max(0.65, radius / 98));
  const step = pitch / 30;
  const limit = length / 2 + radius;

  ctx.save();
  ctx.translate(width / 2, height * 0.47);
  ctx.rotate(-Math.atan2(rise, width));
  ctx.lineCap = "round";

  // The axis bows slightly, leaving space around the title and navigation.
  const axis = (x) => -radius * 0.38 * Math.sin((TAU * x) / length);
  const angle = (x) => (TAU * x) / pitch - phase;
  const point = (x, strand, offset = 0) => {
    const a = angle(x) + strand + offset * 0.22;
    const r = radius * (1 + offset * 0.16);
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
      ctx.beginPath();
      for (let x = -limit; x <= limit; x += pitch / 144) {
        ctx.lineTo(x, point(x, strand, t));
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (let i = -Math.ceil(limit / step); i <= limit / step; i++) {
      const x = i * step;
      const y = point(x, strand);
      const near = 0.5 + 0.5 * Math.sin(angle(x) + strand);
      const r = size * (1.45 + near * 1.65);
      const bloom = ctx.createRadialGradient(x, y, 0, x, y, 5 * r);
      bloom.addColorStop(0, "#87dfff");
      bloom.addColorStop(0.28, "#379aff80");
      bloom.addColorStop(1, "#2185ff00");
      ctx.globalAlpha = 0.36 + 0.64 * near;
      ctx.fillStyle = bloom;
      ctx.fillRect(x - 5 * r, y - 5 * r, 10 * r, 10 * r);
      ctx.fillStyle = "#ebfaff";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
}

export default function Helix({ paused }) {
  const allowMotion = useSyncExternalStore(
    onMotionChange,
    () => motion.matches,
  );
  const ref = useRef(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width, height, frame, last;
    const paint = () =>
      drawHelix(ctx, width, height, (TAU * elapsed.current) / PERIOD);
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2, 2400 / width);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      paint();
    };
    function tick(now) {
      if (last == null) last = now;
      if (now - last >= 1000 / 30 - 1) {
        elapsed.current =
          (elapsed.current + Math.min(now - last, 100)) % PERIOD;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function syncPlayback() {
      cancelAnimationFrame(frame);
      last = null;
      if (allowMotion && !paused && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [paused, allowMotion]);

  return <canvas ref={ref} className="helix" aria-hidden="true" />;
}
