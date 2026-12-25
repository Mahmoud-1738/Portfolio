import Waves from "../../components/Waves.jsx";
import { Link } from "../../components/Link.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./NotFound.css";

function NotFound() {
  const { t } = useLanguage();
  const title = t("Page not found", "Pagina niet gevonden");
  const text = t("This page doesn’t exist.", "Deze pagina bestaat niet.");
  usePageMeta(title, text);

  return (
    <section className="notfound wave-stage">
      <Waves />
      <p className="eyebrow">{title}</p>
      <h1 className="notfound__code">404</h1>
      <p className="notfound__text">{text}</p>
      <Link to="/" className="pill-link">
        ← {t("Back to home", "Terug naar home")}
      </Link>
    </section>
  );
}

export default NotFound;
