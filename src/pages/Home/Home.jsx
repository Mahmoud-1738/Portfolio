import Waves from "../../components/Waves.jsx";
import { useEffect, useRef, useState } from "react";
import { Link } from "../../components/Link.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import Footer from "../../components/Footer.jsx";
import "./Home.css";

const slides = [
  {
    title: ["Portfolio", "Portfolio"],
    path: "/projects",
    action: ["View projects", "Bekijk werk"],
  },
  {
    title: ["Projects", "Projecten"],
    path: "/projects",
    action: ["Explore my work", "Bekijk projecten"],
  },
  {
    title: ["Services", "Diensten"],
    path: "/services",
    action: ["See pricing", "Bekijk tarieven"],
  },
  {
    title: ["About", "Over mij"],
    path: "/about",
    action: ["Get to know me", "Maak kennis"],
  },
  {
    title: ["Contact", "Contact"],
    path: "/contact",
    action: ["Get in touch", "Neem contact op"],
  },
];

function Arrow({ angle = 0 }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      style={{ transform: `rotate(${angle}deg)` }}
      aria-hidden="true"
    >
      <path d="M3 12h17M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Home() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchY = useRef(null);
  const { t } = useLanguage();
  const current = slides[index];
  const title = t(...current.title);
  const motionLabel = paused
    ? t("Play background animation", "Achtergrondanimatie afspelen")
    : t("Pause background animation", "Achtergrondanimatie pauzeren");
  usePageMeta(
    "",
    t(
      "Mahmoud Suliman, freelance web developer in Utrecht. Explore my projects, services and rates. I’m also open to internships and part-time roles.",
      "Mahmoud Suliman, freelance webdeveloper in Utrecht. Bekijk mijn projecten, diensten en tarieven. Ik sta ook open voor een stage of bijbaan.",
    ),
  );

  useEffect(() => {
    let lastWheel = -Infinity;
    function onWheel(event) {
      if (
        event.ctrlKey ||
        Math.abs(event.deltaY) < 6 ||
        document.documentElement.scrollHeight > window.innerHeight + 1
      )
        return;
      const elapsed = event.timeStamp - lastWheel;
      lastWheel = event.timeStamp;
      if (elapsed < 160) return;
      setIndex((i) =>
        Math.max(0, Math.min(slides.length - 1, i + Math.sign(event.deltaY))),
      );
    }
    function onKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
        event.key
      ];
      if (!step) return;
      if (
        document.documentElement.scrollHeight > innerHeight &&
        ["ArrowUp", "ArrowDown"].includes(event.key)
      )
        return;
      event.preventDefault();
      setIndex((i) => (i + step + slides.length) % slides.length);
    }
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function stepBy(step) {
    setIndex((i) => (i + step + slides.length) % slides.length);
  }

  return (
    <div className="home">
      <Waves helix paused={paused} />
      <section
        className="home-stage"
        onTouchStart={(e) => {
          touchY.current = e.touches.length === 1 ? e.touches[0].clientY : null;
        }}
        onTouchEnd={(e) => {
          if (
            touchY.current == null ||
            document.documentElement.scrollHeight > innerHeight
          )
            return;
          const delta = touchY.current - e.changedTouches[0].clientY;
          if (Math.abs(delta) > 40) stepBy(Math.sign(delta));
        }}
      >
        <h1 className="eyebrow home-role">
          <span className="sr-only">Mahmoud Suliman, </span>
          {t("Web Developer", "Webdeveloper")}
        </h1>
        <div className="home-destination">
          <Link
            to={current.path}
            className="home-title-link"
            aria-label={title}
          >
            <span className="home-word" key={index}>
              {[...title].map((letter, n) => (
                <span key={n} style={{ animationDelay: n * 24 + "ms" }}>
                  {letter === " " ? "\u00a0" : letter}
                </span>
              ))}
            </span>
          </Link>
          <div className="home-actions">
            <Link className="pill-link" to={current.path}>
              {t(...current.action)} <Arrow angle={-45} />
            </Link>
            {index === 0 && (
              <Link
                className="pill-link start-link"
                to="/contact?service=project"
              >
                {t("Start a project", "Start een project")}{" "}
                <Arrow angle={-45} />
              </Link>
            )}
          </div>
        </div>
      </section>
      <div className="slide-controls">
        <div className="explore-hint">
          <svg
            width="17"
            height="24"
            viewBox="0 0 17 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <rect x="1" y="1" width="15" height="22" rx="7.5" />
            <path d="M8.5 6v5" strokeWidth="1.5" />
          </svg>
          <span>{t("Scroll to explore", "Scroll verder")}</span>
          <span>{t("Swipe to explore", "Swipe verder")}</span>
        </div>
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
        <div className="slide-select">
          <span aria-live="polite" aria-atomic="true">
            <span className="sr-only">{title} </span>0{index + 1}{" "}
            <span className="slide-total">/ 0{slides.length}</span>
          </span>
          <button
            onClick={() => stepBy(-1)}
            aria-label={t("Previous slide", "Vorige dia")}
          >
            <Arrow angle={180} />
          </button>
          <button
            onClick={() => stepBy(1)}
            aria-label={t("Next slide", "Volgende dia")}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <div className="slide-progress">
        {slides.map(({ title }, i) => (
          <button
            key={title[0]}
            aria-label={t("Show ", "Toon ") + t(...title)}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <Footer home />
    </div>
  );
}

export default Home;
