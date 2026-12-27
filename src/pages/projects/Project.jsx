import Waves from "../../components/Waves.jsx";
import { useCallback, useRef, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "../../components/Link.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { getProjects } from "../../data/projects.js";
import { useReveal } from "../../hooks/useReveal.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import Footer from "../../components/Footer.jsx";
import "./Project.css";

function Gallery({ images, name, captions }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const go = useCallback(
    (dir) => {
      setActive((i) => (i + dir + images.length) % images.length);
    },
    [images.length],
  );

  // Left/right arrow keys switch photos when there's more than one.
  useEffect(() => {
    if (images.length < 2) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, images.length]);

  return (
    <div className="project-gallery">
      <div className="project-media">
        <img src={images[active]} alt={`${name} — ${captions[active]}`} />

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="project-gallery__arrow project-gallery__arrow--prev"
              onClick={() => go(-1)}
              aria-label={t("Previous photo", "Vorige foto")}
            >
              ‹
            </button>
            <button
              type="button"
              className="project-gallery__arrow project-gallery__arrow--next"
              onClick={() => go(1)}
              aria-label={t("Next photo", "Volgende foto")}
            >
              ›
            </button>
            <span className="project-gallery__count" aria-live="polite">
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="project-gallery__thumbs">
          {images.map((src, i) => (
            <button
              type="button"
              key={src + i}
              className={
                "project-gallery__thumb" + (i === active ? " is-active" : "")
              }
              onClick={() => setActive(i)}
              aria-label={t("Show ", "Toon ") + captions[i]}
              aria-current={i === active}
            >
              <img src={src} alt="" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Project() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const projects = getProjects(lang);
  const project = projects.find((p) => p.id === id);
  const teamType =
    project?.teamType === "Team project"
      ? t("Team project", "Teamproject")
      : t("Solo project", "Soloproject");
  const pageRef = useRef(null);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  usePageMeta(
    project ? project.name : "Project",
    project ? project.description : t("Project details.", "Projectinformatie."),
  );
  useReveal(pageRef, [id]);

  if (!project) {
    return (
      <div className="project-page wave-stage" ref={pageRef}>
        <Waves />
        <div className="project-inner">
          <p className="project-missing" data-reveal>
            {t("Project not found.", "Project niet gevonden.")}
          </p>
          <Link className="project-back" to="/projects">
            {t("← Back to projects", "← Terug naar projecten")}
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const highlights = project.highlights?.length > 0 && (
    <section data-reveal>
      <h2 className="project-h2">{t("Highlights", "Kenmerken")}</h2>
      <ul className="project-highlights">
        {project.highlights.map((h) => (
          <li key={h}>
            <span className="project-check">✓</span>
            {h}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="project-page wave-stage" ref={pageRef}>
      <Waves />
      <div className="project-inner">
        <Link className="project-back" to="/projects" data-reveal="left">
          {t("← Back to projects", "← Terug naar projecten")}
        </Link>

        <header className="project-head">
          <div>
            <p className="eyebrow">
              {project.client ? t("Client project", "Klantproject") : teamType}{" "}
              · {project.year}
            </p>
            <h1 className="project-title" data-reveal="zoom">
              {project.name}
            </h1>
            <p className="project-category" data-reveal>
              {project.category}
            </p>
          </div>
          {(project.live || project.repository) && (
            <a
              className="project-download pill-link"
              href={project.live || project.repository}
              target="_blank"
              rel="noreferrer"
            >
              {project.live
                ? project.repository
                  ? t("Try the demo ↗", "Bekijk de demo ↗")
                  : t("Visit website ↗", "Bezoek website ↗")
                : t("View on GitHub ↗", "Bekijk op GitHub ↗")}
            </a>
          )}
        </header>

        <div className="project-media-block" data-reveal>
          <Gallery
            key={id}
            images={project.images}
            name={project.name}
            captions={project.captions}
          />
          {project.credit && <p className="photo-credit">{project.credit}</p>}
        </div>

        {/* ---------- Body ---------- */}
        <div className="project-body">
          <div className="project-main">
            <section data-reveal>
              <h2 className="project-h2">
                {project.client
                  ? t("The client brief", "De opdracht")
                  : t("Overview", "Overzicht")}
              </h2>
              <p className="project-desc">{project.description}</p>
            </section>

            {!project.database && highlights}

            {project.role && (
              <section data-reveal>
                <h2 className="project-h2">{t("My role", "Mijn rol")}</h2>
                <p className="project-desc">{project.role}</p>
              </section>
            )}

            {project.checkout && (
              <section data-reveal>
                <h2 className="project-h2">
                  {t("From cart to PayPal", "Van winkelwagen naar PayPal")}
                </h2>
                <p className="project-desc">{project.checkout.example}</p>
                <p className="project-desc">{project.checkout.payment}</p>
              </section>
            )}

            {project.orderEmails && (
              <section data-reveal>
                <h2 className="project-h2">
                  {t("Order and shipping emails", "Bestel- en verzendmails")}
                </h2>
                <p className="project-desc">{project.orderEmails}</p>
              </section>
            )}

            {project.database && (
              <section data-reveal>
                <h2 className="project-h2">
                  {t("Designing the database", "De database ontwerpen")}
                </h2>
                <p className="project-desc">{project.database.challenge}</p>
                <dl className="order-model">
                  <div>
                    <dt>orders</dt>
                    <dd>{t("Order details", "Bestelgegevens")}</dd>
                  </div>
                  <div>
                    <dt>order_items</dt>
                    <dd>{t("Order lines", "Bestelregels")}</dd>
                  </div>
                  <div>
                    <dt>products</dt>
                    <dd>{t("Print catalogue", "Printcatalogus")}</dd>
                  </div>
                </dl>
                <p className="project-desc">{project.database.solution}</p>
              </section>
            )}

            {project.database && highlights}

            {project.code && (
              <section data-reveal>
                <h2 className="project-h2">{project.codeTitle}</h2>
                <pre className="project-code">
                  <code>{project.code}</code>
                </pre>
              </section>
            )}
          </div>

          {/* ---------- Sidebar ---------- */}
          <aside className="project-side" data-reveal="right">
            <dl className="project-meta">
              {project.client && (
                <>
                  <dt>{t("Client", "Opdrachtgever")}</dt>
                  <dd>{project.client}</dd>
                </>
              )}
              <dt>{t("Year", "Jaar")}</dt>
              <dd>{project.date || project.year}</dd>

              <dt>Type</dt>
              <dd>{teamType}</dd>

              {project.live && project.repository && (
                <>
                  <dt>{t("Source code", "Broncode")}</dt>
                  <dd>
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("View on GitHub ↗", "Bekijk op GitHub ↗")}
                    </a>
                  </dd>
                </>
              )}

              <dt>{t("Stack", "Technieken")}</dt>
              <dd>
                <div className="project-tags">
                  {project.services.map((s) => (
                    <span className="service-tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </dd>
            </dl>
            <Link
              className="pill-link project-enquiry"
              to="/contact?service=project"
            >
              {t("Start a project", "Start een project")} ↗
            </Link>
          </aside>
        </div>
      </div>

      <Link className="next-project wave-stage" to={`/projects/${next.id}`}>
        <Waves />
        <span className="eyebrow">{t("Next project", "Volgend project")}</span>
        <span className="next-name">
          {next.name} <span aria-hidden="true">→</span>
        </span>
      </Link>
      <Footer />
    </div>
  );
}

export default Project;
