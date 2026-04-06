import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { baseStyles as styles, trebuchet } from "../data/siteData";

export default function About() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const tools = [
    "Sustainability",
    "Decision Support",
    "R",
    "Python",
    "ArcGIS Pro",
    "Data Analysis",
    "Predictive Modeling",
    "Data Visualization",
    "Life Cycle Assessmeng",
    "Techno-Economic Analysis",
    "Photoshop",
    "Framer",
    "Web Design",
  ];



  const timeline = [
    {
      year: "Sept 2020",
      title: "University of Nottingham",
      subtitle: "BSc Environmental Sciences",
      text:
        "I began my undergraduate studies in Environmental Sciences at the University of Nottingham. This was where my interest in environmental problem-solving became more concrete and where I started connecting science with real-world systems.",
      image: "/timeline-nottingham.jpg",
      side: "left",
      offset: "0px",
    },
    {
      year: "June 2021",
      title: "China-CEEC Expo",
      subtitle: "Translator",
      text:
        "I worked as a translator at the 2nd China-CEEC Expo & International Consumer Goods Fair. It was an early experience that strengthened my communication skills and my comfort working across people, logistics, and fast-moving environments.",
      image: "",
      side: "right",
      offset: "-320px",
    },
    {
      year: "Sept 2021",
      title: "Environmental Archaeology Research",
      subtitle: "Research Assistant",
      text:
        "I mapped archaeological sites and cultural relics using 3D GIS tools for digital history archives, helping build a spatial database of more than 1,000 cultural relics and contributing to public-facing geospatial visualizations.",
      image: "/timeline-archaeology.jpg",
      link: "https://www.nottingham.edu.cn/cn/university-life/news/article.aspx?id=4881b6b2-2dbd-4a2e-bc73-9c4d34076c90&language=zh",
      side: "right",
      offset: "140px",
    },
    {
      year: "May 2022",
      title: "Renewable Energy Building Retrofit",
      subtitle: "Project Member",
      text:
        "I worked on a GIS-based building energy consumption database and supported wind-solar hybrid simulation analysis for one of China’s early fully renewable-powered buildings, contributing to recommendations that improved renewable efficiency by 16%.",
      image: "",
      side: "left",
      offset: "-250px",
    },
    {
      year: "Sept 2022",
      title: "Flood Risk & Hydropower Research",
      subtitle: "Research Assistant",
      text:
        "Using Python, R, and GIS, I analyzed interactions between more than 200 Mekong River dams and transboundary flood risk, producing multiple flood-risk scenarios intended to support policy recommendations and early-warning planning.",
      side: "left",
      offset: "70px",
    },
    {
      year: "Feb 2023",
      title: "Cancer Research Shop",
      subtitle: "Volunteer",
      text:
        "I supported day-to-day store operations including merchandising, donation intake, pricing, customer interaction, and inventory tasks. It was a small role, but one that taught me a lot about responsibility, communication, and practical teamwork.",
      image: "",
      side: "right",
      offset: "-100px",
    },
    {
      year: "Aug 2024",
      title: "University of Pennsylvania",
      subtitle: "Master of Environmental Studies",
      text:
        "Coming to Penn for my MES program pushed me further toward adaptation, resilience, and decision-oriented environmental analysis. Graduate school helped me clarify that I’m most interested in work that sits between technical analysis and implementation.",
      image: "",
      side: "left",
      offset: "50px",
    },
    {
      year: "Mar 2025",
      title: "Program Representative",
      subtitle: "Penn Environmental Group · Sustainability Student Advisory Group",
      text:
        "At Penn, I also took on representative roles that kept me connected to student perspectives, sustainability conversations, and campus collaboration beyond coursework.",
      image: "",
      side: "right",
      offset: "-100px",
    },
    {
      year: "Sept 2024",
      title: "Municipal Solar Energy Development",
      text:
        "Working with Philadelphia’s Office of Sustainability, I used ArcGIS Pro to identify 30 high-potential solar-development sites across more than 1,000 city-owned parcels and supported planning discussions tied to Philly’s 2030 renewable energy goals.",
      image: "",
      side: "left",
      offset: "18px",
    },
    {
      year: "May 2025",
      title: "Sustainability Transportation Intern",
      subtitle: "Penn Sustainability Office",
      text:
        "At Penn, I coordinated fleet data across 20+ departments, improved the quality of 400+ vehicle records, completed a Fleet Inventory Analysis Report, and supported EV charging siting recommendations in partnership with Blink Charging Co.",
      image: "/timeline-sustainability.jpg",
      side: "right",
      offset: "-120px",
    },
    {
      year: "Sept 2025",
      title: "BASF Syngas Case Analysis",
      text:
        "My BASF work brought together techno-economic assessment, life-cycle thinking, and FOAK de-risking. It deepened my understanding of how decarbonization projects are evaluated not only through technical promise, but also through cost, policy, implementation conditions, and scale-up readiness.",
      side: "left",
      offset: "-150px",
    },
    {
      year: "June 2026",
      title: "Looking Ahead",
      subtitle: "Graduating in June 2026",
      text:
        "As I approach graduation, I’m looking for opportunities where I can combine sustainability, research, mapping, and data-driven analysis to support better long-term sustaiability decisions in practice.",
      image: "",
      side: "right",
      offset: "10px",
    },
  ];

  return (
    <Layout>
            <section
        style={{
          ...aboutStyles.pageWrap,
          ...(isMobile ? aboutStyles.pageWrapMobile : {}),
        }}
      >
        <div
          style={{
            ...aboutStyles.topMeta,
            ...(isMobile ? aboutStyles.topMetaMobile : {}),
          }}
        >
          SUSTAINABILITY · RESEARCH · DECISION-SUPPORT · DATA
        </div>

        <div style={aboutStyles.editorialHero}>
          <h1
            style={{
              ...aboutStyles.editorialTitle,
              ...(isMobile ? aboutStyles.editorialTitleMobile : {}),
            }}
          >
            <span>ABOUT</span>{" "}
            <span
              style={{
                ...aboutStyles.editorialTitleShift,
                ...(isMobile ? aboutStyles.editorialTitleShiftMobile : {}),
              }}
            >
              ME
            </span>
          </h1>

          <div
            style={{
              ...aboutStyles.editorialContentRow,
              ...(isMobile ? aboutStyles.editorialContentRowMobile : {}),
            }}
          >
            <div
              style={{
                ...aboutStyles.editorialImageWrap,
                ...(isMobile ? aboutStyles.editorialImageWrapMobile : {}),
              }}
            >
              <img
                src="/about-life.jpg"
                alt="Yimi Shao"
                style={aboutStyles.editorialImage}
              />
            </div>

            <div
              style={{
                ...aboutStyles.editorialTextWrap,
                ...(isMobile ? aboutStyles.editorialTextWrapMobile : {}),
              }}
            >
              <p style={aboutStyles.introLead}>
                I became interested in this field because I kept asking the same question: how can we make better sustainable
                decisions, not just more ambitious ones?
              </p>

              <p style={aboutStyles.bodyText}>
                That question gradually led me toward sustainability, GIS, and
                data-driven research. In graduate school, I found that I’m most
                interested in work that sits between analysis and real-world
                application.
              </p>

              <p style={aboutStyles.bodyText}>
                I like taking a broad problem and making it clearer, more
                structured, and more useful for decision-making. That mix of
                research, technical analysis, and practical impact is what keeps
                me passionate about this work.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section style={styles.section}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Timeline</h2>
        </div>
        <p style={styles.body}>
          A few academic, professional, and personal experiences that shaped how
          I think about sustainability, research, and the kind of work I want to
          do.
        </p>

        <div
          style={{
            ...aboutStyles.timelineWrap,
            ...(isMobile ? aboutStyles.timelineWrapMobile : {}),
          }}
        >
          <div
            style={{
              ...aboutStyles.timelineLine,
              ...(isMobile ? aboutStyles.timelineLineMobile : {}),
            }}
          />
          {timeline.map((item) => {
            const isLeft = item.side === "left";
            return (
              <div
                key={`${item.year}-${item.title}`}
                style={{
                  ...aboutStyles.timelineItem,
                  ...(isMobile ? aboutStyles.timelineItemMobile : {}),
                  justifyContent: isMobile
                    ? "flex-start"
                    : isLeft
                    ? "flex-start"
                    : "flex-end",
                  marginTop: isMobile ? "0px" : item.offset,
                }}
              >
                <div
                  style={{
                    ...aboutStyles.timelineNodeWrap,
                    ...(isMobile ? aboutStyles.timelineNodeWrapMobile : {}),
                  }}
                >
                  <div style={aboutStyles.timelineNode} />
                </div>

                <div
                  style={{
                    ...aboutStyles.timelineCard,
                    ...(isMobile ? aboutStyles.timelineCardMobile : {}),
                    width: isMobile
                      ? "calc(100% - 58px)"
                      : item.image
                      ? "calc(46% - 26px)"
                      : "calc(38% - 26px)",
                    marginLeft: isMobile ? "58px" : isLeft ? 0 : "auto",
                    marginRight: isMobile ? 0 : isLeft ? "auto" : 0,
                    zIndex: item.link ? 5 : 1,
                  }}
                >
                  <div style={aboutStyles.timelineYear}>{item.year}</div>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      style={aboutStyles.timelineTitleLink}
                    >
                      <div style={aboutStyles.timelineTitle}>{item.title}</div>
                    </a>
                  ) : (
                    <div style={aboutStyles.timelineTitle}>{item.title}</div>
                  )}
                  <div style={aboutStyles.timelineSubtitle}>{item.subtitle}</div>
                  {item.image ? (
                    <div style={aboutStyles.timelineMediaWrap}>
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          style={aboutStyles.timelineImageLink}
                          title="Open article"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            style={aboutStyles.timelineImage}
                          />
                        </a>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.title}
                          style={aboutStyles.timelineImage}
                        />
                      )}
                    </div>
                  ) : null}
                  <p style={aboutStyles.timelineText}>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>


  <section style={styles.section}>
    <div style={styles.sectionHead}>
      <h2 style={styles.sectionTitle}>Skills</h2>
    </div>
        <p style={styles.body}>
          On the technical side, I work with <strong>R</strong>, <strong>Python</strong>, and <strong>ArcGIS Pro</strong> for data analysis, modeling, spatial analysis, mapping, and research. I use these tools to turn complex environmental questions into more structured, decision-relevant insights.
        </p>
        <p style={styles.body}>
          Beyond technical work, I care a lot about how results are communicated. I’m comfortable organizing information, presenting ideas clearly, and presenting findings for different audiences and stakeholders.
          I also use <strong>Photoshop</strong>, <strong>Framer</strong>, <strong>Canva</strong>, and other design tools to create clearer visuals and more accessible and engaging deliverables.
        </p>

        <div style={aboutStyles.tagBlock}>
          <div style={aboutStyles.tagHeading}>Core Skills & Tools</div>
          <div style={aboutStyles.tagsWrap}>
            {tools.map((item) => (
              <span key={item} style={aboutStyles.softTag}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Beyond Work</h2>
        </div>
        <p style={styles.body}>
          Outside of academics and project work, I enjoy working out, playing
          tennis, and photography. Tennis has shaped how I think about
          resilience, rhythm, and timing. Photography has made me more
          observant and more attentive to nature and detail, and working out
          helps me maintain a healthier balance between work and life. These
          interests keep me grounded and feel like an important part of how I
          think and move through life.
        </p>

        <div style={aboutStyles.lowerImageWrap}>
          <img
            src="/about-life-2.jpg"
            alt="Yimi Shao outdoors"
            style={aboutStyles.lowerImage}
          />
        </div>

      </section>

    </Layout>
  );
}

const aboutStyles = {
  lowerImageWrap: {
    margin: "26px auto 0",
    width: "100%",
    maxWidth: "350px",
    fontFamily: trebuchet,
  },
  lowerImage: {
    width: "100%",
    display: "block",
    objectFit: "cover",
    borderRadius: "4px",
    background: "#ddd",
  },

  pageWrap: {
    paddingTop: "20px",
    maxWidth: "980px",
    fontFamily: trebuchet,
    width: "100%",
    boxSizing: "border-box",
  },
  pageWrapMobile: {
    paddingTop: "8px",
  },
  
  topMeta: {
    fontSize: "12px",
    color: "#8a8077",
    marginBottom: "12px",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    fontFamily: trebuchet,
  },
  topMetaMobile: {
    fontSize: "11px",
    lineHeight: 1.55,
    letterSpacing: "0.12em",
    marginBottom: "10px",
  },

  editorialTitle: {
    margin: 0,
    fontSize: "132px",
    lineHeight: 0.88,
    fontWeight: 700,
    letterSpacing: "-0.08em",
    color: "#111",
    fontFamily: trebuchet,
    position: "relative",
    zIndex: 2,
    pointerEvents: "none",
  },
  editorialTitleMobile: {
    fontSize: "clamp(64px, 20vw, 112px)",
    lineHeight: 0.92,
    letterSpacing: "-0.06em",
    textAlign: "left",
  },

  editorialTitleShift: {
    display: "inline-block",
    transform: "translateY(30px)",
  },
  editorialTitleShiftMobile: {
    transform: "translateY(10px)",
  },

  editorialHero: {
    position: "relative",
    marginTop: "4px",
    fontFamily: trebuchet,
  },
  editorialContentRow: {
    display: "grid",
    gridTemplateColumns: "320px 340px",
    gap: "40px",
    alignItems: "start",
    marginTop: "-58px",
    paddingLeft: "46px",
    fontFamily: trebuchet,
  },
  editorialContentRowMobile: {
    gridTemplateColumns: "1fr",
    gap: "18px",
    marginTop: "10px",
    paddingLeft: "0px",
  },

    editorialImageWrap: {
    width: "100%",
    position: "relative",
    zIndex: 1,
    overflow: "hidden",
    fontFamily: trebuchet,
  },
  editorialImageWrapMobile: {
    maxWidth: "480px",
    margin: "0 auto",
  },

  editorialImage: {
    width: "100%",
    display: "block",
    objectFit: "cover",
    borderRadius: "4px",
    background: "#ddd",
    marginTop: "8px",
  },
 
  editorialTextWrap: {
    minWidth: 0,
    maxWidth: "340px",
    paddingTop: "82px",
    fontFamily: trebuchet,
    position: "relative",
    zIndex: 1,
  },
  editorialTextWrapMobile: {
    maxWidth: "100%",
    paddingTop: "0px",
  },
 
  introLead: {
    margin: "0 0 16px 0",
    fontSize: "14px",
    lineHeight: 1.75,
    color: "#444",
    fontFamily: trebuchet,
  },
  bodyText: {
    margin: "0 0 16px 0",
    fontSize: "14px",
    lineHeight: 1.75,
    color: "#444",
    fontFamily: trebuchet,
  },
  timelineWrap: {
    position: "relative",
    marginTop: "22px",
    padding: "8px 0 8px",
    maxWidth: "920px",
    fontFamily: trebuchet,
  },
  timelineWrapMobile: {
    marginTop: "18px",
    padding: "4px 0 4px",
  },
  timelineLine: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "50%",
    width: "1px",
    background: "#d8d1c7",
    transform: "translateX(-50%)",
  },
  timelineLineMobile: {
    left: "22px",
    transform: "none",
  },
  timelineItem: {
    position: "relative",
    display: "flex",
    width: "100%",
    minHeight: "88px",
    fontFamily: trebuchet,
  },
  timelineItemMobile: {
    minHeight: "0",
    marginBottom: "18px",
  },
  timelineNodeWrap: {
    position: "absolute",
    left: "50%",
    top: "18px",
    transform: "translateX(-50%)",
    width: "18px",
    height: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  timelineNodeWrapMobile: {
    left: "22px",
    transform: "translateX(-50%)",
    top: "14px",
  },
  timelineNode: {
    width: "9px",
    height: "9px",
    borderRadius: "999px",
    background: "#b09b87",
    boxShadow: "0 0 0 4px #f5f5f3",
  },
  timelineCard: {
    background: "transparent",
    border: "none",
    borderRadius: 0,
    padding: "6px 14px 10px",
    minWidth: 0,
    position: "relative",
    fontFamily: trebuchet,
  },
  timelineCardMobile: {
    padding: "2px 0 8px 10px",
  },
  timelineYear: {
    fontSize: "26px",
    lineHeight: 1,
    fontWeight: 700,
    color: "#b09b87",
    marginBottom: "8px",
    fontFamily: trebuchet,
  },
  timelineTitle: {
    fontSize: "16px",
    lineHeight: 1.35,
    fontWeight: 700,
    color: "#222",
    marginBottom: "4px",
    fontFamily: trebuchet,
  },
  timelineSubtitle: {
    fontSize: "13px",
    lineHeight: 1.5,
    color: "#7a726b",
    marginBottom: "12px",
    fontFamily: trebuchet,
  },

  timelineImage: {
    width: "82%",
    aspectRatio: "16 / 9",
    borderRadius: "2px",
    background: "#ddd",
    objectFit: "cover",
    display: "block",
    marginBottom: "12px",
    maxWidth: "100%",
  },

  timelineMediaWrap: {
    position: "relative",
    marginBottom: "4px",
    fontFamily: trebuchet,
  },
  timelineImageLink: {
    display: "inline-block",
    textDecoration: "none",
    cursor: "pointer",
    position: "relative",
    zIndex: 6,
  },
  timelineTitleLink: {
    display: "inline-block",
    textDecoration: "none",
    color: "inherit",
    cursor: "pointer",
    position: "relative",
    zIndex: 6,
  },
  timelineText: {
    margin: 0,
    fontSize: "13px",
    lineHeight: 1.8,
    color: "#444",
    fontFamily: trebuchet,
  },
  tagBlock: {
    marginTop: "18px",
    background: "#f8f7f4",
    border: "1px solid #e5ddd4",
    borderRadius: "6px",
    padding: "16px",
    fontFamily: trebuchet,
  },
  tagHeading: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#333",
    marginBottom: "12px",
    fontFamily: trebuchet,
  },
  tagsWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    fontFamily: trebuchet,
  },
  softTag: {
    fontSize: "12px",
    lineHeight: 1,
    padding: "8px 10px",
    borderRadius: "999px",
    background: "#ece8e1",
    color: "#555",
    border: "1px solid #dfd7cc",
    fontFamily: trebuchet,
  },
};