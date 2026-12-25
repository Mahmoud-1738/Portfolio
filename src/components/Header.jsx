import { Link, NavLink } from "react-router-dom";
import cvUrl from "../assets/CV.pdf?url";
import "./Header.css";

function Header() {
  return (
    <header className="site-header">
      <Link to="/contact" className="availability">
        <span aria-hidden="true" />
        Open to work
      </Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <Link to="/" className="wordmark" aria-label="Mahmoud Suliman home">
          MAHMOUD
        </Link>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <a className="cv-link" href={cvUrl} target="_blank" rel="noreferrer">
        View CV{" "}
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3 13 13 3M3 3h10v10"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </a>
    </header>
  );
}

export default Header;
