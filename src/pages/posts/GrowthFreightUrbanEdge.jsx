import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function GrowthFreightUrbanEdge() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>Writing & Notes | Notes</div>
        <div style={pageStyles.topMeta}>Mar 2026</div>

        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>Growth, freight, and the urban edge</h1>
          <img
            src="/growth-freight-hero.jpg"
            alt="Freight and urban edge landscape"
            style={pageStyles.heroImage}
          />
        </section>

        <section style={pageStyles.section}>
          <p style={pageStyles.body}>
            One planning question I keep coming back to is what happens at the
            urban edge, where growth pressures meet farmland, wetlands, and open
            space. I started thinking more seriously about this while working on
            a transportation planning case in the Lehigh Valley. On the surface,
            a new roadway and logistics hub can sound like a straightforward
            economic development strategy. But the more I looked at it, the more
            it felt like a question about what kind of regional growth we are
            actually choosing to support.
          </p>

          <p style={pageStyles.body}>
            What stood out to me was how quickly freight efficiency can become a
            land use issue. Extending infrastructure into a greenfield edge does
            not just move trucks more easily. It can encourage leapfrog
            development, connect isolated parcels into larger impervious
            landscapes, push industrial pressure into farmland and wetlands, and
            reinforce auto-oriented growth in places that are already
            environmentally fragile. In a region dealing with ozone
            nonattainment and stormwater concerns, those changes are not small.
          </p>

          <p style={pageStyles.body}>
            This semester, taking land conservation made me think about that
            urban edge in a different way. It became harder for me to see those
            areas as leftover land or just future development space. Farmland,
            wetlands, and open land are not blank areas waiting to be filled.
            They already hold ecological value, hydrological function, and a
            different idea of what long-term planning can protect.
          </p>

          <p style={pageStyles.body}>
            That shift in perspective made the freight case stay with me even
            more. A roadway or logistics project may be presented as an
            efficiency solution, but it also reshapes what gets fragmented, what
            gets preserved, and what kind of growth pattern becomes harder to
            reverse later. Looking at the case through a land conservation lens
            made me realize that transportation planning and conservation are
            not separate conversations at all. They are often talking about the
            same land, just with very different priorities.
          </p>

          <p style={pageStyles.body}>
            What I found most interesting was that the alternatives were not
            unrealistic. Ideas like urban growth boundaries, transfer of
            development rights, infill redevelopment, and freight electrification
            pointed to a different model of growth, one that works more with
            existing infrastructure instead of expanding outward by default.
            That is why this case stayed with me. It made me think of the urban
            edge not as leftover land, but as one of the clearest places where
            planning choices become visible.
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
  heroImage: {
    width: "100%",
    maxWidth: "720px",
    height: "auto",
    display: "block",
    marginTop: "12px",
    borderRadius: "4px",
  },
  section: {
    marginTop: "24px",
    fontFamily: bodyFont,
  },
  body: {
    margin: "0 0 14px 0",
    fontSize: "15px",
    lineHeight: 1.9,
    color: "#444",
    fontFamily: bodyFont,
  },
};