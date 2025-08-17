import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";

import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Projects from "./components/Projects";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Experience />
      <Projects></Projects>
      <Contact />
      <Footer />
    </>
  );
}
