export const trebuchet =
  '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export const baseStyles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f3",
    color: "#222",
    fontFamily: trebuchet,
  },
  container: {
    maxWidth: "980px",
    margin: "0 auto",
    padding: "0 28px 48px",
    fontFamily: trebuchet,
  },
  header: {
    height: "72px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    fontFamily: trebuchet,
  },
  logo: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#5E6458",
    minWidth: "48px",
    fontFamily: trebuchet,
    textDecoration: "none",
  },
  topNav: {
    display: "flex",
    gap: "20px",
    flex: 1,
    alignItems: "center",
    fontFamily: trebuchet,
  },
  topLink: {
    textDecoration: "none",
    color: "#444",
    fontSize: "13px",
    fontFamily: trebuchet,
  },
  footer: {
    marginTop: "34px",
    paddingTop: "20px",
    borderTop: "1px solid #eee4dc",
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    flexWrap: "wrap",
    fontSize: "12px",
    color: "#777",
    fontFamily: trebuchet,
  },
  footerNav: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    fontFamily: trebuchet,
  },
  footerLink: {
    textDecoration: "none",
    color: "#777",
    fontFamily: trebuchet,
  },
  section: {
    marginTop: "26px",
    fontFamily: trebuchet,
  },
  sectionHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #eaded6",
    paddingBottom: "10px",
    marginBottom: "20px",
    fontFamily: trebuchet,
  },
  sectionTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 700,
    color: "#222",
    fontFamily: trebuchet,
  },
  viewAll: {
    fontSize: "13px",
    color: "#666",
    textDecoration: "none",
    fontFamily: trebuchet,
  },
  pageTitle: {
    fontSize: "40px",
    lineHeight: 1.05,
    margin: "12px 0 16px 0",
    fontWeight: 700,
    color: "#111",
    fontFamily: trebuchet,
  },
  lead: {
    fontSize: "15px",
    lineHeight: 1.8,
    color: "#444",
    maxWidth: "720px",
    margin: "0 0 18px 0",
    fontFamily: trebuchet,
  },
  body: {
    fontSize: "14px",
    lineHeight: 1.85,
    color: "#444",
    margin: "0 0 14px 0",
    fontFamily: trebuchet,
  },
  subTitle: {
    fontSize: "18px",
    lineHeight: 1.4,
    margin: "0 0 12px 0",
    color: "#222",
    fontFamily: trebuchet,
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  chip: {
    fontSize: "12px",
    lineHeight: 1,
    padding: "8px 10px",
    borderRadius: "999px",
    background: "#ece8e1",
    color: "#555",
    border: "1px solid #dfd7cc",
    fontFamily: trebuchet,
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    fontFamily: trebuchet,
    alignItems: "start",
  },
  card: {
    minWidth: 0,
    textDecoration: "none",
    color: "inherit",
    fontFamily: trebuchet,
  },
  imageWrap: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "4px",
    background: "#ddd",
    aspectRatio: "1.25 / 1",
  },
  cardImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  yearOverlay: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingTop: "14px",
    fontSize: "clamp(30px, 6vw, 42px)",
    color: "rgba(255,255,255,0.5)",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    pointerEvents: "none",
    fontFamily: trebuchet,
  },
  cardTitle: {
    marginTop: "12px",
    marginBottom: "8px",
    fontSize: "clamp(15px, 2vw, 18px)",
    lineHeight: 1.4,
    color: "#222",
    fontFamily: trebuchet,
  },
  cardSummary: {
    margin: 0,
    fontSize: "clamp(13px, 1.8vw, 15px)",
    lineHeight: 1.7,
    color: "#555",
    fontFamily: trebuchet,
  },
  postList: {
    width: "100%",
    fontFamily: trebuchet,
  },
  postRow: {
    display: "grid",
    gridTemplateColumns: "120px 1fr",
    gap: "14px",
    padding: "13px 0",
    borderBottom: "1px solid #eee4dc",
    textDecoration: "none",
    color: "inherit",
    fontFamily: trebuchet,
  },
  postDate: {
    fontSize: "13px",
    color: "#8a8077",
    fontFamily: trebuchet,
  },
  postTitle: {
    fontSize: "15px",
    color: "#333",
    fontFamily: trebuchet,
  },
  postExcerpt: {
    marginTop: "4px",
    fontSize: "12px",
    lineHeight: 1.7,
    color: "#7a726b",
    fontFamily: trebuchet,
  },
};

export const projects = [
  {
    year: "2025",
    slug: "/projects/basf",
    title: "BASF Decarbonization Project Case Analysis",
    summary:
      "A techno-economic and de-risking case study of a low-carbon syngas pathway for industrial decarbonization.",
    image: "/project-basf.jpg",
  },
  {
    year: "2025",
    slug: "/projects/solar-ev",
    title: "Solar-Powered EV Charger Site Selection",
    summary:
      "GIS-based MCDA and environmental justice screening for EV charging infrastructure in Philadelphia.",
    image: "/project-solar-ev.jpg",
  },
  {
    year: "2024",
    slug: "/projects/environmental-justice-gis",
    title: "Environmental Justice GIS Analysis",
    summary:
      "A spatial analysis of environmental burden and social vulnerability across urban communities.",
    image: "/project-ej-gis.jpg",
  },
  {
    year: "2024",
    slug: "/projects/flood-modeling",
    title: "Flood Inundation Prediction Modeling",
    summary:
      "An R-based spatial predictive modeling project for flood inundation analysis in Calgary and Portland.",
    image: "/project-flood.jpg",
  },
];

export const posts = [
  {
    date: "Mar 2026",
    slug: "/blog/growth-freight-urban-edge",
    title: "Growth, freight, and the urban edge",
    excerpt:
      "A reflection on how freight expansion, land use pressure, and ecological edges collide in planning.",
  },
  {
    date: "Nov 2025",
    slug: "/blog/gis-decision-making",
    title: "What GIS adds to environmental decision-making",
    excerpt:
      "A short note on how GIS helps turn environmental questions into clearer and more decision-ready spatial problems.",
  },
  {
    date: "Oct 2025",
    slug: "/blog/penn-climate-week-reflection",
    title: "What stayed with me after Penn Climate Week",
    excerpt:
      "A personal reflection on the ideas, tensions, and questions that stayed with me after Penn Climate Week.",
  },
  {
    date: "Jun 2025",
    slug: "/blog/wm-philadelphia-site-visit",
    title: "What I learned from a WM Philadelphia recycling facility visit",
    excerpt:
      "A site-visit reflection from my Penn Sustainability internship on what recycling infrastructure looks like in practice.",
  },
];