import Layout from "../../components/Layout";

const bodyFont = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';

export default function Flood() {
  return (
    <Layout>
      <div style={pageStyles.page}>
        <div style={pageStyles.breadcrumb}>All Projects | Flood Inundation Prediction Modeling</div>
        <div style={pageStyles.topMeta}>2024</div>
        <section style={pageStyles.hero}>
          <h1 style={pageStyles.title}>Flood Inundation Prediction Modeling</h1>
          <p style={pageStyles.subtitle}>
            A spatial predictive modeling project using a logistic regression
            model trained on Calgary flood data and transferred to Portland for
            inundation risk mapping.
          </p>
          <div style={pageStyles.actionRow}>
            <a
              href="/Calgary-Portland.html"
              target="_blank"
              rel="noreferrer"
              style={pageStyles.primaryButton}
            >
              View Full Report
            </a>
            <div style={pageStyles.actionNote}>
              This page highlights selected visuals and findings from the full R
              Markdown project.
            </div>
          </div>

          <div style={pageStyles.heroImageWrap}>
            <img
              src="/project-flood-hero.jpg"
              alt="Flood inundation project cover"
              style={pageStyles.heroImage}
            />
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Project Overview</h2>
          <p style={pageStyles.body}>
            In this project, I developed a spatial logistic regression model to
            predict flood inundation probability. The model used Calgary’s 2013
            flood event as the training reference and was then applied to
            Portland, Oregon, to estimate flood risk in a different urban
            context.
          </p>
          <p style={pageStyles.body}>
            Rather than reproducing the full report directly on this page, I
            used this project page to present the most important parts of the
            workflow, visuals, and findings. The complete R Markdown output is 
            linked above as a separate report.
          </p>
          <div style={pageStyles.metaBlock}>
            <p style={pageStyles.metaText}>
              <strong>Type:</strong> Spatial Predictive Modeling
            </p>
            <p style={pageStyles.metaText}>
              <strong>Tools:</strong> R Studio, ArcGIS, Logistic Regression
            </p>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>My Role</h2>
          <div style={pageStyles.bulletBlock}>
            <p style={pageStyles.body}>
              • Prepared and organized the spatial predictor variables through GIS
              and R workflows.
            </p>
            <p style={pageStyles.body}>
              • Built and tested a logistic regression model using Calgary flood
              data.
            </p>
            <p style={pageStyles.body}>
              • Applied the trained model to Portland and produced a quantile-based
              inundation risk map.
            </p>
            <p style={pageStyles.body}>
              • Interpreted model performance through accuracy, ROC, and confusion
              matrix results.
            </p>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Workflow</h2>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>1. Data Preparation</h3>
            <p style={pageStyles.body}>
              I prepared the model inputs by combining GIS-derived environmental
              variables and flood inundation data at the grid-cell level. This
              included elevation, slope, flow accumulation, distance to river,
              and land cover variables, all of which were processed to support a
              comparable modeling framework across Calgary and Portland. The
              predictor maps below show how these variables were structured in
              Calgary before model training.
            </p>
          </div>

          <div style={pageStyles.figureWrap}>
            <img
              src="/flood-inputs.jpg"
              alt="Flood project input variables"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 1. Spatial predictor maps prepared for Calgary, including
              elevation, slope, distance to river, land cover, and flow
              accumulation.
            </div>
          </div>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>2. Model Building</h3>
            <p style={pageStyles.body}>
              I used a spatial logistic regression model to estimate the
              probability of inundation. The model was trained on 70% of the
              Calgary dataset and tested on the remaining 30%, allowing the
              project to evaluate how well the model distinguished flooded and
              non-flooded areas before transferring the framework to Portland.
              The evaluation map below shows the spatial distribution of true
              positives, true negatives, false positives, and false negatives in
              Calgary.
            </p>
          </div>

          <div style={pageStyles.figureWrap}>
            <img
              src="/flood-model-evaluation.jpg"
              alt="Flood model evaluation results"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 2. Confusion-metrics map showing the spatial distribution
              of true positives, true negatives, false positives, and false
              negatives in Calgary.
            </div>
          </div>

          <div style={pageStyles.subBlock}>
            <h3 style={pageStyles.subTitle}>3. Transfer to Portland</h3>
            <p style={pageStyles.body}>
              After validation, I applied the trained Calgary model to Portland.
              Predicted probabilities were scaled and grouped into five
              quantile-based flood risk levels ranging from very low to very
              high. This made the final output more interpretable for planning
              and communication purposes.
            </p>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>Key Findings</h2>
          <p style={pageStyles.body}>
            The model showed strong overall performance, with an accuracy of
            91.47% and an AUC of 0.8059. The results suggested that the model was
            particularly effective at identifying non-inundated areas, while
            showing more uncertainty in flooded zones.
          </p>
          <p style={pageStyles.body}>
            When applied to Portland, the model identified higher-risk areas in
            low-lying zones and along river systems. The final prediction map
            showed that a Calgary-trained model could still provide useful
            planning insight in another city, especially where target-region
            inundation data may be limited.
          </p>

          <div style={pageStyles.figureWrap}>
            <img
              src="/flood-results-map.jpg"
              alt="Predicted flood inundation risk in Portland"
              style={pageStyles.figureImage}
            />
            <div style={pageStyles.caption}>
              Figure 3. Predicted flood inundation risk in Portland,
              classified into five quantile-based risk levels from very low to
              very high.
            </div>
          </div>
        </section>

        <section style={pageStyles.section}>
          <h2 style={pageStyles.sectionTitle}>What This Project Taught Me</h2>
          <p style={pageStyles.body}>
            This project strengthened my interest in spatial predictive
            modeling, especially in situations where data is incomplete but
            planning decisions still need to be made. It also gave me practical
            experience in connecting GIS-based feature engineering with
            interpretable statistical modeling in R.
          </p>
          <p style={pageStyles.body}>
            More broadly, the project helped me think about:
            how a model trained in one setting can still be useful in another, and
            how uncertainty needs to be communicated clearly when using models as
            decision-support tools.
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
  actionRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
    margin: "0 0 14px 0",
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
  actionNote: {
    fontSize: "13px",
    lineHeight: 1.6,
    color: "#666",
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