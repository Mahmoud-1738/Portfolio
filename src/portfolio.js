import { lazy } from "react";

// Set VITE_PORTFOLIO_MODE=freelance before building to restore services and pricing.
export const isFreelance = import.meta.env.VITE_PORTFOLIO_MODE === "freelance";

export const contactPath = isFreelance
  ? "/contact?service=project"
  : "/contact";
export const contactAction = isFreelance
  ? ["Start a project", "Start een project"]
  : ["Get in touch", "Neem contact op"];

export const Services = isFreelance
  ? lazy(() => import("./pages/Services/Services.jsx"))
  : null;
