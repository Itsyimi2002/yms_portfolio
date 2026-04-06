import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { baseStyles as styles, posts } from "../data/siteData";

export default function Blog() {
  return (
    <Layout>
      <section style={styles.section}>
        <div style={styles.sectionHead}>
          <h1 style={styles.sectionTitle}>Notes</h1>
        </div>

        <p style={styles.lead}>
          A small collection of reflections on planning, GIS, sustainability,
          and things I have learned through projects, coursework, and field
          experiences.
        </p>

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
    </Layout>
  );
}