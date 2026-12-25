import Waves from "../../components/Waves.jsx";
import { Link } from "react-router-dom";
import { useRef } from "react";
import Footer from "../../components/Footer.jsx";
import { useReveal } from "../../hooks/useReveal.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import myPhoto from "../../assets/myfoto.jpeg";
import "./About.css";

// simple line icons in the site's blue accent
const ICONS = {
  frontend: (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="8"
        y="12"
        width="56"
        height="44"
        rx="6"
        stroke="#6ea8ff"
        strokeWidth="3"
      />
      <line x1="8" y1="24" x2="64" y2="24" stroke="#6ea8ff" strokeWidth="3" />
      <circle cx="15" cy="18" r="1.8" fill="#6ea8ff" />
      <circle cx="21" cy="18" r="1.8" fill="#6ea8ff" />
      <path
        d="M28 34 L20 41 L28 48"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M44 34 L52 41 L44 48"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <line
        x1="38"
        y1="32"
        x2="34"
        y2="50"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  ),
  motion: (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M36 8 L62 22 V50 L36 64 L10 50 V22 Z"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M36 8 V36 M36 36 L62 22 M36 36 L10 22 M36 36 V64"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  ),
  backend: (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="12"
        y="10"
        width="48"
        height="16"
        rx="4"
        stroke="#6ea8ff"
        strokeWidth="3"
      />
      <rect
        x="12"
        y="28"
        width="48"
        height="16"
        rx="4"
        stroke="#6ea8ff"
        strokeWidth="3"
      />
      <rect
        x="12"
        y="46"
        width="48"
        height="16"
        rx="4"
        stroke="#6ea8ff"
        strokeWidth="3"
      />
      <circle cx="20" cy="18" r="2" fill="#6ea8ff" />
      <circle cx="20" cy="36" r="2" fill="#6ea8ff" />
      <circle cx="20" cy="54" r="2" fill="#6ea8ff" />
      <line
        x1="40"
        y1="18"
        x2="52"
        y2="18"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="40"
        y1="36"
        x2="52"
        y2="36"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="40"
        y1="54"
        x2="52"
        y2="54"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  ),
  seo: (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 58 A26 26 0 1 1 60 58"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <line
        x1="36"
        y1="52"
        x2="48"
        y2="30"
        stroke="#6ea8ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="36" cy="52" r="4" fill="#6ea8ff" />
    </svg>
  ),
};

const SERVICES = [
  {
    icon: ICONS.frontend,
    title: "Front-End",
    desc: "Building responsive interfaces with React and clean CSS — from layout to the last hover state.",
    list: [
      "React / Vite",
      "Responsive UI",
      "HTML & CSS",
      "JavaScript",
      "Components",
      "Accessibility",
    ],
  },
  {
    icon: ICONS.motion,
    title: "Animation & 3D",
    desc: "I use GSAP and Three.js to animate type, build scroll effects and add interactive models.",
    list: [
      "GSAP",
      "Scroll effects",
      "Micro-interactions",
      "Three.js / R3F",
      "Transitions",
      "Hover states",
    ],
  },
  {
    icon: ICONS.backend,
    title: "Back-End",
    desc: "I build APIs, connect forms to databases and give teams tools to edit their own content.",
    list: ["PHP", "APIs", "Databases", "Forms", "Integrations", "Deployment"],
  },
  {
    icon: ICONS.seo,
    title: "SEO & Performance",
    desc: "I write page descriptions, use semantic HTML and optimise images to keep pages light.",
    list: [
      "Meta tags",
      "Semantic HTML",
      "Alt text",
      "Lighthouse",
      "Image optimisation",
      "Loading speed",
    ],
  },
];

const STACK = ["PHP", "HTML", "JavaScript", "GSAP", "React", "Vite"];

// One repeating unit of the marquee.
function MarqueeUnit() {
  return (
    <>
      <span className="marquee__item">
        Learn. <span className="marquee__accent">Build.</span> Repeat
      </span>
      <span className="marquee__sep" aria-hidden="true" />
    </>
  );
}

