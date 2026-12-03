// Schema.org data (JSON-LD) describing the page, its owner and their work, for search
// engines and AI answer engines. Built from profile.ts so it always matches the page.

import { about, education, experience, profile, projectGroups, skills } from "./profile";

const site = profile.siteUrl;
const ids = {
  website: `${site}/#website`,
  page: `${site}/#profilepage`,
  person: `${site}/#person`,
  company: `${site}/#innvosols`,
  employer: `${site}/#itcatalyst`,
  school: `${site}/#school`,
  projects: `${site}/#projects`,
};

const person = { "@id": ids.person };

const knowsAbout = [
  ...new Set([...about.competencies.map((c) => c.title), ...skills.flatMap((s) => s.items)]),
];

const [itCatalystGroup, ownGroup] = projectGroups;

const projectItems = [
  // Products built at IT Catalyst: John contributed; IT Catalyst publishes them.
  ...itCatalystGroup.projects.map((p) => ({
    "@type": "CreativeWork",
    additionalType: "https://schema.org/SoftwareApplication",
    name: p.title,
    description: `${p.kind}. ${p.points.join(" ")}`,
    url: p.links?.[0]?.href,
    keywords: p.tags.join(", "),
    contributor: person,
    publisher: { "@id": ids.employer },
  })),
  // Own open-source libraries and ML projects.
  ...ownGroup.projects.map((p) => {
    const repo = p.links?.find((l) => l.label === "GitHub")?.href;
    const home = p.links?.[0]?.href;
    return {
      "@type": p.install ? "SoftwareSourceCode" : "CreativeWork",
      name: p.title,
      description: `${p.kind}. ${p.points.join(" ")}`,
      ...(home ? { url: home } : {}),
      ...(repo ? { codeRepository: repo } : {}),
      ...(p.install ? { programmingLanguage: p.tags[0] } : {}),
      keywords: p.tags.join(", "),
      author: person,
    };
  }),
];

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: site,
      name: profile.name,
      inLanguage: "en",
      publisher: person,
    },
    {
      "@type": "ProfilePage",
      "@id": ids.page,
      url: site,
      name: `${profile.name} — portfolio`,
      description: profile.description,
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      mainEntity: person,
      about: person,
      hasPart: { "@id": ids.projects },
    },
    {
      "@type": "Person",
      "@id": ids.person,
      name: profile.name,
      givenName: profile.firstName,
      url: site,
      image: { "@type": "ImageObject", url: `${site}/JAG.jpeg`, width: 653, height: 1063 },
      email: `mailto:${profile.email}`,
      description: profile.description,
      jobTitle: [`Founder, ${profile.company.name}`, `${profile.employer.role}, ${profile.employer.name}`],
      worksFor: [{ "@id": ids.company }, { "@id": ids.employer }],
      hasOccupation: experience.slice(0, 2).map((r) => ({
        "@type": "Occupation",
        name: r.role,
        description: `${r.role} at ${r.org}`,
      })),
      homeLocation: {
        "@type": "Place",
        address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
      },
      alumniOf: { "@id": ids.school },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: education.degree,
        recognizedBy: { "@id": ids.school },
      },
      knowsAbout,
      sameAs: [profile.github, profile.linkedin],
    },
    {
      "@type": "Organization",
      "@id": ids.company,
      name: profile.company.name,
      url: profile.company.url,
      founder: person,
    },
    {
      "@type": "Organization",
      "@id": ids.employer,
      name: profile.employer.name,
      url: profile.employer.url,
    },
    {
      "@type": "CollegeOrUniversity",
      "@id": ids.school,
      name: education.school.split(",")[0],
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    },
    {
      "@type": "ItemList",
      "@id": ids.projects,
      name: `Projects by ${profile.name}`,
      numberOfItems: projectItems.length,
      itemListElement: projectItems.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
  ],
};
