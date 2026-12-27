import { isFreelance } from "../portfolio.js";
import MotionToggle from "./MotionToggle.jsx";
import MusicControl from "./MusicControl.jsx";
import { useLocation, Link as LanguageLink } from "react-router-dom";
import { Link, NavLink } from "./Link.jsx";
import { useLanguage } from "../hooks/useLanguage.js";
import cvUrl from "../assets/CV.pdf?url";
import "./Header.css";

function Header() {
  const { pathname } = useLocation();
  const { t, switchTo, nl } = useLanguage();
  return (
    <header className="site-header">
      <div className="header-status">
        <Link
          to={isFreelance ? "/services" : "/contact"}
          className="availability"
        >
          <span aria-hidden="true" />
          <span className="full-status">
            {isFreelance
              ? t("Available for freelance work", "Beschikbaar voor opdrachten")
              : t("Available for an internship", "Beschikbaar voor een stage")}
          </span>
          <span className="short-status">
            {isFreelance ? "Freelance" : t("Internship", "Stage")}
          </span>
        </Link>
        {!/^\/(nl\/)?music\/*$/i.test(pathname) && <MusicControl />}
      </div>
      <nav aria-label={t("Main navigation", "Hoofdnavigatie")}>
        <NavLink to="/" end className={isFreelance ? "mobile-home" : undefined}>
          Home
        </NavLink>
        <NavLink to="/projects">{t("Projects", "Projecten")}</NavLink>
        {isFreelance && (
          <NavLink to="/services">{t("Services", "Diensten")}</NavLink>
        )}
        <Link to="/" className="wordmark" aria-label="Mahmoud Suliman home">
          MAHMOUD
        </Link>
        <NavLink to="/about">{t("About", "Over mij")}</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        {!/^\/(nl\/?)?$/.test(pathname) && <MotionToggle />}
        <LanguageLink
          to={switchTo}
          className="language-link"
          aria-label={t("NL – Switch to Dutch", "EN – Wissel naar Engels")}
          hrefLang={nl ? "en" : "nl"}
          title={t("Nederlands", "English")}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4.3" ry="10" />
            <path d="M2 12h20" />
          </svg>
          {nl ? "EN" : "NL"}
        </LanguageLink>
        <a
          className="cv-link"
          href={cvUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t("View CV", "Bekijk cv")}
        >
          <span>{t("View", "Bekijk")} </span>CV
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 13 13 3M3 3h10v10"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </a>
      </div>
    </header>
  );
}
export default Header;