function About() {
  const trackRef = useRef(null);
  const pageRef = useRef(null);
  useReveal(pageRef);
  usePageMeta(
    "About",
    "Mahmoud Suliman studies Creative Software Development at Grafisch Lyceum Utrecht and builds websites with React and PHP.",
  );

  const scroll = (dir) => {
    const track = trackRef.current;
    track.scrollBy({ left: dir * (track.firstElementChild.offsetWidth + 24) });
  };

  return (
    <div className="about-page" ref={pageRef}>
      {/* ---------- Hero ---------- */}
      <section className="about-hero wave-stage">
        <Waves />
        <div className="about-profile">
          <div className="about-copy">
            <p className="eyebrow">About me</p>
            <h1 className="about-big" data-reveal="zoom">
              MAHMOUD
            </h1>
            <p className="about-hero__sub" data-reveal>
              I’m Mahmoud Suliman, a web developer studying Creative Software
              Development at Grafisch Lyceum Utrecht. I’m looking for an
              internship or part-time role.
            </p>
            <Link to="/contact" className="pill-link">
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="about-portrait" data-reveal="zoom">
            <img src={myPhoto} alt="Mahmoud Suliman by the water at night" />
          </div>
        </div>
      </section>
      <section className="about-intro">
        <h2 className="about-intro__label" data-reveal="left">
          My approach
        </h2>
        <div className="about-intro__col" data-reveal>
          <p>
            I like working on the details people notice when they use a website.
            How quickly can someone find the next act at a festival? Can they
            place an order on a kiosk in their own language?
          </p>
          <p>
            I work mostly with React, JavaScript and PHP. My favourite part is
            the front end, especially layout, typography and motion.
          </p>
        </div>
        <div className="about-intro__col" data-reveal>
          <p>
            I built <Link to="/projects/Festival-App">U Festival</Link> on my
            own, from the live map to the schedule editor. For{" "}
            <Link to="/projects/Kiosk">Happy Herbivore</Link>, I worked with a
            team on a self-service kiosk and animated the welcome screen.
          </p>
          <p>
            I’m exploring 3D on the web with Three.js. You can try it by
            dragging the phone on the desktop{" "}
            <Link to="/projects">projects page</Link>.
          </p>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <section className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {/* two identical groups for a seamless loop */}
          <div className="marquee__group">
            {Array.from({ length: 4 }).map((_, i) => (
              <MarqueeUnit key={"a" + i} />
            ))}
          </div>
          <div className="marquee__group" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <MarqueeUnit key={"b" + i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="about-services">
        <div className="about-services__head">
          <h2 className="about-services__title" data-reveal="left">
            Services
          </h2>
          <div className="carousel-arrows">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous"
            >
              ‹
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next">
              ›
            </button>
          </div>
        </div>

        <div
          className="services-track"
          ref={trackRef}
          role="region"
          aria-label="Development services"
          tabIndex={0}
        >
          {SERVICES.map((s) => (
            <article className="svc-card" key={s.title} data-reveal>
              <div className="svc-card__img">{s.icon}</div>
              <h3 className="svc-card__title">{s.title}</h3>
              <p className="svc-card__desc">{s.desc}</p>
              <ul className="svc-card__list">
                {s.list.map((item) => (
                  <li key={item}>
                    <span className="svc-card__check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Tech stack ---------- */}
      <section className="about-stack">
        <p className="about-stack__label" data-reveal>
          Tools I use
        </p>
        <div className="stack-grid">
          {STACK.map((t) => (
            <div className="stack-cell" key={t} data-reveal="zoom">
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="about-cta">
        <div className="about-cta__card wave-stage">
          <Waves />
          <div className="about-cta__body">
            <span className="about-cta__logo" data-reveal="left">
              WORK WITH ME
            </span>
            <p className="about-cta__text" data-reveal>
              I’m interested in teams where developers and designers work side
              by side. I’d like to keep building web apps while learning more
              about visual effects and game art.
            </p>
            <Link className="about-contact pill-link" to="/contact">
              Get in touch ↗
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
