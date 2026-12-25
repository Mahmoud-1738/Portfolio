import Waves from "../../components/Waves.jsx";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./NotFound.css";

function NotFound() {
  usePageMeta("Page not found", "This page does not exist.");

  return (
    <section className="notfound wave-stage">
      <Waves />
      <p className="eyebrow">Page not found</p>
      <h1 className="notfound__code">404</h1>
      <p className="notfound__text">This page doesn&apos;t exist.</p>
      <Link to="/" className="pill-link">
        ← Back to home
      </Link>
    </section>
  );
}

export default NotFound;
