import { useEffect } from "react";
import { useLanguage } from "./useLanguage.js";

const SITE = "Mahmoud Suliman";

/**
 * Sets the document <title> and meta description for the current page.
 */
export function usePageMeta(title, description) {
  const { lang } = useLanguage();
  useEffect(() => {
    document.title = title
      ? `${title} — ${SITE}`
      : `${SITE} — ${lang === "nl" ? "Webdeveloper" : "Web Developer"}`;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [title, description, lang]);
}
