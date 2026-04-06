import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Basf from "./pages/projects/Basf";
import Flood from "./pages/projects/Flood";
import SolarEv from "./pages/projects/SolarEv";
import EJ from "./pages/projects/EJ";
import GrowthFreightUrbanEdge from "./pages/posts/GrowthFreightUrbanEdge";
import GISDecisionMaking from "./pages/posts/GISDecisionMaking";
import PennClimateWeekReflection from "./pages/posts/PennClimateWeekReflection";
import WMPhiladelphiaSiteVisit from "./pages/posts/WMPhiladelphiaSiteVisit";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/projects/basf" element={<Basf />} />
        <Route path="/projects/flood-modeling" element={<Flood />} />
        <Route path="/projects/solar-ev" element={<SolarEv />} />
        <Route path="/projects/environmental-justice-gis" element={<EJ />} />
        <Route
          path="/blog/growth-freight-urban-edge"
          element={<GrowthFreightUrbanEdge />}
        />
        <Route
          path="/blog/gis-decision-making"
          element={<GISDecisionMaking />}
        />
        <Route
          path="/blog/penn-climate-week-reflection"
          element={<PennClimateWeekReflection />}
        />
        <Route
          path="/blog/wm-philadelphia-site-visit"
          element={<WMPhiladelphiaSiteVisit />}
        />
      </Routes>
    </>
  );
}