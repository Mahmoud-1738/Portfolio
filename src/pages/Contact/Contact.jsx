import { isFreelance } from "../../portfolio.js";
import Waves from "../../components/Waves.jsx";
import { useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Link } from "../../components/Link.jsx";
import Footer from "../../components/Footer.jsx";
import { useReveal } from "../../hooks/useReveal.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { services } from "../../data/services.js";
import "./Contact.css";

const ACCESS_KEY = "91d82958-01be-4d15-b606-e9a8e3c9e5d8";
const budgets = [
  "< €300",
  "€300 – €499",
  "€500 – €799",
  "€800 – €1,499",
  "€1,500+",
];

function Contact() {
  const { t, lang } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState(null);
  const pageRef = useRef(null);
  const options = isFreelance
    ? [
        { id: "project", label: t("New project", "Nieuw project") },
        ...services.map((item) => ({ id: item.id, label: item[lang][0] })),
        { id: "career", label: t("Internship or job", "Stage of baan") },
        { id: "general", label: t("General question", "Algemene vraag") },
      ]
    : [];
  const selected =
    options.find((o) => o.id === params.get("service")) || options[0];
  const projectEnquiry =
    isFreelance && !["career", "general"].includes(selected.id);
  const career = !isFreelance || selected.id === "career";
  useReveal(pageRef, [], { scroll: false });
  usePageMeta(
    "Contact",
    isFreelance
      ? t(
          "Request a quote or contact Mahmoud about an internship or part-time role.",
          "Vraag een offerte aan of neem contact op met Mahmoud over een stage of bijbaan.",
        )
      : t(
          "Contact Mahmoud Suliman about a web development internship.",
          "Neem contact op met Mahmoud Suliman over een stage als webdeveloper.",
        ),
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (isFreelance) data.set("projectType", selected.label);
    data.set("language", lang);
    if (!data.get("budget")) data.delete("budget");
    if (!data.get("source")) data.delete("source");
    data.append("access_key", ACCESS_KEY);
    data.append(
      "subject",
      "Portfolio • " +
        (selected?.label ?? t("Internship enquiry", "Stagecontact")),
    );
    data.append("from_name", "Portfolio Contact Form");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (res.ok && json.success) {
        form.reset();
        setStatus("sent");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-page wave-stage" ref={pageRef}>
      <Waves />
      <div className="contact-inner">
        <div className="contact-left">
          <p className="eyebrow">Contact</p>
          <h1 className="contact-big" data-reveal="left">
            {isFreelance ? t("LET’S", "SAMEN") : t("LET’S", "EVEN")} <br />
            {isFreelance ? t("BUILD", "BOUWEN") : t("TALK", "PRATEN")}
          </h1>
          <p className="contact-lead" data-reveal>
            {isFreelance
              ? t(
                  "Need a website or a hand with an existing one? Tell me what you need. I’m also open to internships and part-time roles.",
                  "Een website nodig of hulp bij je huidige site? Vertel me wat je zoekt. Ik sta ook open voor een stage of bijbaan.",
                )
              : t(
                  "I’m looking for a web development internship. If your team is taking on an intern, I’d love to hear what you’re building and how I could contribute.",
                  "Ik zoek een stage als webdeveloper. Heeft je team plek voor een stagiair? Ik hoor graag waar jullie aan werken en hoe ik kan bijdragen.",
                )}
          </p>
          {isFreelance && (
            <Link className="contact-rates" to="/services">
              {t("View services and pricing", "Bekijk diensten en tarieven")} ↗
            </Link>
          )}
          <a className="contact-email" href="mailto:mahmous2234@gmail.com">
            mahmous2234@gmail.com ↗
          </a>
        </div>
        <form
          className="contact-form"
          onSubmit={handleSubmit}
          onChange={() => {
            if (status !== "sending") setStatus(null);
          }}
        >
          <h2 className="contact-form__title" data-reveal="right">
            {projectEnquiry
              ? t("Start a project", "Start een project")
              : t("Get in touch", "Neem contact op")}
          </h2>
          <fieldset disabled={status === "sending"}>
            <legend className="sr-only">
              {t("Enquiry details", "Gegevens")}
            </legend>
            <div className="contact-form__row">
              <label>
                {t("First name", "Voornaam")}
                <input
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  required
                />
              </label>
              <label>
                {t("Last name", "Achternaam")}
                <input
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  required
                />
              </label>
            </div>
            <label>
              {t("Email", "E-mailadres")}
              <input type="email" name="email" autoComplete="email" required />
            </label>
            {isFreelance && (
              <div className={projectEnquiry ? "contact-form__row" : undefined}>
                <label>
                  {t("Project type or topic", "Projecttype of onderwerp")}
                  <select
                    name="projectType"
                    value={selected.id}
                    onChange={(e) =>
                      setParams({ service: e.target.value }, { replace: true })
                    }
                  >
                    {options.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
                {projectEnquiry && (
                  <label>
                    {t("Budget (optional)", "Budget (optioneel)")}
                    <select name="budget" defaultValue="">
                      <option value="">
                        {t("Let’s discuss", "In overleg")}
                      </option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {t(b, b.replace(",", "."))}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            )}
            <label>
              {t("Message", "Bericht")}
              <textarea
                name="message"
                rows="4"
                placeholder={
                  career
                    ? t(
                        "Tell me about the role and your team.",
                        "Vertel me over de functie en je team.",
                      )
                    : projectEnquiry
                      ? t(
                          "What do you need, and when would you like to launch?",
                          "Wat wil je laten maken en wanneer wil je live?",
                        )
                      : t("How can I help?", "Waar kan ik mee helpen?")
                }
                required
              />
            </label>
            {isFreelance && (
              <details className="referral">
                <summary>
                  {t(
                    "How did you hear about me? (optional)",
                    "Hoe heb je mij gevonden? (optioneel)",
                  )}
                </summary>
                <input
                  name="source"
                  type="text"
                  aria-label={t(
                    "How did you hear about me?",
                    "Hoe heb je mij gevonden?",
                  )}
                />
              </details>
            )}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex="-1"
              autoComplete="off"
              hidden
            />
          </fieldset>
          <button
            type="submit"
            className="contact-form__submit pill-link"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              t("Sending…", "Versturen…")
            ) : (
              <>
                {t("Send message", "Verstuur bericht")}{" "}
                <span aria-hidden="true">↗</span>
              </>
            )}
          </button>
          {status === "sent" && (
            <p role="status" className="contact-form__status is-ok">
              {t(
                "Thanks! Your message has been sent.",
                "Bedankt! Je bericht is verstuurd.",
              )}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="contact-form__status is-err">
              {t(
                "Your message couldn’t be sent. Please try again or email me directly.",
                "Je bericht is niet verstuurd. Probeer het opnieuw of mail me rechtstreeks.",
              )}
            </p>
          )}
        </form>
      </div>
      <Footer />
    </div>
  );
}
export default Contact;
