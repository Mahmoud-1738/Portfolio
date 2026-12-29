import { useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import playlist from "virtual:portfolio-music";
import { BackgroundContext } from "../hooks/useAnimatedCanvas.js";
import { useLanguage } from "../hooks/useLanguage.js";

export default function MusicControl({ preview, onReady, onFailure }) {
  const { t } = useLanguage();
  const { analyserRef } = useContext(BackgroundContext);
  const player = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const track = preview || playlist[index]?.src;
  const multiple = !preview && playlist.length > 1;

  useEffect(() => {
    const audio = player.current;
    return () => {
      audio?.pause();
      analyserRef.current?.context.close();
      analyserRef.current = null;
    };
  }, [analyserRef]);

  if (!track) return null;

  async function play() {
    const audio = player.current;
    setFailed(false);
    try {
      if (!analyserRef.current && window.AudioContext) {
        const context = new AudioContext();
        const meter = context.createAnalyser();
        meter.fftSize = 2048;
        // The animation smooths each band separately so beats stay sharp.
        meter.smoothingTimeConstant = 0;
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

  const next = multiple ? (index + 1) % playlist.length : 0;
  function advance() {
    // Change the source on the same element so the analyser and playback
    // permission survive track changes, including on mobile Safari.
    flushSync(() => setIndex(next));
    play();
  }

  const label = playing
    ? t("Pause music", "Muziek pauzeren")
    : t("Play music", "Muziek afspelen");
  const nextLabel = t("Next track", "Volgend nummer");
  return (
    <div className="music-player">
      <audio
        ref={player}
        src={track}
        loop={!multiple}
        preload={preview ? "auto" : "none"}
        onEnded={multiple ? advance : undefined}
        onCanPlay={onReady}
        onError={() => {
          setFailed(true);
          setPlaying(false);
          onFailure?.();
        }}
        onPlaying={() => setPlaying(true)}
        onPause={(event) => {
          if (!event.currentTarget.paused) return;
          setPlaying(false);
          analyserRef.current?.context.suspend();
        }}
      />
      <button
        type="button"
        className="music-toggle"
        onClick={() =>
          player.current.paused ? play() : player.current.pause()
        }
        title={preview ? label : `${label} · ${playlist[index].title}`}
        aria-label={label}
        aria-pressed={playing}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={playing ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 3v14l12-7z"} />
        </svg>
        {!preview && <span>{t("Music", "Muziek")}</span>}
      </button>
      {multiple && (
        <button
          type="button"
          className="music-next"
          onClick={advance}
          aria-label={nextLabel}
          title={`${nextLabel} · ${playlist[next].title}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 4v12l10-6zM14 4h3v12h-3z" />
          </svg>
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        {failed
          ? t("Music unavailable", "Muziek niet beschikbaar")
          : playing && !preview
            ? playlist[index].title
            : ""}
      </span>
    </div>
  );
}
