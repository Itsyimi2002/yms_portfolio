import Layout from "../../components/Layout";
import { baseStyles as styles } from "../../data/siteData";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function Basf() {
  return (
    <Layout>
      <section style={basfStyles.pageWrap}>
        <div style={basfStyles.breadcrumb}>
          All Projects | BASF Decarbonization Project Case Analysis
        </div>

        <div style={basfStyles.topMeta}>2025</div>

        <h1 style={basfStyles.title}>BASF Decarbonization Project Case Analysis</h1>

        <p style={basfStyles.subtitle}>
          A techno-economic and de-risking case study on low-carbon syngas production at BASF Freeport.
        </p>

        <div style={basfStyles.heroImageWrap}>
          <img
            src="/basf-hero.jpg"
            alt="BASF Freeport industrial decarbonization project"
            style={basfStyles.heroImage}
          />
        </div>

        <section style={basfStyles.textSection}>
          <p style={basfStyles.body}>
            In this project, I analyzed BASF’s Freeport low-carbon syngas demonstration project through a
            techno-economic, life-cycle, and de-risking perspective. The project uses
            renewable-electricity-powered plasma gasification to convert liquid chemical byproducts into
            low-carbon syngas and hydrogen, with the potential to reduce CO₂ emissions by about 75%
            compared with baseline incineration.
          </p>

          <div style={basfStyles.metaBlock}>
            <p style={basfStyles.metaText}>
              <strong>Type:</strong> Industrial Decarbonization Case Study
            </p>
            <p style={basfStyles.metaText}>
              <strong>Tools:</strong> TEA, LCA, Risk Assessment, Policy Analysis
            </p>
          </div>
        </section>

        <section style={basfStyles.textSection}>
          <h2 style={basfStyles.sectionTitle}>Project Overview</h2>
          <p style={basfStyles.body}>
            This case study examined whether BASF’s Freeport site could replace a linear waste-incineration
            pathway with a more circular and lower-carbon production system. Under the baseline case,
            liquid byproduct streams are incinerated and fossil-based syngas is produced separately,
            creating both direct emissions and additional fossil resource demand. The proposed pathway
            instead uses renewable-electricity-powered plasma gasification to recover value from
            byproducts and generate low-carbon syngas and hydrogen for onsite reuse.
          </p>
        </section>

        <section style={basfStyles.textSection}>
          <h2 style={basfStyles.sectionTitle}>My Role</h2>
          <div style={basfStyles.bulletBlock}>
            <p style={basfStyles.body}>
              • Conducted a preliminary techno-economic analysis (TEA) and life-cycle assessment (LCA) of
              BASF’s plasma gasification pathway for low-carbon syngas and hydrogen production.
            </p>
            <p style={basfStyles.body}>
              • Compared the proposed pathway against baseline incineration and translated technical
              findings into decision-ready takeaways, including strong emissions-reduction potential and
              implementation-relevant insights.
            </p>
            <p style={basfStyles.body}>
              • Developed a FOAK de-risking and decision-gate perspective to identify priority risks and
              mitigation actions for scale-up.
            </p>
            <p style={basfStyles.body}>
              • Evaluated policy, infrastructure, and implementation conditions shaping project viability
              and replication potential.
            </p>
          </div>
        </section>

        <section style={basfStyles.textSection}>
          <h2 style={basfStyles.sectionTitle}>My Analysis Focused on Four Parts</h2>

          <div style={basfStyles.subBlock}>
            <h3 style={basfStyles.subTitle}>1. System Framing</h3>
            <p style={basfStyles.body}>
              Defined the system boundary from inputs, onsite processes, and outputs to compare the BASF
              project pathway with baseline incineration.
            </p>

            <div style={basfStyles.figureWrap}>
              <img
                src="/basf-figure-1.png"
                alt="BASF system boundary and process flow"
                style={basfStyles.figure}
              />
              <p style={basfStyles.caption}>
                Figure 1. System boundary and process flow of the BASF Freeport plasma gasification project.
              </p>
            </div>
          </div>

          <div style={basfStyles.subBlock}>
            <h3 style={basfStyles.subTitle}>2. Life-cycle Logic</h3>
            <p style={basfStyles.body}>
              I evaluated how renewable electricity, byproduct recovery, and reduced fossil syngas demand
              could lower lifecycle emissions.
            </p>

            <div style={basfStyles.figureWrap}>
              <img
                src="/basf-figure-2.png"
                alt="BASF LCA system boundary comparison"
                style={basfStyles.figure}
              />
              <p style={basfStyles.caption}>
                Figure 2. Process workflow and LCA system boundary used to compare the project scenario and
                baseline scenario.
              </p>
            </div>
          </div>

          <div style={basfStyles.subBlock}>
            <h3 style={basfStyles.subTitle}>3. Techno-economic Analysis</h3>
            <div style={basfStyles.bulletBlock}>
              <p style={basfStyles.body}>
                To evaluate the techno-economic feasibility of the BASF pathway, I developed a structured cost framework covering both capital expenditure (CAPEX) and operating expenditure (OPEX). I used Excel to organize assumptions, cost categories, and scenario inputs in a way that could support transparent comparison and decision-relevant interpretation.
              </p>
              <p style={basfStyles.body}>
                For CAPEX, I estimated major cost components including machinery, offsite and utility systems (OSBL), engineering and procurement, and contingency. These categories were used to frame the upfront investment requirements of the proposed plasma gasification pathway.
              </p>
              <p style={basfStyles.body}>
                For OPEX, I assessed recurring annual costs including raw materials and consumables, labor, maintenance, insurance, utilities, and manufacturing overhead. This operating-cost structure helped evaluate how the project’s annual economics would be shaped under different infrastructure and policy conditions.
              </p>
              <p style={basfStyles.body}>
                Rather than treating cost estimation as a standalone exercise, I used the CAPEX and OPEX framework to support a broader decision-support analysis, connecting technical design choices with implementation feasibility, operational risk, and long-term project viability.
              </p>
            </div>
          </div>

          <div style={basfStyles.subBlock}>
            <h3 style={basfStyles.subTitle}>4. De-risking</h3>
            <div style={basfStyles.bulletBlock}>
              <p style={basfStyles.body}>
                Because this project involves a first-of-a-kind deployment, de-risking is a central part of the analysis. The goal was not only to ask whether the pathway looked promising on paper, but also whether it could be implemented reliably at scale.
              </p>
              <p style={basfStyles.body}>
                I examined technology-maturity risks such as process performance, syngas quality, and operational stability, since these factors would directly affect whether the system could perform consistently under real industrial conditions.
              </p>
              <p style={basfStyles.body}>
                I also considered integration and implementation risks, including compatibility with existing site infrastructure, engineering complexity, equipment availability, and supply-chain readiness for a first-of-a-kind project.
              </p>
              <p style={basfStyles.body}>
                In addition, I considered environmental, safety, and long-term operational risks that could shape permitting, reliability, and broader scale-up decisions. This de-risking perspective helped position the project as a decision-support case study, linking technical promise with the practical conditions required for deployment.
              </p>
            </div>
            <div style={basfStyles.figureWrap}>
              <img
                src="/basf-figure-4.png"
                alt="BASF risk analysis table"
                style={basfStyles.figure}
              />
              <p style={basfStyles.caption}>
                <strong><em>Figure 3.</em></strong> Risk analysis framework summarizing major implementation and scale-up risks across cost, market, policy, and organizational dimensions.
              </p>
            </div>
          </div>
        </section>

        <section style={basfStyles.textSection}>
          <h2 style={basfStyles.sectionTitle}>Key Findings</h2>
          <div style={basfStyles.bulletBlock}>
            <p style={basfStyles.body}>
              The analysis suggests that the BASF pathway has strong potential as a lower-carbon alternative to baseline incineration, especially when evaluated within BASF’s broader industrial and infrastructure context.
            </p>
            <p style={basfStyles.body}>
              From a techno-economic perspective, the project benefits from economies of scale: unit production cost declines as annual output increases, indicating that larger-scale deployment improves cost competitiveness.
            </p>
            <p style={basfStyles.body}>
              The project also appears more resilient because BASF can integrate syngas and hydrogen into internal operations, reducing dependence on external offtake and strengthening the business case beyond emissions reduction alone.
            </p>
            <p style={basfStyles.body}>
              At the same time, the findings show that technical promise alone is not enough. Long-term viability still depends on implementation readiness, policy support, operating conditions, and the ability to manage first-of-a-kind scale-up risk.
            </p>
          </div>

          <div style={basfStyles.figureWrap}>
            <img
              src="/basf-figure-5.png"
              alt="BASF key findings visual"
              style={basfStyles.figure}
            />
            <p style={basfStyles.caption}>
                <strong><em>Figure 4.</em></strong> Production-cost curve showing how manufacturing cost declines as annual production volume increases, highlighting the importance of scale in the project’s techno-economic performance.
            </p>
          </div>
        </section>

        <section style={basfStyles.textSection}>
          <h2 style={basfStyles.sectionTitle}>What This Project Taught Me</h2>
          <p style={basfStyles.body}>
            This case study deepened my understanding of how sustainability analysis often requires business, policy, and technical perspectives to be considered together rather than in isolation. It helped me see that evaluating a decarbonization pathway is not only about emissions reduction, but also about incentives, infrastructure, cost structure, implementation conditions, and the broader system in which a project operates.
          </p>
          <p style={basfStyles.body}>
            It also strengthened my understanding of decarbonization technologies at a broader level, especially the complexity of first-of-a-kind (FOAK) projects. Through this work, I gained a stronger appreciation for how many factors must be assessed at once—from technical feasibility and operational risk to policy support, financing, and scale-up readiness. This is the kind of research and decision-support work I hope to continue pursuing in sustainability, environmental planning, and energy transition.
          </p>
        </section>
      </section>
    </Layout>
  );
}

const basfStyles = {
  pageWrap: {
    paddingTop: "20px",
    maxWidth: "820px",
    fontFamily: bodyFont,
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

  title: {
    margin: "0 0 12px 0",
    fontSize: "28px",
    lineHeight: 1.15,
    fontWeight: 700,
    color: "#111",
    fontFamily: bodyFont,
  },

  subtitle: {
    margin: "0 0 18px 0",
    fontSize: "15px",
    lineHeight: 1.7,
    color: "#555",
    maxWidth: "700px",
    fontFamily: bodyFont,
  },

  heroImageWrap: {
    width: "100%",
    marginBottom: "22px",
    borderRadius: "4px",
    overflow: "hidden",
    background: "#ddd",
  },

  heroImage: {
    width: "100%",
    display: "block",
    objectFit: "cover",
    maxHeight: "360px",
  },

  textSection: {
    marginBottom: "24px",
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

  subBlock: {
    marginTop: "16px",
    fontFamily: bodyFont,
  },

  figureWrap: {
    marginTop: "12px",
    marginBottom: "8px",
    fontFamily: bodyFont,
  },

  figure: {
    width: "100%",
    maxWidth: "560px",
    display: "block",
    border: "1px solid #e4ddd4",
    borderRadius: "2px",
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