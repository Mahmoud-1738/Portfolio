import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { createMusicMotion } from "../music/response.js";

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
  const animation = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width, height, frame, last;
    let visible = false;
    // Keep the current pose when motion is paused, including across resizes.
    const { pose, advance } = (animation.current ??= createMusicMotion());
    const paint = () => draw(ctx, width, height, pose.time, pose);
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(
        window.devicePixelRatio || 1,
        2,
        2400 / width,
        2400 / height,
      );
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      paint();
    };
    function tick(now) {
      if (last != null && now > last) {
        advance(analyserRef.current, now - last);
        paint();
      }
      last = now;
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
