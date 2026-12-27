import { useContext } from "react";
import { BackgroundContext } from "../hooks/useAnimatedCanvas.js";
import { useLanguage } from "../hooks/useLanguage.js";

export default function MotionToggle() {
  const { paused, setPaused } = useContext(BackgroundContext);
  const { t } = useLanguage();
  const motionLabel = paused
    ? t("Play background animation", "Achtergrondanimatie afspelen")
    : t("Pause background animation", "Achtergrondanimatie pauzeren");
  return (
    <button
      type="button"
      className="motion-toggle"
      aria-label={motionLabel}
      title={motionLabel}
      onClick={() => setPaused((value) => !value)}
    >
      <svg
        width="16"
        height="16"
        fill="currentColor"
        viewBox="0 0 16 16"
        aria-hidden="true"
      >
        <path
          d={
            paused
              ? "M4 2 L14 8 4 14 Z"
              : "M4 2 h2.5 v12 H4 Z M9.5 2 H12 v12 H9.5 Z"
          }
        />
      </svg>
    </button>
  );
}
