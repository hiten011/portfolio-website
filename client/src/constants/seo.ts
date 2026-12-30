import { personalInfo, socialLinks } from "./data";

export const siteUrl = "https://hitengupta.com";

// One entry per route in App.tsx. The build writes a static HTML file and a sitemap entry for each.
export const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Hiten Gupta | Software Engineer in Adelaide",
    description:
      "Hiten Gupta is a Junior Software Engineer at Ortomi in Adelaide, building ESP32 firmware for robot companions, full-stack web apps and AI projects.",
  },
  "/projects": {
    title: "Projects | Hiten Gupta",
    description:
      "Projects by Hiten Gupta: the Mr Nuts & Bolts inventory app, SketchVR 3D building models, STM32 robot firmware and the CatWiz AI prompt injection game.",
  },
  "/experience": {
    title: "Experience | Hiten Gupta",
    description:
      "Hiten Gupta's work experience: ESP32 firmware and AWS backend work at Ortomi, and React and Express.js web development at James Anthony Consulting.",
  },
  "/about": {
    title: "About | Hiten Gupta",
    description:
      "About Hiten Gupta: Computer Science (Advanced) graduate of the University of Adelaide, with skills in C/C++, TypeScript, Python, React and ESP32.",
  },
  "/contact": {
    title: "Contact | Hiten Gupta",
    description:
      "Get in touch with Hiten Gupta, a software engineer in Adelaide, South Australia, about full-stack web, embedded or AI work.",
  },
};

export const notFoundTitle = "Page not found | Hiten Gupta";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  url: `${siteUrl}/`,
  jobTitle: "Junior Software Engineer",
  worksFor: { "@type": "Organization", name: "Ortomi" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Adelaide" },
  address: { "@type": "PostalAddress", addressLocality: "Adelaide", addressRegion: "SA", addressCountry: "AU" },
  sameAs: socialLinks.map((link) => link.url),
};
