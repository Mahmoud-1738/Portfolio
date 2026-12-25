import { Link as RouterLink, NavLink as RouterNavLink } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage.js";

export function Link({ to, ...props }) {
  const { localize } = useLanguage();
  return <RouterLink to={localize(to)} {...props} />;
}

export function NavLink({ to, ...props }) {
  const { localize } = useLanguage();
  return <RouterNavLink to={localize(to)} {...props} />;
}
