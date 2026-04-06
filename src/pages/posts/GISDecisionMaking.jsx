import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function GISDecisionMaking() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>Writing & Notes | Notes</div>
        <div style={pageStyles.topMeta}>Nov 2025</div>

        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>
            What GIS adds to environmental decision-making
          </h1>
          <img
            src="/gis-note-hero.png"
            alt="GIS visualization on a screen"
            style={pageStyles.heroImage}
          />
        </section>

        <section style={pageStyles.section}>
          <p style={pageStyles.body}>
            When I was in undergrad, one of my favorite movies was Dead Poets
            Society. There is a scene where Keating asks his students to tear
            pages out of their textbook. The point, of course, is not really
            about the textbook itself. It is about learning to think
            independently and not accepting every definition handed to you as
            fixed truth.
          </p>

          <p style={pageStyles.body}>
            I have been thinking about GIS in a similar way. Instead of starting
            with whatever the textbook says GIS is, I have become more
            interested in asking what GIS actually feels like in practice, and
            what kind of work it really allows us to do.
          </p>

          <p style={pageStyles.body}>
            At first, learning GIS feels incredibly practical. It teaches you
            how to bring maps, text, numbers, and graphics together into one
            clear structure. It helps you present current conditions,
            analytical findings, and even future trends in a way that is more
            visual, more coherent, and often more persuasive. Whether you are
            giving a presentation, writing up results, or trying to make a case
            for a project, strong GIS work changes how people understand what
            you are showing them.
          </p>

          <p style={pageStyles.body}>
            I started to understand this more clearly through the projects I
            have worked on. In my flood inundation prediction project, GIS was
            never only about producing the final maps. It shaped how I thought
            about the problem from the beginning: elevation, slope, distance to
            river, flow accumulation, and land cover were not just variables,
            but spatial relationships that helped explain why flood risk forms
            the way it does. The final maps mattered, but what mattered more was
            that GIS helped me break a complicated environmental problem into
            something more understandable. I also saw this in environmental
            justice mapping and in building a StoryMap. GIS helped me notice
            how environmental burden, social vulnerability, and infrastructure
            do not exist separately. It also showed me that GIS is not only
            analytical, but expressive. It can organize maps, text, numbers,
            and visual evidence together in a way that makes a story clearer
            and more convincing.
          </p>

          <p style={pageStyles.body}>
            I felt this even more strongly in my capstone on solar-powered EV
            charging siting in Philadelphia. That project was never simply about
            finding the best places. It was about bringing together solar
            potential, charger shortages, demand, accessibility, substations,
            and parking constraints in a way that could become a first-stage
            decision-support tool. GIS was important there not only because it
            could show results, but because it could help structure complexity.
          </p>

          <p style={pageStyles.body}>
            The more I learn, the less I think GIS is only about making maps
            look polished. What keeps me interested is that it helps make
            relationships clearer. It helps trace where a problem comes from,
            how different factors connect to each other, and how patterns may
            unfold over time. In that sense, GIS is not just a display tool. It
            is also a way of organizing thought.
          </p>

          <p style={pageStyles.body}>
            I have even started to question the common idea that GIS is just a
            tool. Of course it involves software, workflows, and technical
            processes, but that description feels too small. Behind GIS is a way
            of structuring spatial information, processing it, visualizing it,
            and turning it into something usable. That is why I see GIS not
            simply as a software skill, but as a way of thinking through
            spatial problems.
          </p>

          <p style={pageStyles.body}>
            Maybe that is what keeps drawing me back to it. GIS sits somewhere
            between analysis and expression. It helps make complexity visible,
            but it also helps make it explainable. And in a time when so much
            depends on how clearly we communicate what we see, that matters more
            than I used to think.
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