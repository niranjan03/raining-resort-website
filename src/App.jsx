import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import InquiryModal from "./components/InquiryModal";
import ConceptSwitcher from "./components/ConceptSwitcher";
import Home from "./pages/Home";
import HomeAlt from "./pages/HomeAlt";
import HomeEditorial from "./pages/HomeEditorial";
import HomeObsidian from "./pages/HomeObsidian";
import Banquet from "./pages/Banquet";
import Room from "./pages/Room";
import Experience from "./pages/Experience";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Canopy Glass Suite");

  const openInquiry = (topic) => {
    setModalTopic(topic || "Luxury Stay Inquiry");
    setModalOpen(true);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* 4 Distinct Home Page Concepts (each with bespoke Header, Hero, Palette, Layout & Footer) */}
        <Route path="/" element={<Home onOpenInquiry={openInquiry} />} />
        <Route path="/home-2" element={<HomeAlt onOpenInquiry={openInquiry} />} />
        <Route path="/home-3" element={<HomeEditorial onOpenInquiry={openInquiry} />} />
        <Route path="/home-4" element={<HomeObsidian onOpenInquiry={openInquiry} />} />

        {/* Dedicated Secondary Routes using the Brand Green & Gold Layout */}
        <Route
          path="/room"
          element={
            <Layout onOpenInquiry={openInquiry}>
              <Room onOpenInquiry={openInquiry} />
            </Layout>
          }
        />
        <Route
          path="/banquet"
          element={
            <Layout onOpenInquiry={openInquiry}>
              <Banquet onOpenInquiry={openInquiry} />
            </Layout>
          }
        />
        <Route
          path="/experience"
          element={
            <Layout onOpenInquiry={openInquiry}>
              <Experience onOpenInquiry={openInquiry} />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout onOpenInquiry={openInquiry}>
              <About />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout onOpenInquiry={openInquiry}>
              <Contact />
            </Layout>
          }
        />
      </Routes>

      <ConceptSwitcher />

      <InquiryModal
        open={modalOpen}
        defaultTopic={modalTopic}
        onClose={() => setModalOpen(false)}
      />
    </BrowserRouter>
  );
}
