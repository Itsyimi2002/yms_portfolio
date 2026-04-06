import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function WMPhiladelphiaSiteVisit() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>Writing & Notes | Notes</div>
        <div style={pageStyles.topMeta}>Jun 2025</div>

        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>
            What I learned from a WM Philadelphia recycling facility visit
          </h1>
          <img
            src="/wm-philly-visit-hero.jpg"
            alt="Visit to WM Philadelphia recycling facility"
            style={pageStyles.heroImage}
          />
        </section>

        <section style={pageStyles.section}>
          <p style={pageStyles.body}>
            During my internship with Penn Sustainability, I had the privilege
            of visiting WM’s recycling facility in Philadelphia. Before that
            visit, recycling had always felt like something I understood mostly
            from the outside—bins, signage, sorting rules, and diversion goals.
            But being inside the facility made it feel much more physical,
            industrial, and real.
          </p>

          <p style={pageStyles.body}>
            What stayed with me most was the sense that recycling is not a
            simple or passive process. From what I saw during the visit, there
            was a lot happening at once—machines, movement, sorting lines, and
            layers of coordination that make the whole system function. It
            reminded me that sustainability is rarely just about having the
            right intention. It depends on infrastructure, operations, labor,
            and the ability to move material through a system that is efficient
            enough to actually work.
          </p>

          <p style={pageStyles.body}>
            I also found myself thinking about how easy it is to talk about
            circularity in broad and optimistic terms, while forgetting how much
            engineering and management are required behind the scenes. Visiting
            the facility helped me understand recycling as a chain of decisions
            rather than a single act. By the time a bottle, box, or cup reaches
            a recycling facility, its future already depends on collection
            systems, contamination levels, sorting capacity, market demand, and
            the design of the facility itself.
          </p>

          <div style={pageStyles.inlineImageWrap}>
            <img
              src="/wm-philly-visit-facility.jpg"
              alt="Inside the WM Philadelphia recycling facility"
              style={pageStyles.inlineImage}
            />
          </div>

          <p style={pageStyles.body}>
            What I appreciated most about the visit was that it brought
            sustainability back down to the level of practice. At Penn, I often
            think about systems, policy, and planning. At WM, I was reminded
            that those ideas only matter if they can operate in the real world.
            The visit made me more interested in the space between environmental
            goals and implementation—between what we hope a system will do and
            what it actually takes to make that system run every day.
          </p>

          <p style={pageStyles.body}>
            I still remember the feeling of standing inside the facility and
            realizing how different it was from the clean, simplified image
            people often have of recycling. It was louder, faster, and more
            complex than I expected. That contrast stayed with me. It made me
            think that one of the most important parts of sustainability work is
            learning how to see these systems as they really are—not just as
            ideas, but as places shaped by people, machinery, constraints, and
            constant adjustment.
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
    alignItems: "center",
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
    width: "70%",
    maxWidth: "500px",
    height: "auto",
    display: "block",
    marginTop: "12px",
    borderRadius: "4px",
  },
  section: {
    marginTop: "24px",
    fontFamily: bodyFont,
  },
  inlineImageWrap: {
    margin: "18px 0 20px 0",
    display: "flex",
    justifyContent: "center",
  },
  inlineImage: {
    width: "76%",
    maxWidth: "540px",
    height: "auto",
    display: "block",
    borderRadius: "4px",
  },
  body: {
    margin: "0 0 14px 0",
    fontSize: "15px",
    lineHeight: 1.9,
    color: "#444",
    fontFamily: bodyFont,
  },
};