import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";

const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
function onMotionChange(callback) {
  motion.addEventListener("change", callback);
  return () => motion.removeEventListener("change", callback);
}

export const BackgroundContext = createContext(null);

export function useAnimatedCanvas(draw) {
  const { paused, analyserRef } = useContext(BackgroundContext);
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
    let visible = false;
    const paint = () =>
      draw(ctx, width, height, elapsed.current, analyserRef.current);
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
        elapsed.current = elapsed.current + Math.min(now - last, 100);
        last = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function syncPlayback() {
      cancelAnimationFrame(frame);
      last = null;
      if (visible && allowMotion && !paused && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [paused, allowMotion, draw, analyserRef]);

  return ref;
}
