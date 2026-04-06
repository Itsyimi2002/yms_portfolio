import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function SolarEv() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>
          All Projects | Solar-Powered EV Charger Site Selection
        </div>
        <div style={pageStyles.topMeta}>2026</div>

        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>Solar-Powered EV Charger Site Selection</h1>
          <p style={pageStyles.subtitle}>
            A GIS-based capstone project that combines multi-criteria site
            selection, spatial analysis, and implementation-oriented screening
            to identify high-potential locations for solar-powered EV charging
            infrastructure in Philadelphia and support an implementation-ready
            first-stage planning framework.
          </p>

          <div style={pageStyles.heroImageWrap}>
            <img
              src="/project-solar-hero.jpg"
              alt="Solar-powered EV charger site selection project cover"
              style={pageStyles.heroImage}
            />
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Project Overview</h2>
          <p style={pageStyles.body}>
            My capstone project developed a GIS-based site selection framework
            for solar-powered EV charging stations in Philadelphia. The project
            focused on identifying parking-related candidate sites and ranking
            them through a multi-criteria decision analysis approach that
            balanced solar suitability, EV charging demand, infrastructure
            feasibility, and implementation-oriented spatial constraints.
          </p>
          <p style={pageStyles.body}>
            The goal was not only to produce a citywide suitability map, but to
            move toward a more decision-ready shortlist of sites that could
            support future charging infrastructure planning. Rather than treating
            siting as a purely technical exercise, the project was designed as a
            first-stage implementation framework that could help narrow where
            public agencies, utilities, or institutional stakeholders might look
            first.
          </p>
          <p style={pageStyles.body}>
            It also connects to broader policy and planning questions:
            how charging infrastructure can be deployed in a way that is
            practical, scalable, and better aligned with local implementation
            constraints. In that sense, the GIS workflow was not just about
            mapping suitable areas, but about producing a more useful decision-
            support tool for real-world infrastructure planning.
          </p>
          <div style={pageStyles.metaBlock}>
            <p style={pageStyles.metaText}>
              <strong>Type:</strong> Capstone Project / GIS-Based Site Selection
            </p>
            <p style={pageStyles.metaText}>
              <strong>Tools:</strong> ArcGIS Pro, GIS, AHP, MCDA, Spatial
              Analysis, R
            </p>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>My Role</h2>
          <div style={pageStyles.bulletBlock}>
            <p style={pageStyles.body}>
              • Defined the site selection framework, research structure, and
              spatial criteria for identifying high-potential candidate sites.
            </p>
            <p style={pageStyles.body}>
              • Prepared, cleaned, and integrated multiple GIS layers including
              parking-related parcels, solar irradiance, tree canopy, EV demand,
              charging access, substations, and traffic indicators.
            </p>
            <p style={pageStyles.body}>
              • Used GIS workflows to compare and interpret candidate locations,
              refine site feasibility, and translate multiple spatial layers
              into a citywide ranking logic.
            </p>
            <p style={pageStyles.body}>
              • Applied AHP-based weighting and a weighted linear combination
              method to produce suitability scores and prioritize sites.
            </p>
            <p style={pageStyles.body}>
              • Interpreted the final ranking patterns through both a technical
              and planning lens, with attention to implementation relevance.
            </p>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Workflow</h2>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>1. Candidate Site Definition</h3>
            <p style={pageStyles.body}>
              I began by identifying a citywide set of parking-related polygons
              as the candidate pool for analysis. These sites were refined to
              focus the project on realistic locations where solar-powered EV
              charging infrastructure could plausibly be implemented. This first
              filtering step was important because it moved the project closer to
              a practical siting workflow rather than a purely abstract citywide
              suitability exercise.
            </p>
          </div>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>2. Input Variables and Spatial Layers</h3>
            <p style={pageStyles.body}>
              The site selection model incorporated several key spatial inputs,
              including solar irradiance, tree canopy, zoning-adjusted EV
              demand, existing public charging access, proximity to substations,
              and AADT. Together, these variables represented technical
              feasibility, charging need, and implementation readiness. The map
              set below shows how these inputs were organized spatially across
              Philadelphia, including solar potential, EV adoption, substations,
              and traffic intensity. This was also the part of the project where
              GIS was most central, because each layer had to be prepared,
              aligned, interpreted, and then translated into a comparable
              decision-support structure.
            </p>
          </div>

          <div style={pageStyles.figureWrap}>
            <img
              src="/solar-inputs.jpg"
              alt="Solar EV siting input layers"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 1. Selected GIS input layers used in the siting analysis,
              including solar potential, EV adoption, substations, and AADT
              across Philadelphia.
            </div>
          </div>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>3. Weighting and Suitability Modeling</h3>
            <p style={pageStyles.body}>
              I used an AHP-informed weighting framework and a weighted linear
              combination approach to produce suitability scores for candidate
              sites. This step translated multiple spatial criteria into a
              comparable ranking system and made it possible to prioritize sites
              across the city. The diagnostic chart below compares mean factor
              contributions for all sites versus the top-ranked group, helping
              explain which variables were most influential in the final
              prioritization.
            </p>
          </div>

          <div style={pageStyles.figureWrap}>
            <img
              src="/solar-weighting-diagnostics.jpg"
              alt="Solar EV weighting and suitability diagnostics"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 2. Mean weighted contribution to score for all candidate
              sites compared with the Top 50 prioritized sites, highlighting the
              relative importance of supply gap, solar resource, shading, and
              other siting factors.
            </div>
          </div>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>4. Prioritization and Interpretation</h3>
            <p style={pageStyles.body}>
              After producing the citywide suitability surface, I identified the
              highest-priority candidate locations and interpreted the spatial
              patterns behind them. This helped connect the GIS workflow to a
              more practical planning output, rather than stopping at a purely
              technical model result.
            </p>
          </div>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>5. Planning and Implementation Focus</h3>
            <p style={pageStyles.body}>
              A key part of the project was thinking beyond the map itself.
              Instead of treating the final suitability surface as the end
              product, I used it as a way to identify which sites might deserve
              earlier attention in a first-stage planning process. The map below
              compares the Top 50 priorities with the existing public charging
              network, making it easier to see where new high-priority sites may
              complement current access patterns. This framing made the project
              more useful for implementation discussion, phasing, and
              decision-making.
            </p>
          </div>

          <div style={pageStyles.figureWrap}>
            <img
              src="/solar-top-sites.jpg"
              alt="Top prioritized solar EV candidate sites"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 3. Top 50 prioritized candidate sites shown alongside the
              existing public EV charging network in Philadelphia.
            </div>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Key Findings</h2>
          <p style={pageStyles.body}>
            The final results showed that higher-priority sites were especially
            concentrated in South and Southwest Philadelphia. Site rankings were
            strongly influenced by charging deficit, solar suitability, and
            implementation-related feasibility, suggesting that the most useful
            locations were not simply those with high theoretical demand, but
            those where multiple practical conditions aligned. The citywide map
            makes that pattern visible by showing where the highest suitability
            classes cluster across Philadelphia.
          </p>
          <p style={pageStyles.body}>
            The project also showed the value of moving from broad citywide
            suitability analysis to a more focused shortlist of candidate sites.
            This made the final output more interpretable and more relevant for
            infrastructure planning. 
          </p>

          <div style={pageStyles.figureWrap}>
            <img
              src="/solar-results-citywide.jpg"
              alt="Citywide solar EV suitability results"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 4. Citywide suitability classes across Philadelphia, from
              lowest to highest, showing where implementation-relevant priority
              areas are concentrated.
            </div>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>What This Project Taught Me</h2>
          <p style={pageStyles.body}>
          This project brought together many of the topics and methods I have been 
          most interested in throughout graduate school: GIS, renewable energy, 
          multi-criteria decision-making, and implementation-oriented sustainability planning. 
          It also helped me think more critically about how GIS can support infrastructure 
          decisions in a way that is both analytical and practical. 
          The capstone showed me how a spatial workflow can move beyond mapping 
          and become a clearer first-stage decision-support tool for complex urban
          sustainability questions.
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
  section: {
    marginTop: "24px",
    fontFamily: bodyFont,
  },
  metaBlock: {
    marginTop: "12px",
    fontFamily: bodyFont,
  },
  metaText: {
    margin: "0 0 6px 0",
    fontSize: "14px",
    lineHeight: 1.7,
    color: "#444",
    fontFamily: bodyFont,
  },
  sectionTitle: {
    margin: "0 0 12px 0",
    fontSize: "18px",
    lineHeight: 1.4,
    color: "#222",
    fontFamily: bodyFont,
  },
  subBlock: {
    marginTop: "16px",
    fontFamily: bodyFont,
  },
  subTitle: {
    margin: "0 0 8px 0",
    fontSize: "16px",
    lineHeight: 1.5,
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
  bulletBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    fontFamily: bodyFont,
  },
  figureWrap: {
    marginTop: "12px",
    marginBottom: "8px",
    fontFamily: bodyFont,
  },
  figureImage: {
    width: "100%",
    maxWidth: "560px",
    display: "block",
    objectFit: "cover",
    borderRadius: "6px",
    border: "1px solid #e4ddd4",
    background: "#fff",
  },
  caption: {
    marginTop: "8px",
    fontSize: "12px",
    lineHeight: 1.7,
    color: "#7a726b",
    maxWidth: "560px",
    fontFamily: bodyFont,
  },
};