import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { baseStyles as styles, projects, posts } from "../data/siteData";

const displayFont = '"Cormorant Garamond", "Georgia", serif';
const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function Home() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
              <h1
                style={{
                  ...homeStyles.nameOverlay,
                  ...(isMobile ? homeStyles.nameOverlayMobile : {}),
                }}
              >
                <span style={homeStyles.nameOverlayLine}>YIMI</span>
                <span style={homeStyles.nameOverlayLine}>SHAO</span>
              </h1>

              {!isMobile && (
                <div style={homeStyles.heroMetaOverlay}>
                  <div style={homeStyles.heroMetaLine}>
                    Master of Environmental Studies Student at UPenn
                  </div>
                  <div style={homeStyles.heroMetaLine}>
                    Sustainability &amp; Data Analysis &amp; GIS
                  </div>
                  <div style={homeStyles.heroMetaLine}>Philadelphia, PA</div>
                </div>
              )}
            </div>
          </div>
          {isMobile && (
            <div style={homeStyles.mobileMetaBlock}>
              <div style={homeStyles.mobileMetaLine}>
                Master of Environmental Studies Student at UPenn
              </div>
              <div style={homeStyles.mobileMetaLine}>
                Sustainability &amp; Data Analysis &amp; GIS
              </div>
              <div style={homeStyles.mobileMetaLine}>Philadelphia, PA</div>
            </div>
          )}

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
    paddingTop: "20px",
    paddingBottom: "42px",
    fontFamily: bodyFont,
    width: "100%",
    alignItems: "center",
  },
  heroBannerWrap: {
    position: "relative",
    width: "100%",
    maxWidth: "1280px",
    margin: "0 auto",
    fontFamily: bodyFont,
    overflow: "hidden",
    borderRadius: "4px",
  },
  heroBanner: {
    width: "100%",
    height: "auto",
    display: "block",
    objectFit: "cover",
    margin: "0 auto",
    background: "transparent",
  },
  nameOverlayWrap: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },
  nameOverlay: {
    position: "absolute",
    right: "clamp(12px, 4vw, 72px)",
    top: "50%",
    transform: "translateY(-52%)",
    margin: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: "clamp(34px, 9vw, 140px)",
    lineHeight: 0.84,
    fontWeight: 600,
    letterSpacing: "-0.03em",
    color: "#111",
    textAlign: "center",
    fontFamily: displayFont,
    textShadow: "0 2px 10px rgba(255,255,255,0.16)",
  },
  nameOverlayMobile: {
    right: "18px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "clamp(30px, 10vw, 56px)",
    lineHeight: 0.86,
  },
  nameOverlayLine: {
    display: "block",
    width: "100%",
    textAlign: "center",
  },
  heroMetaOverlay: {
    position: "absolute",
    left: "50%",
    bottom: "clamp(10px, 2.2vw, 24px)",
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    textAlign: "center",
    fontFamily: bodyFont,
    width: "min(94%, 760px)",
  },
  heroMetaLine: {
    fontSize: "clamp(11px, 1.8vw, 15px)",
    lineHeight: 1.45,
    color: "#f8f8f6",
    fontWeight: 600,
    textAlign: "center",
    fontFamily: bodyFont,
    width: "100%",
    textShadow:
      "0 2px 8px rgba(0,0,0,0.22), 0 0 0 rgba(0,0,0,0), 0 3px 0 rgba(92,92,92,0.72), 0 0 14px rgba(92,92,92,0.42)",
  },
  mobileMetaBlock: {
    marginTop: "14px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    textAlign: "center",
    width: "100%",
    padding: "0 12px",
    boxSizing: "border-box",
  },
  mobileMetaLine: {
    fontSize: "clamp(10px, 3.2vw, 14px)",
    lineHeight: 1.35,
    color: "#444",
    fontWeight: 600,
    textAlign: "center",
    fontFamily: bodyFont,
    whiteSpace: "nowrap",
    letterSpacing: "-0.01em",
    width: "100%",
  },
  heroTextSection: {
    maxWidth: "980px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: bodyFont,
    color: "#222",
    margin: "0 auto",
    padding: "0 16px",
    boxSizing: "border-box",
  },
  textBlock: {
    marginTop: "18px",
    maxWidth: "900px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    fontFamily: bodyFont,
    alignItems: "center",
  },
  introText: {
    fontSize: "clamp(15px, 1.55vw, 18px)",
    lineHeight: 1.9,
    color: "#444",
    margin: 0,
    textAlign: "center",
    fontFamily: bodyFont,
    maxWidth: "860px",
  },
  heroButtonRow: {
    marginTop: "18px",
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
    padding: "10px 16px",
    background: "#d9d9d6",
    color: "#333",
    textDecoration: "none",
    borderRadius: "9px",
    fontSize: "13px",
    lineHeight: 1,
    fontFamily: bodyFont,
    fontWeight: 600,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  secondaryButton: {
    display: "inline-block",
    marginTop: "4px",
    padding: "10px 16px",
    background: "#d9d9d6",
    color: "#333",
    textDecoration: "none",
    borderRadius: "9px",
    fontSize: "13px",
    lineHeight: 1,
    fontFamily: bodyFont,
    fontWeight: 600,
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    textAlign: "center",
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