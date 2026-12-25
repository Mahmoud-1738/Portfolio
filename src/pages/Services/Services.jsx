import { Link } from "../../components/Link.jsx";
import Footer from "../../components/Footer.jsx";
import Waves from "../../components/Waves.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import { services, testimonials } from "../../data/services.js";
import "./Services.css";

const icons = {
  landing: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 14h6m-6 3h3" />
    </>
  ),
  portfolio: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m3 17 5-5 4 4 4-6 5 6" />
    </>
  ),
  business: (
    <path d="M3 21h18M5 21V4h10v17m0-12h5v12M8 8h1m2 0h1m-4 4h1m2 0h1m-4 4h1m2 0h1" />
  ),
  restaurant: <path d="M4 3v5a4 4 0 0 0 8 0V3M8 3v18m12 0V3c-3 2-4 5-4 10h4" />,
  shop: <path d="M5 8h14l2 13H3L5 8Zm4 2V6a3 3 0 0 1 6 0v4" />,
  repairs: (
    <path d="M20 5l-4 4-2-2 4-4a6 6 0 0 0-8 7l-7 7a2.8 2.8 0 0 0 4 4l7-7a6 6 0 0 0 6-9Z" />
  ),
  maintenance: (
    <path d="M21 10A9 9 0 0 0 5 6L3 9m0-6v6h6M3 14a9 9 0 0 0 16 4l2-3m0 6v-6h-6" />
  ),
};
export default function Services() {
  const { lang, t } = useLanguage();
  const title = t("Services", "Diensten");
  usePageMeta(
    title,
    t(
      "Freelance web development in Utrecht. See starting prices for websites, online shops, fixes and maintenance.",
      "Freelance webontwikkeling in Utrecht. Bekijk de vanafprijzen voor websites, webshops, herstel en onderhoud.",
    ),
  );
  return (
    <>
      <section className="rates-hero wave-stage">
        <Waves />
        <div className="rates-heading">
          <div>
            <p className="eyebrow">
              {t("Freelance web developer", "Freelance webdeveloper")}
            </p>
            <h1>{title}</h1>
          </div>
          <div className="rates-lead">
            <p>
              {t(
                "I build websites for small businesses and creatives in Utrecht and beyond. Pick a service or tell me what you have in mind.",
                "Ik bouw websites voor ondernemers en creatieven in Utrecht en daarbuiten. Kies een dienst of vertel me over je idee.",
              )}
            </p>
            <Link to="/contact?service=project" className="pill-link">
              {t("Start a project", "Start een project")}{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <div className="rates-content">
        <section>
          <div className="rates-labels">
            <h2>{t("Services & pricing", "Diensten en tarieven")}</h2>
            <span>{t("Starting price", "Vanafprijs")}</span>
          </div>
          {services.map(({ id, price, unit, ...copy }) => {
            const [name, desc] = copy[lang];
            return (
              <Link key={id} className="rate" to={"/contact?service=" + id}>
                <svg
                  aria-hidden="true"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[id]}
                </svg>
                <h3>{name}</h3>
                <span className="rate-detail">{desc}</span>
                <span className="rate-price">
                  <span className="sr-only">{t("From", "Vanaf")} </span>€{price}
                  {unit && <small> / {unit[lang]}</small>}
                </span>
                <span className="rate-arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only">
                  {t("Request a quote", "Vraag een offerte aan")}
                </span>
              </Link>
            );
          })}
          <p className="rates-note">
            {t(
              "These are starting prices. Before work begins, I’ll send a quote covering the scope, timing and total cost, including any hosting or third-party fees.",
              "Dit zijn vanafprijzen. Vooraf krijg je een offerte met de werkzaamheden, planning en totale kosten, inclusief eventuele kosten voor hosting of externe diensten.",
            )}
          </p>
        </section>
        {testimonials.length > 0 && (
          <section className="reviews">
            <h2>{t("Client feedback", "Ervaringen van klanten")}</h2>
            {testimonials.map((review) => (
              <figure key={review.author}>
                <blockquote>{review[lang]}</blockquote>
                <figcaption>{review.author}</figcaption>
              </figure>
            ))}
          </section>
        )}
        <div className="rates-end">
          <h2>{t("Have a project in mind?", "Een project in gedachten?")}</h2>
          <div>
            <Link to="/projects">
              {t("View projects", "Bekijk projecten")} ↗
            </Link>
            <Link className="pill-link" to="/contact?service=project">
              {t("Get a quote", "Vraag een offerte aan")} ↗
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
