import { isFreelance } from "../../portfolio.js";
import Waves from "../../components/Waves.jsx";
import { Link } from "../../components/Link.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { useRef } from "react";
import Footer from "../../components/Footer.jsx";
import { useReveal } from "../../hooks/useReveal.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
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

const SKILLS_EN = [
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

const SKILLS_NL = [
  {
    icon: ICONS.frontend,
    title: "Front-end",
    desc: "Ik bouw responsieve interfaces met React en CSS, van de indeling tot de interactie met knoppen.",
    list: [
      "React / Vite",
      "Responsief ontwerp",
      "HTML & CSS",
      "JavaScript",
      "Componenten",
      "Toegankelijkheid",
    ],
  },
  {
    icon: ICONS.motion,
    title: "Animatie en 3D",
    desc: "Met GSAP en Three.js maak ik bewegende tekst, scrolleffecten en interactieve modellen.",
    list: [
      "GSAP",
      "Scrolleffecten",
      "Micro-interacties",
      "Three.js / R3F",
      "Overgangen",
      "Hovereffecten",
    ],
  },
  {
    icon: ICONS.backend,
    title: "Back-end",
    desc: "Ik bouw API’s, verbind formulieren met databases en maak beheeromgevingen voor teams.",
    list: [
      "PHP",
      "API’s",
      "Databases",
      "Formulieren",
      "Koppelingen",
      "Publicatie",
    ],
  },
  {
    icon: ICONS.seo,
    title: "SEO en snelheid",
    desc: "Ik schrijf paginabeschrijvingen en gebruik semantische HTML en geoptimaliseerde afbeeldingen.",
    list: [
      "Metatags",
      "Semantische HTML",
      "Alt-teksten",
      "Lighthouse",
      "Webafbeeldingen",
      "Laadsnelheid",
    ],
  },
];
const STACK = ["PHP", "HTML", "JavaScript", "GSAP", "React", "Vite"];

// One repeating unit of the marquee.
function MarqueeUnit() {
  const { t } = useLanguage();
  return (
    <>
      <span className="marquee__item">
        {t("Learn.", "Leren.")}{" "}
        <span className="marquee__accent">{t("Build.", "Bouwen.")}</span>{" "}
        {t("Repeat", "Herhalen")}
      </span>
      <span className="marquee__sep" aria-hidden="true" />
    </>
  );
}

function About() {
  const { t, nl } = useLanguage();
  const trackRef = useRef(null);
  const pageRef = useRef(null);
  useReveal(pageRef);
  usePageMeta(
    t("About", "Over mij"),
    t(
      "Mahmoud Suliman studies Creative Software Development at Grafisch Lyceum Utrecht and builds websites with React and PHP.",
      "Mahmoud Suliman studeert Creative Software Development aan het Grafisch Lyceum Utrecht en bouwt websites met React en PHP.",
    ),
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
        <div className="about-copy">
          <p className="eyebrow">{t("About me", "Over mij")}</p>
          <h1 className="about-big" data-reveal="zoom">
            MAHMOUD
          </h1>
          <p className="about-hero__sub" data-reveal>
            {isFreelance
              ? t(
                  "I’m Mahmoud Suliman. I study Creative Software Development at Grafisch Lyceum Utrecht and I’m available for freelance web projects. I’m also looking for an internship or part-time role.",
                  "Ik ben Mahmoud Suliman. Ik studeer Creative Software Development aan het Grafisch Lyceum Utrecht en ben beschikbaar voor freelanceopdrachten. Ik zoek ook een stage of bijbaan.",
                )
              : t(
                  "I’m Mahmoud Suliman, a Creative Software Development student at Grafisch Lyceum Utrecht. I’m looking for a web development internship where I can build accessible interfaces and learn from other developers.",
                  "Ik ben Mahmoud Suliman en ik studeer Creative Software Development aan het Grafisch Lyceum Utrecht. Ik zoek een stage als webdeveloper waar ik toegankelijke websites kan bouwen en van andere ontwikkelaars kan leren.",
                )}
          </p>
          <Link
            to={isFreelance ? "/services" : "/projects"}
            className="pill-link"
          >
            {isFreelance
              ? t("Services and pricing", "Diensten en tarieven")
              : t("View my projects", "Bekijk mijn projecten")}{" "}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="about-intro">
        <h2 className="about-intro__label" data-reveal="left">
          {t("My approach", "Mijn aanpak")}
        </h2>
        <div className="about-intro__col" data-reveal>
          <p>
            {t(
              "I like working on the details people notice when they use a website. Can a child tap a bridge on a map and see it in a film? Can someone order food at a kiosk in their own language?",
              "Ik let op de details die voor bezoekers het verschil maken. Kan een kind op een brug op de kaart tikken en die meteen in een film zien? Kan iemand in de eigen taal bestellen bij een kiosk?",
            )}
          </p>
          <p>
            {t(
              "I work mostly with React, JavaScript and PHP. My favourite part is the front end, especially layout, typography and motion.",
              "Ik werk vooral met React, JavaScript en PHP. Het liefst werk ik aan de front-end, met name aan de indeling, typografie en animaties.",
            )}
          </p>
        </div>
        <div className="about-intro__col" data-reveal>
          <p>
            {t("For ", "Voor ")}
            <Link to="/projects/utrechts-archief">Het Utrechts Archief</Link>
            {t(
              ", I built a touchscreen prototype that synchronises a canal film with a map. I also built the CMS for archive staff. For ",
              " bouwde ik een prototype dat een film van de Oudegracht op een aanraakscherm koppelt aan een kaart. Ook maakte ik het CMS voor de archiefmedewerkers. Voor ",
            )}
            <Link to="/projects/Kiosk">Happy Herbivore</Link>
            {t(
              ", I worked with a team on a self-service kiosk and animated the welcome screen.",
              " werkte ik in een team aan een bestelzuil en maakte ik de welkomstanimatie.",
            )}
          </p>
          <p>
            {t(
              "I’m exploring 3D on the web with Three.js. On a computer, try dragging the phone on the ",
              "Ik experimenteer met 3D op het web met Three.js. Probeer op je computer de telefoon te draaien op de ",
            )}
            <Link to="/projects">{t("projects page", "projectenpagina")}</Link>.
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
            {t("Skills", "Vaardigheden")}
          </h2>
          <div className="carousel-arrows">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label={t("Previous", "Vorige")}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label={t("Next", "Volgende")}
            >
              ›
            </button>
          </div>
        </div>

        <div
          className="services-track"
          ref={trackRef}
          role="region"
          aria-label={t("Development skills", "Ontwikkelvaardigheden")}
          tabIndex={0}
        >
          {(nl ? SKILLS_NL : SKILLS_EN).map((s) => (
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
          {t("Tools I use", "Tools die ik gebruik")}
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
              {isFreelance
                ? t("WORK WITH ME", "SAMENWERKEN")
                : t("LET’S TALK", "KENNISMAKEN")}
            </span>
            <p className="about-cta__text" data-reveal>
              {isFreelance
                ? t(
                    "I’m looking for an internship or part-time role where I can work alongside developers and designers. I’d like to keep building web apps and learn more about visual effects and game art.",
                    "Ik zoek een stage of bijbaan waarin ik met ontwikkelaars en ontwerpers kan samenwerken. Ik wil webapps blijven bouwen en meer leren over visuele effecten en game art.",
                  )
                : t(
                    "During my internship, I’d like to work with designers and developers, learn through code reviews and see how a team takes a feature from a first sketch to release.",
                    "Tijdens mijn stage wil ik samenwerken met ontwerpers en ontwikkelaars, leren van codereviews en meewerken aan een functie van de eerste schets tot de release.",
                  )}
            </p>
            <Link
              className="about-contact pill-link"
              to={isFreelance ? "/contact?service=career" : "/contact"}
            >
              {isFreelance
                ? t("Discuss a role", "Bespreek een vacature")
                : t("Get in touch", "Neem contact op")}{" "}
              ↗
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
