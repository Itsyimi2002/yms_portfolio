import { Link } from "react-router-dom";
import { baseStyles as styles } from "../data/siteData";

const displayFont = '"Cormorant Garamond", "Georgia", serif';
const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function Layout({ children }) {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <Link to="/" style={{ ...styles.logo, fontFamily: displayFont }}>
            YS
          </Link>

          <nav style={{ ...styles.topNav, fontFamily: bodyFont }}>
            <Link to="/about" style={{ ...styles.topLink, fontFamily: bodyFont }}>
              About
            </Link>
            <Link to="/projects" style={{ ...styles.topLink, fontFamily: bodyFont }}>
              Work
            </Link>
            <Link to="/blog" style={{ ...styles.topLink, fontFamily: bodyFont }}>
              Notes
            </Link>
          </nav>
        </header>

        <main style={{ fontFamily: bodyFont }}>{children}</main>

        <footer style={{ ...styles.footer, fontFamily: bodyFont }}>
          <div>© Yimi Shao | 2026</div>
          <div style={{ ...styles.footerNav, fontFamily: bodyFont }}>
            <Link to="/" style={{ ...styles.footerLink, fontFamily: bodyFont }}>
              Home
            </Link>
            <Link to="/about" style={{ ...styles.footerLink, fontFamily: bodyFont }}>
              About
            </Link>
            <Link to="/projects" style={{ ...styles.footerLink, fontFamily: bodyFont }}>
              Work
            </Link>
            <Link to="/blog" style={{ ...styles.footerLink, fontFamily: bodyFont }}>
              Notes
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}