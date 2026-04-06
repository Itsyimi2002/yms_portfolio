import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { baseStyles as styles, projects } from "../data/siteData";

export default function Projects() {
  return (
    <Layout>
      <section style={styles.section}>
        <div style={styles.sectionHead}>
          <h1 style={styles.sectionTitle}>Projects</h1>
        </div>

        <p style={styles.lead}>
          A selection of projects in sustainability, GIS, spatial analysis, and
          decision-support work.
        </p>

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
    </Layout>
  );
}