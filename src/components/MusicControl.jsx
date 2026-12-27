import { useContext, useEffect, useRef, useState } from "react";
import { BackgroundContext } from "../hooks/useAnimatedCanvas.js";
import { useLanguage } from "../hooks/useLanguage.js";

// The file is optional. No player or media requests until a track is supplied.
const tracks = import.meta.glob("../assets/music.mp3", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});
const published = tracks["../assets/music.mp3"];

export default function MusicControl({ preview, onReady, onFailure }) {
  const track = preview || published;
  const { t } = useLanguage();
  const { analyserRef } = useContext(BackgroundContext);
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = player.current;
    return () => {
      audio?.pause();
      analyserRef.current?.context.close();
      analyserRef.current = null;
    };
  }, [analyserRef, track]);

  if (!track) return null;

  async function toggle() {
    const audio = player.current;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      if (!analyserRef.current && window.AudioContext) {
        const context = new AudioContext();
        const meter = context.createAnalyser();
        meter.fftSize = 1024;
        meter.smoothingTimeConstant = 0.88;
        const gain = context.createGain();
        gain.gain.value = 0.25;
        context.createMediaElementSource(audio).connect(meter);
        meter.connect(gain).connect(context.destination);
        analyserRef.current = meter;
      }
      if (!analyserRef.current) audio.volume = 0.25;
      await Promise.all([analyserRef.current?.context.resume(), audio.play()]);
    } catch (error) {
      if (error.name !== "AbortError") {
        audio.pause();
        setFailed(true);
      }
    }
  }

  const label = playing
    ? t("Pause music", "Muziek pauzeren")
    : t("Play music", "Muziek afspelen");
  return (
    <>
      <audio
        ref={player}
        src={track}
        loop
        preload={preview ? "auto" : "none"}
        onCanPlay={onReady}
        onError={() => {
          setFailed(true);
          setPlaying(false);
          onFailure?.();
        }}
        onPlaying={() => setPlaying(true)}
        onPause={() => {
          setPlaying(false);
          analyserRef.current?.context.suspend();
        }}
      />
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        title={label}
        aria-label={label}
        aria-pressed={playing}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2 9v2M6 6v8M10 3v14M14 7v6M18 9v2" />
        </svg>
      </button>
      {failed && (
        <span role="alert" className="sr-only">
          {t("Music unavailable", "Muziek niet beschikbaar")}
        </span>
      )}
    </>
  );
}
