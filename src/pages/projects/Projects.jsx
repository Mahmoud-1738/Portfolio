import Waves from "../../components/Waves.jsx";
import phonePreview from "../../assets/phone-preview.webp";
import { lazy, useState, useSyncExternalStore, Suspense } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../../data/projects.js";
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
  usePageMeta("Projects", "Selected work and projects by Mahmoud.");

  const q = query.trim().toLowerCase();
  const projects = PROJECTS.filter(
    (p) =>
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q))) &&
      (!type || type === p.teamType),
  ).sort((a, b) => (sortDesc ? b.year - a.year : a.year - b.year));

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
            <p className="eyebrow">Selected work</p>
            <h1 className="projects-big">PROJECTS</h1>
            <a className="pill-link" href="#work">
              Browse work <span aria-hidden="true">↓</span>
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
          <span className="view-toggle__label">View</span>

          <button
            type="button"
            className={"view-btn" + (view === "single" ? " is-active" : "")}
            onClick={() => setView("single")}
            aria-label="Single view"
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
            aria-label="List view"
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
            aria-label="Grid view"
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
              aria-label="Search projects"
              placeholder="Search projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <select
            className="filter-btn"
            aria-label="Project type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All projects</option>
            <option value="Team project">Team projects</option>
            <option value="Solo project">Solo projects</option>
          </select>
          <button
            type="button"
            className="filter-btn"
            aria-label={
              sortDesc
                ? "Year, newest first, sort by oldest"
                : "Year, oldest first, sort by newest"
            }
            onClick={() => setSortDesc((s) => !s)}
          >
            Year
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
              <span className="work-category">{p.category}</span>
              {view === "single" && <p>{p.description}</p>}
            </div>
            {view !== "grid" && <div className="work-stack">{services(p)}</div>}
          </Link>
        ))}
        {!projects.length && (
          <div className="projects-empty" role="status">
            <p>No projects match these filters.</p>
            <button
              type="button"
              className="filter-btn"
              onClick={() => {
                setQuery("");
                setType("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
      <p className="phone-credit">
        <a href="https://sketchfab.com/3d-models/iphone-15-pro-max-black-b6a3fb1799024cfe80537dbc92dabfdf">
          Phone model by TechFreak
        </a>
        {" · "}Compressed for web ·{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </p>
      <Footer />
    </div>
  );
}

export default Projects;
