import { Link } from "react-router-dom";
import "./Footer.css";

function Footer({ home = false }) {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Mahmoud Suliman</span>
      <a className="site-email" href="mailto:mahmous2234@gmail.com">
        mahmous2234@gmail.com
      </a>
      <div className="site-footer__links">
        <a
          href="https://github.com/Mahmoud-1738"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <Link to={home ? "/contact" : "/"}>
          {home ? "Contact" : "Home"} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
