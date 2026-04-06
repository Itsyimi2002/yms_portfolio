import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { baseStyles as styles, projects, posts } from "../data/siteData";

const displayFont = '"Cormorant Garamond", "Georgia", serif';
const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function Home() {
  return (
    <Layout>
      <div style={homeStyles.page}>
        <section style={homeStyles.hero}>
          <div style={homeStyles.heroBannerWrap}>
            <img
              src="/profile-horizontal.jpg"
              alt="Yimi Shao"
              style={homeStyles.heroBanner}
            />
            <div style={homeStyles.nameOverlayWrap}>
              <h1 style={homeStyles.nameOverlay}>
                <span style={homeStyles.nameOverlayLine}>YIMI</span>
                <span style={homeStyles.nameOverlayLine}>SHAO</span>
              </h1>
              <div style={homeStyles.heroMetaOverlay}>
                <div style={homeStyles.heroMetaLine}>
                  <span style={homeStyles.nowrap}>
                    Master of Environmental Studies Student at UPenn
                  </span>
                  {" | "}
                  <span>Sustainability &amp; Data Analysis &amp; GIS</span>
                </div>
                <div style={homeStyles.heroMetaLine}>Philadelphia, PA</div>
              </div>
            </div>
          </div>

          <div style={homeStyles.heroTextSection}>

            <div style={homeStyles.textBlock}>
              <p style={homeStyles.introText}>
                Hi, I’m Yimi, a Master of Environmental Studies student at the
                University of Pennsylvania, graduating in May 2026, with interests
                in sustainability, data analysis, and energy transition.
              </p>

              <p style={homeStyles.introText}>
                My projects focus on energy transition, transportation, solar
                energy, and decision-making support. Through geospatial analysis,
                research, and applied project work, I aim to support more
                informed and equitable solutions for sustainability and
                environmental planning.
              </p>
            </div>

            <div style={homeStyles.heroButtonRow}>
              <a
                href="https://www.linkedin.com/in/yimi-shao/"
                target="_blank"
                rel="noreferrer"
                style={homeStyles.linkedinButton}
              >
                View LinkedIn
              </a>
              <Link to="/about" style={homeStyles.secondaryButton}>
                About Me
              </Link>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>Latest Projects</h2>
            <Link to="/projects" style={styles.viewAll}>
              View all
            </Link>
          </div>

          <div style={styles.cardGrid}>
            {projects.map((project) => (
              <Link key={project.title} to={project.slug} style={styles.card}>
                <div style={styles.imageWrap}>
                  <img
                    src={project.image}
                    alt={project.title}
                    style={styles.cardImage}
                  />
                  <div style={styles.yearOverlay}>{project.year}</div>
                </div>

                <h3 style={styles.cardTitle}>{project.title}</h3>
                <p style={styles.cardSummary}>{project.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>Writing & Notes</h2>
            <Link to="/blog" style={styles.viewAll}>
              View all
            </Link>
          </div>

          <div style={styles.postList}>
            {posts.map((post) => (
              <Link key={post.title} to={post.slug} style={styles.postRow}>
                <div style={styles.postDate}>{post.date}</div>
                <div>
                  <div style={styles.postTitle}>{post.title}</div>
                  <div style={styles.postExcerpt}>{post.excerpt}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <div style={homeStyles.closingWrap}>
          <div style={homeStyles.closingRule} />
          <div style={homeStyles.closingDot} />
          <div style={homeStyles.closingLine}>
            More projects and notes coming soon.
          </div>
        </div>
      </div>
    </Layout>
  );
}

const homeStyles = {
  page: {
    background: "#f4f4f1",
    minHeight: "100%",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
    paddingTop: "30px",
    paddingBottom: "42px",
    fontFamily: bodyFont,
  },
  heroBannerWrap: {
    position: "relative",
    width: "100%",
    maxWidth: "760px",
    fontFamily: bodyFont,
    overflow: "visible",
  },
  heroBanner: {
    width: "100%",
    height: "auto",
    objectFit: "contain",
    borderRadius: 0,
    display: "block",
    background: "transparent",
  },
  nameOverlayWrap: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    justifyContent: "center",
    pointerEvents: "none",
    padding: "24px 72px 24px 24px",
    transform: "translate(20px, -30px)",
  },
  nameOverlay: {
    margin: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: "96px",
    lineHeight: 0.85,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    color: "#111",
    textAlign: "center",
    fontFamily: displayFont,
    textShadow: "0 2px 10px rgba(255,255,255,0.18)",
    transform: "translateY(14px)",
  },
  nameOverlayLine: {
    display: "block",
    width: "100%",
    textAlign: "center",
  },
  heroMetaOverlay: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    textAlign: "center",
    fontFamily: bodyFont,
    width: "100%",
    transform: "translate(6px, 105px)",
  },
  heroMetaLine: {
    fontSize: "14px",
    lineHeight: 1.5,
    color: "#ffffff",
    fontWeight: 600,
    textAlign: "center",
    fontFamily: bodyFont,
    width: "100%",
  },
  heroTextSection: {
    maxWidth: "920px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: bodyFont,
    color: "#222",
  },
  textBlock: {
    marginTop: "20px",
    maxWidth: "820px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    fontFamily: bodyFont,
    alignItems: "center",
  },
  introText: {
    fontSize: "15px",
    lineHeight: 1.8,
    color: "#444",
    margin: 0,
    textAlign: "center",
    fontFamily: bodyFont,
    maxWidth: "820px",
  },
  heroButtonRow: {
    marginTop: "14px",
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    fontFamily: bodyFont,
  },
  linkedinButton: {
    display: "inline-block",
    marginTop: "4px",
    padding: "9px 14px",
    background: "#d9d9d6",
    color: "#333",
    textDecoration: "none",
    borderRadius: "9px",
    fontSize: "12px",
    lineHeight: 1,
    fontFamily: bodyFont,
    fontWeight: 600,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  secondaryButton: {
    display: "inline-block",
    marginTop: "4px",
    padding: "9px 14px",
    background: "#d9d9d6",
    color: "#333",
    textDecoration: "none",
    borderRadius: "9px",
    fontSize: "12px",
    lineHeight: 1,
    fontFamily: bodyFont,
    fontWeight: 600,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  infoBlock: {
    fontSize: "15px",
    lineHeight: 1.6,
    color: "#4d4d4d",
    fontWeight: 600,
    marginBottom: "8px",
    textAlign: "left",
    maxWidth: "700px",
    fontFamily: bodyFont,
  },
  nowrap: {
    whiteSpace: "nowrap",
    fontFamily: bodyFont,
  },
  closingWrap: {
    marginTop: "34px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    fontFamily: bodyFont,
  },
  closingRule: {
    width: "72px",
    height: "1px",
    background: "#d8d2c9",
  },
  closingDot: {
    width: "6px",
    height: "6px",
    borderRadius: "999px",
    background: "#bdb7ae",
  },
  closingLine: {
    fontSize: "12px",
    lineHeight: 1.7,
    color: "#7a726b",
    textAlign: "center",
    fontFamily: bodyFont,
  },
};