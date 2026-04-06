import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Basf from "./pages/projects/Basf";
import Flood from "./pages/projects/Flood";
import SolarEv from "./pages/projects/SolarEv";
import EJ from "./pages/projects/EJ";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/projects/basf" element={<Basf />} />
      <Route path="/projects/flood-modeling" element={<Flood />} />
      <Route path="/projects/solar-ev" element={<SolarEv />} />
      <Route path="/projects/environmental-justice-gis" element={<EJ />} />
    </Routes>
  );
}