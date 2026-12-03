import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { education, experience, profile } from "@/content/profile";

// Render on the server for every request (full SSR) instead of prerendering at build time.
export const dynamic = "force-dynamic";

// Structured data so search engines can show a profile card.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  image: `${profile.siteUrl}/JAG.jpeg`,
  email: `mailto:${profile.email}`,
  jobTitle: [`Founder, ${profile.company.name}`, `${profile.employer.role}, ${profile.employer.name}`],
  worksFor: [
    { "@type": "Organization", name: profile.company.name, url: profile.company.url },
    { "@type": "Organization", name: profile.employer.name },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school.split(",")[0] },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["Software Engineering", "Machine Learning", "PyTorch", "CUDA", "React Native", "ERP integration"],
  hasOccupation: experience.slice(0, 2).map((r) => ({ "@type": "Occupation", name: r.role })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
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
