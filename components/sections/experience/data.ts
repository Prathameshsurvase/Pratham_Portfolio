export interface ClientSite {
  name: string;
  url: string;
  domain: string;
}

export interface JourneyStop {
  stop: number;
  role: string;
  company: string;
  meta: string;
  badge?: string;
  isAward?: boolean;
  awardText?: string;
  isEducation?: boolean;
  educationBanner?: string;
  bullets: string[];
  skills?: string[];
  projects?: string[];
  clientSites?: ClientSite[];
}

// Reverse-chronological: Present → Past (hiring manager standard)
export const JOURNEY: JourneyStop[] = [
  {
    stop: 1,
    role: "UI/UX Designer",
    company: "INFOTEK Solutions",
    meta: "Jun 2025 — Present · Vadodara, India (On-site)",
    clientSites: [
      { name: "Ziplogyx", url: "https://ziplogyx.in/", domain: "ziplogyx.in" },
      { name: "Ziplogyx (Mockup 1)", url: "https://ziplogyx.infotekindia.net/", domain: "infotekindia.net" },
      { name: "Ziplogyx (Mockup 2)", url: "https://ziplogyx.netlify.app/", domain: "netlify.app" },
      { name: "BRYDGY", url: "https://brydgy.com/", domain: "brydgy.com" },
      { name: "Zen Realty", url: "https://zenrealestate.in/", domain: "zenrealestate.in" },
      { name: "Helix Hitech", url: "https://helixhitech.com/", domain: "helixhitech.com" },
      { name: "HHG Industries", url: "https://www.hhgindia.com/", domain: "hhgindia.com" },
      { name: "Lyn Dryve", url: "https://lyndryve.com/", domain: "lyndryve.com" },
      { name: "Enzo Engineering", url: "https://enzoengineering.com/", domain: "enzoengineering.com" },
      { name: "Tulsi Petrochemicals", url: "https://tulsipetrochemicals.com/", domain: "tulsipetrochemicals.com" },
      { name: "Zauntrip", url: "https://zauntrip.com/", domain: "zauntrip.com" },
      { name: "Infotek Solutions", url: "https://infotekindia.in/", domain: "infotekindia.in" },
      { name: "Zventures", url: "https://posts-circle-12781155.figma.site/", domain: "figma.site" },
    ],
    projects: [
      "Logistics Inventory Suite",
      "Tourism CRM",
      "IT Care Center",
      "Real Estate CRM",
      "Procurement Portal",
      "Card Reader Portal",
      "Mobile App UI",
      "AI Itinerary (Mobile App)",
      "Corporate Web Systems",
    ],
    bullets: [
      "Architecting end-to-end UI/UX for 9+ client platforms across real estate, logistics, automotive, travel, and ed-tech verticals.",
      "Delivering live production websites with 100% responsiveness, resolving layout and animation inconsistencies.",
      "Integrating WhatsApp Cloud API, Cloudflare security, and enterprise CRM APIs into production web apps.",
      "Pioneering AI-assisted design-to-code ('vibe coding') workflows with Figma, Claude, and Antigravity.",
    ],
    skills: ["Figma", "Design Systems", "WhatsApp API", "CRM APIs", "AI Vibe Coding", "Next.js"],
  },
  {
    stop: 2,
    role: "Web & UI Designer",
    company: "IMS Group",
    meta: "Aug 2024 — Jun 2025 · Ahmedabad, India",
    projects: ["IMS Portfolio Platform", "Corporate Brand Systems", "Website Revamping", "Website Designing"],
    bullets: [
      "Designed and launched brand portals and no-code web architectures utilizing Webflow, Duda, and modern frameworks.",
      "Designed and developed IMS Group's online portfolio platform aligning with corporate identity and marketing goals.",
      "Ensured multi-device compatibility and optimized asset delivery, reducing development time and technical debt.",
    ],
    skills: ["Webflow", "Duda", "Responsive Layouts", "Brand Systems", "UI Prototyping"],
  },
  {
    stop: 3,
    role: "UI/UX Designer",
    company: "BMBC Foundation",
    meta: "Apr 2024 — Jul 2024 · Remote (US Clients)",
    projects: ["CRM", "Website Designing"],
    bullets: [
      "Collaborated directly with US-based stakeholders to design engaging dashboards and website revamps.",
      "Spearheaded user experience modernization and donation flow optimizations adhering to accessibility standards.",
    ],
    skills: ["Figma", "UX Research", "Dashboard UI", "Accessibility", "Information Architecture"],
  },
  {
    stop: 4,
    role: "UI/UX Designer",
    company: "Vtech Solutions",
    meta: "Oct 2023 — Mar 2024 · Vadodara, India",
    badge: "🏆 Best Performer Award",
    isAward: true,
    awardText: "Best Performer Award — Rapid 1-week healthcare website overhaul",
    projects: ["CRM Portal", "Website Designing", "Website Revamping", "POS Software"],
    bullets: [
      "Honored with the Best Performer Award for successfully revamping the vTech healthcare platform in 1 week.",
      "Redesigned e-commerce flows contributing to a 25% increase in conversion rates and 50% faster page loads.",
      "Designed student portals and administrative interfaces resulting in a 40% decrease in user complaints.",
      "Improved university landing page usability, leading to a 30% drop in bounce rates.",
    ],
    skills: ["Figma", "E-Commerce CRO", "Healthcare UI", "Student Portals", "Design Tokens"],
  },
  {
    stop: 5,
    role: "UI/UX Intern",
    company: "CH Developers",
    meta: "Apr 2023 — Oct 2023 · Remote",
    projects: ["Crypto App", "Calligraphy App"],
    bullets: [
      "Designed the mobile application UI for Crypsii, an intuitive crypto news and market platform.",
      "Created clean, user-friendly e-commerce web and mobile designs for plant-based platform FarmClub.",
    ],
    skills: ["Mobile UI", "Wireframing", "Figma Components", "Cross-Browser QA"],
  },
  {
    stop: 6,
    role: "Bachelor of Technology (B.Tech)",
    company: "Parul Institute of Technology",
    meta: "Apr 2019 — Apr 2023 · Vadodara, India",
    badge: "🎓 Academic Degree",
    isEducation: true,
    educationBanner: "Computer Science & Engineering · Four-Year Degree · Parul University",
    bullets: [
      "Graduated with a 4-year Bachelor of Technology degree in Computer Science Engineering, mastering software engineering principles, algorithmic problem-solving, and human-computer interaction (HCI).",
      "Combined technical engineering logic with visual interaction design — establishing the architectural and front-end foundation that powers rapid prototyping, design systems, and AI vibe-coding.",
    ],
    skills: ["Computer Science", "Software Engineering", "HCI & UI Design", "Web Architectures", "Algorithms"],
  },
];
