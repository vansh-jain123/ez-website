import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Main Homepage Sections
import Navbar from "./components/Navbar";


import Hero from "./components/Hero";
import AboutTeam from "./components/AboutTeam";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

// Individual Service Pages
import FilmProduction from "./components/FilmProduction";
import Branding from "./components/Branding";
import ArtCuration from "./components/ArtCuration";  

export default function App() {
  return (
    <Router>
      <div className="bg-[#f9f5f1] text-gray-900 font-sans scroll-smooth min-h-screen">
        <Navbar />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <section id="hero"><Hero /></section>
                <section id="about-team"><AboutTeam /></section>
                <section id="about-us"><AboutUs /></section>
                <section id="services"><Services /></section>
                <section id="portfolio"><Portfolio /></section>
                <section id="contact"><Contact /></section>
              </>
            }
          />

          {/* Service Detail Pages */}
          <Route path="/film-production" element={<FilmProduction />} />
          <Route path="/branding" element={<Branding />} />
          <Route path="/art-curation" element={<ArtCuration />} />
        </Routes>
      </div>
    </Router>
  );
}

