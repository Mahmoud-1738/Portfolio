import Waves from "../../components/Waves.jsx";
import { useState, useRef } from "react";
import Footer from "../../components/Footer.jsx";
import { useReveal } from "../../hooks/useReveal.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./Contact.css";

const ACCESS_KEY = "91d82958-01be-4d15-b606-e9a8e3c9e5d8";

function Contact() {
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"
  const pageRef = useRef(null);

  useReveal(pageRef, [], { scroll: false }); // one-screen page → animate on mount
  usePageMeta(
    "Contact",
    "Get in touch with Mahmoud — let's build something together.",
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");

    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New message from your portfolio");
    data.append("from_name", "Portfolio Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-page wave-stage" ref={pageRef}>
      <Waves />
      <div className="contact-inner">
        {/* ---------- Left ---------- */}
        <div className="contact-left">
          <p className="eyebrow">Contact</p>
          <h1 className="contact-big" data-reveal="left">
            LET’S <br />
            BUILD
          </h1>
          <p className="contact-lead" data-reveal>
            I’m looking for an internship or part-time work in web development.
            Tell me about your team or a project you have in mind.
          </p>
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
            Get in touch
          </h2>
          <div className="contact-form__row" data-reveal>
            <label>
              First name
              <input
                type="text"
                name="firstName"
                autoComplete="given-name"
                required
              />
            </label>
            <label>
              Last name
              <input
                type="text"
                name="lastName"
                autoComplete="family-name"
                required
              />
            </label>
          </div>
          <label data-reveal>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label data-reveal>
            How did you hear about me? (optional)
            <input type="text" name="source" />
          </label>
          <label data-reveal>
            Message
            <textarea name="message" rows="4" required />
          </label>

          {/* Honeypot — hidden field to trap spam bots. */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex="-1"
            autoComplete="off"
            style={{ display: "none" }}
          />

          <button
            type="submit"
            className="contact-form__submit pill-link"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              "Sending..."
            ) : (
              <>
                Send message <span aria-hidden="true">↗</span>
              </>
            )}
          </button>

          {status === "sent" && (
            <p role="status" className="contact-form__status is-ok">
              Thanks! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="contact-form__status is-err">
              Your message couldn’t be sent. Please try again or email me
              directly.
            </p>
          )}
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;
