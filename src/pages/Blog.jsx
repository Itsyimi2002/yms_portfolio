import Layout from "../components/Layout";
import { baseStyles as styles } from "../data/siteData";

export default function Blog() {
  return (
    <Layout>
      <section style={styles.section}>
        <h1 style={styles.pageTitle}>Blog</h1>
        <p style={styles.lead}>Blog page coming soon.</p>
      </section>
    </Layout>
  );
}