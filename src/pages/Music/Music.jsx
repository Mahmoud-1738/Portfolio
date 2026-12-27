import { useEffect, useRef, useState } from "react";
import playlist from "virtual:portfolio-music";
import Waves from "../../components/Waves.jsx";
import MusicControl from "../../components/MusicControl.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import { inspectMp3, MAX_BYTES } from "../../music/mp3.js";
import "./Music.css";

const uploadUrl =
  "https://github.com/Mahmoud-1738/Portfolio/upload/main/src/assets";

export default function Music() {
  const { t } = useLanguage();
  const picker = useRef(null);
  const [file, setFile] = useState(null);
  const [checking, setChecking] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  usePageMeta(
    t("Portfolio music", "Portfoliomuziek"),
    t("Preview an MP3 on this device.", "Beluister een mp3 op dit apparaat."),
  );

  useEffect(() => {
    const url = file?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);

  const messages = {
    size: t("Choose a file up to 4 MB.", "Kies een bestand van maximaal 4 MB."),
    duration: t(
      "Choose a track between one second and five minutes.",
      "Kies een nummer van één seconde tot vijf minuten.",
    ),
    invalid: t(
      "Choose a playable MP3. Check the file format and try again.",
      "Kies een afspeelbare mp3. Controleer het bestandsformaat en probeer opnieuw.",
    ),
  };

  function clear() {
    setReady(false);
    setFile(null);
    setError("");
  }

  async function pick(event) {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected || checking) return;
    clear();
    setChecking(true);
    try {
      if (
        !/\.mp3$/i.test(selected.name) ||
        (selected.type && !["audio/mpeg", "audio/mp3"].includes(selected.type))
      )
        throw new Error("invalid");
      if (selected.size > MAX_BYTES) throw new Error("size");
      const { audio, seconds } = inspectMp3(
        new Uint8Array(await selected.arrayBuffer()),
      );
      if (!picker.current) return;
      const url = URL.createObjectURL(
        new Blob([audio], { type: "audio/mpeg" }),
      );
      setFile({ url, name: selected.name, seconds: Math.floor(seconds) });
    } catch (reason) {
      setError(
        reason.message === "size" || reason.message === "duration"
          ? reason.message
          : "invalid",
      );
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="music-page wave-stage">
      <Waves />
      <div className="music-panel">
        <p className="eyebrow">{t("Owner tools", "Beheer")}</p>
        <h1>{t("Portfolio music", "Portfoliomuziek")}</h1>
        <p>
          {t(
            "Only Mahmoud-1738 can publish music through GitHub. Visitors choose when to start listening.",
            "Alleen Mahmoud-1738 kan muziek publiceren via GitHub. Bezoekers kiezen zelf wanneer ze luisteren.",
          )}
        </p>
        {playlist.length > 0 && (
          <section className="music-card">
            <div className="playlist-heading">
              <h2>{t("Live playlist", "Live afspeellijst")}</h2>
              {!file && <MusicControl />}
            </div>
            <ol>
              {playlist.map(({ src, title }, index) => (
                <li key={src + index}>
                  <bdi>{title}</bdi>
                </li>
              ))}
            </ol>
          </section>
        )}
        <section className="music-card">
          <h2>{t("1. Preview your track", "1. Beluister je nummer")}</h2>
          <p>
            {t(
              "Choose an MP3 up to 4 MB and 5 minutes. The preview stays in this tab. The saved copy leaves out ID3 tags and cover art.",
              "Kies een mp3 van maximaal 4 MB en 5 minuten. Het voorbeeld blijft in dit tabblad. De opgeslagen kopie bevat geen ID3-tags of albumhoes.",
            )}
          </p>
          <input
            ref={picker}
            type="file"
            accept=".mp3,audio/mpeg"
            hidden
            onChange={pick}
          />
          {file && (
            <div className="music-preview">
              <MusicControl
                key={file.url}
                preview={file.url}
                onReady={() => setReady(true)}
                onFailure={() => {
                  setReady(false);
                  setError("invalid");
                }}
              />
              <bdi>{file.name}</bdi>
              <span>
                {Math.floor(file.seconds / 60)}:
                {String(file.seconds % 60).padStart(2, "0")}
              </span>
            </div>
          )}
          {error && (
            <p className="music-error" role="alert">
              {messages[error]}
            </p>
          )}
          <div className="music-actions">
            <button
              type="button"
              className="pill-link"
              disabled={checking}
              onClick={() => picker.current.click()}
            >
              {checking
                ? t("Checking…", "Controleren…")
                : file
                  ? t("Choose another MP3", "Andere mp3 kiezen")
                  : t("Choose MP3", "Mp3 kiezen")}
            </button>
            {file && (
              <button type="button" className="music-clear" onClick={clear}>
                {t("Clear preview", "Voorbeeld wissen")}
              </button>
            )}
          </div>
        </section>
        <section className="music-card">
          <h2>{t("2. Publish with GitHub", "2. Publiceer via GitHub")}</h2>
          <p>
            {t(
              "Save the copy, select it on GitHub and commit to main. Use a new filename to add a track or use the same name to replace one. The newest upload plays first.",
              "Sla de kopie op, selecteer die op GitHub en commit naar main. Gebruik een nieuwe bestandsnaam om een nummer toe te voegen of dezelfde naam om het te vervangen. Het nieuwste nummer speelt als eerste.",
            )}
          </p>
          <p>
            {t(
              "Only share music you can publish. The file will be public and stay in the repository history.",
              "Deel alleen muziek die je mag publiceren. Het bestand wordt openbaar en blijft in de geschiedenis van de repository staan.",
            )}
          </p>
          {file && ready && !error && (
            <div className="music-actions">
              <a className="pill-link" download={file.name} href={file.url}>
                {t("Save MP3", "Bewaar mp3")} ↓
              </a>
              <a
                className="music-upload"
                href={uploadUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Upload on GitHub", "Uploaden op GitHub")} ↗
              </a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
