import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { createMusicResponse } from "../music/response.js";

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
  const response = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width, height, frame, last;
    let visible = false;
    // Keep the current pose when motion is paused, including across resizes.
    const music = (response.current ??= createMusicResponse());
    const paint = () => draw(ctx, width, height, elapsed.current, music.levels);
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
      const active = analyserRef.current?.context.state === "running";
      if (now - last >= 1000 / (active ? 60 : 30) - 1) {
        const dt = Math.min(now - last, 100);
        const { bass, mid, beat } = music.sample(analyserRef.current, dt);
        // Integrate speed so a drum hit moves the wave forward without
        // snapping it backwards when the sound fades.
        elapsed.current += dt * (1 + mid + 0.6 * bass + 2.6 * beat);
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
