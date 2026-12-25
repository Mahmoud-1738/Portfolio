import { useLocation } from "react-router-dom";

// The URL is the source of truth, so copied links open in the selected language.
export function useLanguage() {
  const { pathname, search, hash } = useLocation();
  const nl = /^\/nl(\/|$)/.test(pathname);
  const localize = (path) => (nl ? "/nl" + (path === "/" ? "" : path) : path);
  const alternate = nl
    ? pathname.slice(3) || "/"
    : "/nl" + (pathname === "/" ? "" : pathname);
  return {
    nl,
    lang: nl ? "nl" : "en",
    localize,
    switchTo: alternate + search + hash,
    t: (english, dutch) => (nl ? dutch : english),
  };
}
