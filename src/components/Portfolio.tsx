import { structuredData } from "@/content/structuredData";
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Footer from "./Footer";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Nav from "./Nav";
import Projects from "./Projects";
import Skills from "./Skills";

// The whole one-page site. Served at "/" and at each section's address (/about, /experience …).
export default function Portfolio() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
