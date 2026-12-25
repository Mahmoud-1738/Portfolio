import { useLayoutEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useLanguage } from "./hooks/useLanguage.js";
import Header from "./components/Header.jsx";
import Home from "./pages/Home/Home.jsx";

const Services = lazy(() => import("./pages/Services/Services.jsx"));
const About = lazy(() => import("./pages/About/About.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const Project = lazy(() => import("./pages/projects/Project.jsx"));
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound.jsx"));

export default function AnimatedRoutes() {
  const { t, lang } = useLanguage();
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main").focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <Header />
      <main tabIndex={-1}>
        <Suspense
          fallback={
            <p className="sr-only" role="status">
              {t("Loading…", "Laden…")}
            </p>
          }
        >
          <Routes>
            <Route path="nl?">
              <Route index element={<Home />} />
              <Route path="services" element={<Services />} />
              <Route path="about" element={<About />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/:id" element={<Project />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
