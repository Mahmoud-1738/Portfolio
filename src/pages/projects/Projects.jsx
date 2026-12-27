import Waves from "../../components/Waves.jsx";
import phonePreview from "../../assets/phone-preview.webp";
import { lazy, useState, useSyncExternalStore, Suspense } from "react";
import { Link } from "../../components/Link.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { getProjects } from "../../data/projects.js";
import Footer from "../../components/Footer.jsx";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./Projects.css";

const Phone = lazy(() => import("../../components/Phone.jsx"));

const phoneQuery = window.matchMedia(
  "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
);
function onPhoneChange(update) {
  phoneQuery.addEventListener("change", update);
  return () => phoneQuery.removeEventListener("change", update);
}

function Projects() {
  const [view, setView] = useState("grid"); // "single" | "list" | "grid"
  const [sortDesc, setSortDesc] = useState(true);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const { lang, t } = useLanguage();
  usePageMeta(
    t("Projects", "Projecten"),
    t(
      "Selected work and projects by Mahmoud.",
      "Een selectie van het werk van Mahmoud.",
    ),
  );

  const q = query.trim().toLowerCase();
  const allProjects = getProjects(lang);
  const hasMultipleTypes = new Set(allProjects.map((p) => p.teamType)).size > 1;
  const projects = allProjects
    .filter(
      (p) =>
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.services.some((s) => s.toLowerCase().includes(q))) &&
        (!type || type === p.teamType),
    )
    .sort((a, b) => (sortDesc ? b.year - a.year : a.year - b.year));

  const services = (p) =>
    p.services.map((s) => (
      <span className="service-tag" key={s}>
        {s}
      </span>
    ));

  const showPhone = useSyncExternalStore(
    onPhoneChange,
    () => phoneQuery.matches,
  );

  return (
    <div className="projects-page">
      <section className="projects-hero wave-stage">
        <Waves />
        <div className="projects-composition">
          <div className="projects-intro">
            <p className="eyebrow">{t("Selected work", "Uitgelicht werk")}</p>
            <h1 className="projects-big">{t("PROJECTS", "PROJECTEN")}</h1>
            <a className="pill-link" href="#work">
              {t("Browse work", "Bekijk werk")}{" "}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="projects-phone-slot" aria-hidden="true">
            <img className="phone-preview" alt="" src={phonePreview} />
            {showPhone && (
              <Suspense fallback={null}>
                <Phone />
              </Suspense>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Toolbar ---------- */}
      <div id="work" className="projects-toolbar">
        <div className="view-toggle">
          <span className="view-toggle__label">{t("View", "Weergave")}</span>

          <button
            type="button"
            className={"view-btn" + (view === "single" ? " is-active" : "")}
            onClick={() => setView("single")}
            aria-label={t("Single view", "Detailweergave")}
            aria-pressed={view === "single"}
          >
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
              <rect
                x="1"
                y="1"
                width="18"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>

          <button
            type="button"
            className={"view-btn" + (view === "list" ? " is-active" : "")}
            onClick={() => setView("list")}
            aria-label={t("List view", "Lijstweergave")}
            aria-pressed={view === "list"}
          >
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
              <rect
                x="1"
                y="2"
                width="18"
                height="3"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="1"
                y="7"
                width="18"
                height="3"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="1"
                y="12"
                width="18"
                height="3"
                rx="1.5"
                fill="currentColor"
              />
            </svg>
          </button>

          <button
            type="button"
            className={"view-btn" + (view === "grid" ? " is-active" : "")}
            onClick={() => setView("grid")}
            aria-label={t("Grid view", "Rasterweergave")}
            aria-pressed={view === "grid"}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect
                x="1"
                y="1"
                width="6.5"
                height="6.5"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="10.5"
                y="1"
                width="6.5"
                height="6.5"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="1"
                y="10.5"
                width="6.5"
                height="6.5"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="10.5"
                y="10.5"
                width="6.5"
                height="6.5"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>

        <div className="toolbar-filters">
          <label className="search">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="6.5"
                cy="6.5"
                r="5"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <line
                x1="10.5"
                y1="10.5"
                x2="14"
                y2="14"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              aria-label={t("Search projects", "Zoek projecten")}
              placeholder={t("Search projects", "Zoek projecten")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          {hasMultipleTypes && (
            <select
              className="filter-btn"
              aria-label={t("Project type", "Soort project")}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">{t("All projects", "Alle projecten")}</option>
              <option value="Team project">
                {t("Team projects", "Teamprojecten")}
              </option>
              <option value="Solo project">
                {t("Solo projects", "Soloprojecten")}
              </option>
            </select>
          )}
          <button
            type="button"
            className="filter-btn"
            aria-label={
              sortDesc
                ? t(
                    "Year, newest first, sort by oldest",
                    "Jaar, nieuwste eerst, sorteer op oudste",
                  )
                : t(
                    "Year, oldest first, sort by newest",
                    "Jaar, oudste eerst, sorteer op nieuwste",
                  )
            }
            onClick={() => setSortDesc((s) => !s)}
          >
            {t("Year", "Jaar")}
            <span className={"filter-btn__caret" + (sortDesc ? "" : " is-up")}>
              ▾
            </span>
          </button>
        </div>
      </div>

      {/* ---------- Projects ---------- */}
      <section className={"projects-list projects-list--" + view}>
        {projects.map((p, i) => (
          <Link className="work" to={`/projects/${p.id}`} key={p.id}>
            {view !== "grid" && <span className="work-index">0{i + 1}</span>}
            {view !== "list" && (
              <div className="work-cover">
                <img
                  src={p.images[0]}
                  alt=""
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </div>
            )}
            <div className="work-info">
              <div className="work-head">
                <h2>
                  {p.name} <span aria-hidden="true">↗</span>
                </h2>
                <span>{p.year}</span>
              </div>
              <span className="work-category">
                {p.client && (
                  <span className="work-client">
                    {t("Client project", "Klantproject")} ·{" "}
                  </span>
                )}
                {p.category}
              </span>
              {view === "single" && <p>{p.description}</p>}
            </div>
            {view !== "grid" && <div className="work-stack">{services(p)}</div>}
          </Link>
        ))}
        {!projects.length && (
          <div className="projects-empty" role="status">
            <p>
              {t(
                "No projects match these filters.",
                "Geen projecten gevonden met deze filters.",
              )}
            </p>
            <button
              type="button"
              className="filter-btn"
              onClick={() => {
                setQuery("");
                setType("");
              }}
            >
              {t("Clear filters", "Wis filters")}
            </button>
          </div>
        )}
      </section>
      <p className="phone-credit">
        <a href="https://sketchfab.com/3d-models/iphone-15-pro-max-black-b6a3fb1799024cfe80537dbc92dabfdf">
          {t("Phone model by TechFreak", "Telefoonmodel door TechFreak")}
        </a>
        {" · "}
        {t("Compressed for web", "Gecomprimeerd voor het web")} ·{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </p>
      <Footer />
    </div>
  );
}

export default Projects;
