import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function PennClimateWeekReflection() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>Writing & Notes | Notes</div>
        <div style={pageStyles.topMeta}>Oct 2025</div>

        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>
            What stayed with me after Penn Climate Week
          </h1>
          <img
            src="/penn-climate-week-hero.jpg"
            alt="Penn Climate Week event"
            style={pageStyles.heroImage}
          />
        </section>

        <section style={pageStyles.section}>
          <p style={pageStyles.body}>
            Penn Climate Week 2025 made a strong impression on me, partly
            because of its scale and partly because of its range. The week’s
            theme was “Hot Spots,” and the official program described dozens of
            events spanning everything from energy policy and history to
            engineering and medicine. That breadth stayed with me. It reminded
            me that climate work is never only about one discipline, one tool,
            or one solution.
          </p>

          <p style={pageStyles.body}>
            What I kept noticing throughout the week was how quickly one climate
            question could open into many others. Conversations about heat,
            infrastructure, data, migration, and technology never stayed neatly
            in their own lane. They kept returning to people, systems,
            trade-offs, and responsibility. I think that is what made the week
            feel so meaningful to me. It was less about finding one perfect
            answer and more about learning how to hold complexity without losing
            urgency.
          </p>

          <p style={pageStyles.body}>
            One idea that stayed with me most was the framing of migration as
            adaptation rather than only crisis. That shifted something for me.
            It reminded me that climate adaptation is not just about physical
            infrastructure or technical innovation, but also about dignity,
            survival, and the difficult choices people are forced to make when
            environmental conditions change. That connected strongly to the
            kinds of questions I care about most: justice, resilience, and what
            it means to plan for a future that is both practical and fair.
          </p>

          <p style={pageStyles.body}>
            I also appreciated how Climate Week brought together different ways
            of thinking, from scientific research to public communication. Even
            the week’s larger keynote events made that clear. One official event
            featured Bill Nye in conversation with Michael Mann, which captured
            something I think Penn Climate Week does especially well: it treats
            climate as both a technical challenge and a public-facing one. That
            combination of expertise, communication, and responsibility is
            something I find myself returning to more and more.
          </p>

          <p style={pageStyles.body}>
            I left Climate Week thinking again about why I am drawn to this
            field in the first place. What I value most is exactly that mix of
            science, policy, design, and human experience. The week reminded me
            that environmental work is at its best when it combines systems
            thinking with empathy, and data with a real sense of responsibility.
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