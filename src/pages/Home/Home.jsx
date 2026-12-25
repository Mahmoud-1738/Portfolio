import Waves from "../../components/Waves.jsx";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import Footer from "../../components/Footer.jsx";
import "./Home.css";

const slides = [
  { title: "Portfolio", path: "/projects", action: "View projects" },
  { title: "Projects", path: "/projects", action: "Explore my work" },
  { title: "About", path: "/about", action: "Get to know me" },
  { title: "Contact", path: "/contact", action: "Get in touch" },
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
  const current = slides[index];
  usePageMeta(
    "",
    "Mahmoud Suliman, a web developer studying in Utrecht. Explore my apps, websites and interactive projects.",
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
          <span className="sr-only">Mahmoud Suliman, </span>Web Developer
        </h1>
        <Link className="home-destination" to={current.path}>
          <span
            className="home-word"
            key={index}
            role="img"
            aria-label={current.title}
          >
            {[...current.title].map((letter, n) => (
              <span key={n} style={{ animationDelay: n * 24 + "ms" }}>
                {letter}
              </span>
            ))}
          </span>
          <span className="home-action">
            {current.action} <Arrow angle={-45} />
          </span>
        </Link>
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
          <span>Scroll to explore</span>
          <span>Swipe to explore</span>
        </div>
        <button
          type="button"
          className="motion-toggle"
          aria-label={
            paused ? "Play background animation" : "Pause background animation"
          }
          title={
            paused ? "Play background animation" : "Pause background animation"
          }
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
            <span className="sr-only">{current.title} </span>0{index + 1}{" "}
            <span className="slide-total">/ 0{slides.length}</span>
          </span>
          <button onClick={() => stepBy(-1)} aria-label="Previous slide">
            <Arrow angle={180} />
          </button>
          <button onClick={() => stepBy(1)} aria-label="Next slide">
            <Arrow />
          </button>
        </div>
      </div>
      <div className="slide-progress">
        {slides.map(({ title }, i) => (
          <button
            key={title}
            aria-label={`Show ${title}`}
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
