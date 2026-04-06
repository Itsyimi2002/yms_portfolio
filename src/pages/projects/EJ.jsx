import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function EJ() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>
          All Projects | Environmental Justice GIS Analysis
        </div>
        <div style={pageStyles.topMeta}>2025</div>

        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>Charging Toward Justice</h1>
          <p style={pageStyles.subtitle}>
            A GIS StoryMap project on EV charging equity in Philadelphia,
            connecting public charging access, traffic burden, pollution, and
            environmental justice.
          </p>
          <a
            href="https://arcg.is/0KXKiv0"
            target="_blank"
            rel="noreferrer"
            style={pageStyles.heroImageLink}
          >
            <div style={pageStyles.heroImageWrap}>
              <img
                src="/project-ej-hero.jpg"
                alt="Environmental justice GIS project cover"
                style={pageStyles.heroImage}
              />
            </div>
          </a>

          <div style={pageStyles.actionRow}>
            <a
              href="https://arcg.is/0KXKiv0"
              target="_blank"
              rel="noreferrer"
              style={pageStyles.primaryButton}
            >
              Open Live StoryMap
            </a>
          </div>

          <div style={pageStyles.metaBlock}>
            <p style={pageStyles.metaText}>
              <strong>Type:</strong> GIS StoryMap / Environmental Justice
              Analysis
            </p>
            <p style={pageStyles.metaText}>
              <strong>Tools:</strong> ArcGIS StoryMaps, GIS, EJScreen, public EV
              charging data
            </p>
          </div>

        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Project Overview</h2>
          <p style={pageStyles.body}>
            This project uses a StoryMap format to explore how EV charging
            access in Philadelphia intersects with broader patterns of
            transportation inequality and environmental burden. Rather than
            looking only at where chargers are located, the story asks who can
            actually access them, and which communities are still being left
            behind.
          </p>
          <p style={pageStyles.body}>
            The analysis brings public charging locations, EV adoption,
            traffic burden, and environmental justice indicators together to show that
            many neighborhoods facing higher pollution and social vulnerability
            still have limited charging access. The StoryMap format allowed me
            to combine spatial analysis, narrative structure, and policy context
            in a more public-facing form.
          </p>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>What This Project Taught Me</h2>
          <p style={pageStyles.body}>
            This project helped me think about how GIS can be
            used not only for technical analysis, but also for public
            communication and policy storytelling. It gave me an opportunity to translate
            spatial evidence into a format that is more accessible to broader
            audiences while still grounded in research.
          </p>
          <p style={pageStyles.body}>
            It also deepened my interest in transportation equity and showed me
            how mapping, narrative framing, and environmental justice research
            can work together to make infrastructure questions more visible and
            more actionable.
          </p>
        </section>
      </div>
    </Layout>
  );
}

const pageStyles = {
  page: {
    paddingTop: "20px",
    maxWidth: "820px",
    fontFamily: bodyFont,
    color: "#222",
  },
  breadcrumb: {
    fontSize: "11px",
    color: "#7f776f",
    marginBottom: "10px",
    fontFamily: bodyFont,
  },
  topMeta: {
    fontSize: "11px",
    color: "#8a8077",
    marginBottom: "6px",
    textAlign: "right",
    fontFamily: bodyFont,
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "16px",
    fontFamily: bodyFont,
  },
  title: {
    margin: 0,
    fontSize: "28px",
    lineHeight: 1.15,
    fontWeight: 700,
    letterSpacing: "-0.02em",
    color: "#111",
    fontFamily: bodyFont,
  },
  subtitle: {
    margin: "0 0 16px 0",
    fontSize: "15px",
    lineHeight: 1.7,
    color: "#555",
    maxWidth: "700px",
    fontFamily: bodyFont,
  },
  heroImageWrap: {
    width: "100%",
    marginTop: "8px",
    maxHeight: "360px",
    overflow: "hidden",
    borderRadius: "6px",
    background: "#ddd",
    fontFamily: bodyFont,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
  },
  heroImageLink: {
    display: "block",
    textDecoration: "none",
  },
  metaBlock: {
    marginTop: "8px",
    fontFamily: bodyFont,
  },
  metaText: {
    margin: "0 0 6px 0",
    fontSize: "14px",
    lineHeight: 1.7,
    color: "#444",
    fontFamily: bodyFont,
  },
  actionRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "14px",
    flexWrap: "wrap",
    margin: "10px 0 8px 0",
    fontFamily: bodyFont,
  },
  primaryButton: {
    display: "inline-block",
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
  section: {
    marginTop: "24px",
    fontFamily: bodyFont,
  },
  sectionTitle: {
    margin: "0 0 12px 0",
    fontSize: "18px",
    lineHeight: 1.4,
    color: "#222",
    fontFamily: bodyFont,
  },
  body: {
    margin: "0 0 10px 0",
    fontSize: "15px",
    lineHeight: 1.8,
    color: "#444",
    fontFamily: bodyFont,
  },
};