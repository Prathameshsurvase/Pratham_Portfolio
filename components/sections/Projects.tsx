"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { getProjectMoveRange } from "@/lib/cube/journey";
import { SOCIAL_LINKS } from "@/lib/content";
import type { FaceKey } from "@/lib/cube/geometry";

interface Metric {
  label: string;
  value: string;
}

interface CaseStudy {
  num: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  slug: string;
  badge: string;
  stack: string[];
  image: string;
  imageCaption: string;
  metrics: Metric[];
  problem: string;
  approach: string;
  outcome: string;
  links: { label: string; href: string }[];
  faceColor: FaceKey;
}

const PROJECTS: CaseStudy[] = [
  {
    num: "Case 01",
    title: "Logistics Inventory Management System",
    summary: "End-to-end multi-warehouse inventory & dispatch platform featuring real-time stock telemetry, automated SKU reorder triggers, and barcode scanning workflows.",
    role: "Lead UI/UX Designer & Systems Architect",
    year: "2024 — 2025",
    slug: "logistics.suite/inventory-telemetry",
    badge: "Enterprise Logistics · Telemetry",
    stack: ["Figma", "Design Systems", "Real-time Telemetry", "Barcode Tracking", "Data Tables", "Antigravity"],
    image: "/images/projects/logistics-inventory.jpg",
    imageCaption: "Multi-warehouse inventory grid: dynamic pallet status, SKU tracking matrix, and fleet dispatch allocation drawer.",
    metrics: [
      { label: "Dispatch Velocity", value: "+38%" },
      { label: "Stock Discrepancy", value: "-45%" },
      { label: "Active Warehouses", value: "14 Hubs" },
    ],
    problem:
      "Enterprise warehouse managers and dispatch teams struggled with fragmented spreadsheets, manual paper auditing, and costly blind spots during inventory handoffs.",
    approach:
      "Architected a high-density data management console in Figma with color-coded pallet statuses, automated low-stock threshold triggers, and streamlined barcode scan workflows for floor operators.",
    outcome:
      "Reduced inventory audit discrepancies by 45%, accelerated outbound fleet dispatch turnaround by 38%, and successfully scaled operations across 14 regional warehouse hubs.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "px",
  },
  {
    num: "Case 02",
    title: "Tourism CRM",
    summary: "Omnichannel traveler relationship platform managing global itineraries, inbound lead pipelines, multi-currency bookings, and automated WhatsApp guest alerts.",
    role: "UI/UX Designer (Product & Growth)",
    year: "2024",
    slug: "tourism-crm.global/itinerary-pipeline",
    badge: "Travel Tech · CRM Pipeline",
    stack: ["Figma", "UX Research", "WhatsApp Cloud API", "Itinerary Builder", "Multi-Currency Checkout"],
    image: "/images/projects/tourism-crm.jpg",
    imageCaption: "Global traveler dossier: interactive itinerary builder, lead conversion kanban, and automated flight & hotel booking confirmations.",
    metrics: [
      { label: "Lead-to-Booking", value: "+32%" },
      { label: "Quote Gen Speed", value: "3x Faster" },
      { label: "Traveler CSAT", value: "98.4%" },
    ],
    problem:
      "Tour agencies struggled with disorganized customer inquiries scattered across WhatsApp, email, and web, resulting in lost bookings and hours spent manually assembling quotation PDFs.",
    approach:
      "Designed a centralized visual pipeline for traveler inquiries with interactive drag-and-drop itinerary builders, automated currency conversions, and instant WhatsApp quote delivery.",
    outcome:
      "Elevated lead-to-booking conversion by 32%, reduced custom quote turnaround from 45 minutes to 15 minutes, and achieved a 98.4% traveler satisfaction rating.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "pz",
  },
  {
    num: "Case 03",
    title: "IT Care Center",
    summary: "Centralized enterprise IT support ticketing portal featuring real-time SLA monitors, automated hardware diagnostics, technician triage, and self-service solutions.",
    role: "UI/UX Designer & Workflow Strategist",
    year: "2024",
    slug: "itcare.enterprise/service-desk",
    badge: "Enterprise IT · Service Desk",
    stack: ["Figma", "Service Design", "SLA Monitors", "Asset Management", "Incident Response"],
    image: "/images/projects/it-care-center.jpg",
    imageCaption: "Enterprise IT service console: real-time incident queue, hardware asset tracking tree, and technician resolution SLA timers.",
    metrics: [
      { label: "Ticket Resolution", value: "-42% Time" },
      { label: "First-Contact Fix", value: "+35%" },
      { label: "Self-Service Use", value: "62% Adoption" },
    ],
    problem:
      "Internal employees faced multi-day resolution delays for hardware and software tickets, while IT managers lacked clear visibility into queue bottlenecks and SLA breaches.",
    approach:
      "Constructed an intuitive 2-click issue reporting interface for employees alongside a high-efficiency triage cockpit for technicians equipped with SLA urgency badges and automated diagnostics.",
    outcome:
      "Cut mean-time-to-resolution by 42%, improved first-contact incident resolution by 35%, and diverted 62% of repetitive queries through the automated self-care knowledge hub.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "nz",
  },
  {
    num: "Case 04",
    title: "Procurement Portal",
    summary: "Strategic enterprise e-procurement suite enabling transparent vendor bidding, automated purchase order signoffs, compliance verification, and spend analytics.",
    role: "Product Designer",
    year: "2023 — 2024",
    slug: "procure.portal/vendor-bidding",
    badge: "B2B FinTech · E-Procurement",
    stack: ["Figma", "Information Architecture", "FinTech Workflows", "Vendor Management", "Audit Logging"],
    image: "/images/projects/procurement-portal.jpg",
    imageCaption: "Enterprise procurement dashboard: side-by-side vendor quotation comparison, multi-tier PO approval chain, and spend analysis charts.",
    metrics: [
      { label: "Procurement Cycle", value: "-50% Days" },
      { label: "Cost Savings", value: "18.5%" },
      { label: "Compliance Rate", value: "99.8%" },
    ],
    problem:
      "Siloed RFQ (Request for Quote) processes caused multi-week procurement delays, opaque supplier price comparisons, and frequent compliance audit oversights.",
    approach:
      "Engineered a standardized reverse-bidding interface with side-by-side vendor quote matrices, transparent multi-tier signoff workflows, and automated invoice variance detection.",
    outcome:
      "Compressed procurement approval lifecycles from 21 days down to 10 days, shaved 18.5% off vendor acquisition spend, and reached 99.8% compliance adherence.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "py",
  },
  {
    num: "Case 05",
    title: "Real estate CRM",
    summary: "High-yield broker platform featuring interactive property inventories, instant WhatsApp lead auto-responders, 3D architectural unit tour links, and pipeline tracking.",
    role: "Lead UI/UX Designer",
    year: "2025",
    slug: "realestate.crm/lead-accelerator",
    badge: "PropTech · Real Estate CRM",
    stack: ["Figma", "Design Systems", "Three.js", "WhatsApp Cloud API", "Interactive Floorplans"],
    image: "/images/projects/real-estate-crm.jpg",
    imageCaption: "Property broker cockpit: 3D floorplan explorer, stage-based buyer pipeline, and instant WhatsApp consultation triggers.",
    metrics: [
      { label: "Site Visit Bookings", value: "+44%" },
      { label: "Lead Response Time", value: "< 2 mins" },
      { label: "Agent Productivity", value: "+30%" },
    ],
    problem:
      "Real estate sales teams suffered high lead abandonment due to slow manual response times and difficulty sharing interactive unit floorplans on mobile devices.",
    approach:
      "Created an agent mobile/web cockpit linking buyer preferences to dynamic property inventories, automated 60-second WhatsApp greetings with interactive brochures, and 3D unit walkthroughs.",
    outcome:
      "Drove a 44% increase in scheduled property site visits and slashed average lead response time from 4 hours to under 2 minutes.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "nx",
  },
  {
    num: "Case 06",
    title: "Visiting Card Reader Portal",
    summary: "AI OCR business card digitization engine converting paper cards into structured CRM contacts, vCards, and targeted follow-up cadences in seconds.",
    role: "UI/UX & Interaction Designer",
    year: "2024",
    slug: "cardreader.ai/instant-scan",
    badge: "AI OCR · Contact Digitization",
    stack: ["Figma", "OCR Telemetry", "Mobile-First Design", "Micro-Interactions", "CSV & CRM Export"],
    image: "/images/projects/card-reader-portal.jpg",
    imageCaption: "AI card scanning canvas: camera live edge-detection, optical character extraction highlighting, and 1-tap phonebook sync.",
    metrics: [
      { label: "Scan Accuracy", value: "99.4%" },
      { label: "Digitization Speed", value: "1.8 sec" },
      { label: "Cards Processed", value: "50K+ / mo" },
    ],
    problem:
      "Sales executives collect hundreds of physical business cards at conferences but lose high-value prospects because manual CRM data entry is sluggish and prone to errors.",
    approach:
      "Designed a lightning-fast mobile-first scanning flow with instant edge-detection feedback, multi-language OCR field verification, and 1-tap export to Google Contacts, Salesforce, and HubSpot.",
    outcome:
      "Achieved 99.4% field extraction accuracy, cut card digitization time to under 2 seconds, and powered over 50,000 monthly contact conversions with zero data loss.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "ny",
  },
  {
    num: "Case 07",
    title: "Mobile App UI",
    summary: "Comprehensive iOS & Android mobile application design system featuring micro-gestures, adaptive dark mode, high-contrast accessibility, and fluid 120Hz flows.",
    role: "Mobile UI/UX Specialist",
    year: "2024 — 2025",
    slug: "mobile-app.craft/fluid-system",
    badge: "Mobile UI · Design System",
    stack: ["Figma", "iOS Human Interface", "Material You", "Framer Prototyping", "Design Tokens"],
    image: "/images/projects/mobile-app-ui.jpg",
    imageCaption: "Fluid mobile app design screens: interactive bottom sheets, gesture navigation, thumb-zone ergonomics, and dark mode palette.",
    metrics: [
      { label: "User Retention", value: "72% D30" },
      { label: "App Store Rating", value: "4.9 ★" },
      { label: "Handoff Efficiency", value: "+40%" },
    ],
    problem:
      "Inconsistent UI components and clunky navigation patterns across iOS and Android apps caused user fatigue and prolonged developer sprint cycles.",
    approach:
      "Built a tokenized mobile design system rooted in thumb-zone ergonomics, haptic-friendly touch targets, smooth bottom-sheet modals, and fluid micro-transitions.",
    outcome:
      "Attained a 4.9-star App Store user rating, pushed 30-day user retention to 72%, and boosted front-end engineering handoff velocity by 40%.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "px",
  },
  {
    num: "Case 08",
    title: "Website designing",
    summary: "Award-winning editorial web design portfolio and brand websites combining typographic rhythm, 60 FPS WebGL 3D immersion, and conversion-optimized architectures.",
    role: "Lead Creative Designer & Technologist",
    year: "2025 — 2026",
    slug: "studio.craft/high-conversion-web",
    badge: "Creative Tech · Web Systems",
    stack: ["Figma", "Three.js", "Modern Typography", "Vanilla CSS", "Responsive Grid", "Claude Code"],
    image: "/images/projects/website-designing.jpg",
    imageCaption: "Editorial responsive web layouts: kinetic typography, interactive 3D Rubik's engine integration, and high-conversion showcase.",
    metrics: [
      { label: "Engagement Time", value: "3.8x Higher" },
      { label: "Bounce Rate", value: "-35%" },
      { label: "Performance Score", value: "98/100" },
    ],
    problem:
      "Standard corporate websites look like generic templates, failing to captivate modern tech buyers or leave a lasting, premium brand impression.",
    approach:
      "Blended brutalist zine aesthetics with fluid WebGL 3D interactions, meticulously tuned typography hierarchies, and lightning-fast loading speeds without bloated JavaScript dependencies.",
    outcome:
      "Delivered 3.8x higher session engagement, reduced bounce rates by 35%, and earned top honors for best-in-class interactive web portfolio design.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "pz",
  },
  {
    num: "Case 09",
    title: "AI Itinerary (Mobile App)",
    summary: "Smart mobile travel companion that turns simple voice or text prompts into personalized day-by-day itineraries, interactive route maps, and real-time schedule adjustments.",
    role: "Lead Mobile UI/UX Designer",
    year: "2025",
    slug: "itinerary.ai/mobile-planner",
    badge: "Mobile App · AI Travel",
    stack: ["Figma", "iOS Human Interface", "Mapbox UI", "AI Prompts", "Design Systems", "Framer"],
    image: "/images/projects/ai-itinerary.jpg",
    imageCaption: "AI mobile itinerary interface: interactive timeline, route map, flight & hotel cards, and natural language day planner.",
    metrics: [
      { label: "Itinerary Gen", value: "< 30 sec" },
      { label: "Traveler CSAT", value: "98.2%" },
      { label: "Trip Completion", value: "+34%" },
    ],
    problem:
      "Travelers waste hours jumping between map apps, booking emails, and travel blogs, ending up with messy notes and stressful last-minute changes during their trips.",
    approach:
      "Designed a mobile-first experience centered on natural language prompts, draggable timeline cards, offline-ready route maps, and one-tap re-planning when flights or weather change.",
    outcome:
      "Reduced trip planning time from hours to under 30 seconds, boosted on-trip user engagement by 34%, and achieved a 98.2% traveler satisfaction score.",
    links: [
      { label: "View on LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "View on Behance", href: SOCIAL_LINKS.behance },
    ],
    faceColor: "nz",
  },
];

export default function Projects() {
  const [activeFace, setActiveFace] = useState<FaceKey>("px");
  const [activeTitle, setActiveTitle] = useState(PROJECTS[0].title);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll and close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCase(null);
    };
    if (selectedCase) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCase]);

  const handleFolderHover = (proj: CaseStudy) => {
    setActiveFace(proj.faceColor);
    setActiveTitle(proj.title);
  };

  return (
    <section
      className="story-section full-width tall"
      id="sec-projects"
      data-active-face={activeFace}
      data-active-title={activeTitle}
    >
      <div className="story-text" data-side="center">

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "100ms" }}>Projects</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "200ms" }}>I&apos;ve</span></span>{" "}
          <span className="word-clip text-gradient-electric"><span className="word-clip-inner" style={{ transitionDelay: "300ms" }}>worked</span></span>{" "}
          <span className="word-clip text-gradient-electric"><span className="word-clip-inner" style={{ transitionDelay: "400ms" }}>on.</span></span>
        </h2>

        <div className="projects-folder-header fade-up d2">
          <span className="zine-note">
            Production client platforms architected at INFOTEK Solutions across enterprise logistics, CRM systems, mobile apps, and web tools. Click any card to explore.
          </span>
        </div>

        {/* ============================================================
            9 TACTILE FOLDER CARDS (ORGANIZED IN RESPONSIVE GRID)
            ============================================================ */}
        <div className="projects-folder-grid fade-up d3">
          {PROJECTS.map((proj, i) => {
            const [rangeStart, rangeEnd] = getProjectMoveRange(i, PROJECTS.length);
            const isHovered = activeTitle === proj.title;
            const tabPos = "left";
            const accentMap: Record<FaceKey, string> = {
              px: "#0052ff",
              pz: "#00f59b",
              nz: "#00d2ff",
              py: "#00f59b",
              nx: "#0052ff",
              ny: "#00d2ff",
            };
            const accentColor = accentMap[proj.faceColor] || "#0052ff";

            return (
              <article
                key={proj.title}
                className={`folder-card ${isHovered ? "is-highlighted" : ""}`}
                data-tab-pos={tabPos}
                data-face-color={proj.faceColor}
                data-move-start={rangeStart}
                data-move-end={rangeEnd}
                data-title={proj.title}
                style={{ "--folder-accent": accentColor } as React.CSSProperties}
                onMouseEnter={() => handleFolderHover(proj)}
                onClick={() => setSelectedCase(proj)}
              >
                {/* 1. Clean Top Folder Tab (Left-Aligned) */}
                <div className="folder-tab-bar">
                  <div className="folder-tab">
                    <span
                      className="folder-tab-chip"
                      style={{ backgroundColor: accentColor }}
                      aria-hidden="true"
                    />
                    <span className="folder-tab-label">INFOTEK · {proj.badge.split("·")[0].trim()}</span>
                  </div>
                </div>

                {/* 2. Clean Folder Body */}
                <div className="folder-body">
                  {/* Clean Project Preview Image Frame */}
                  <div className="folder-image-frame">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      width={800}
                      height={500}
                      className="folder-project-img"
                      priority={i === 0}
                    />
                  </div>

                  {/* Clean Folder Info: Project Title & Minimal Action */}
                  <div className="folder-info">
                    <div className="folder-company-tag">
                      <span className="folder-company-dot" />
                      INFOTEK Solutions · Client Platform
                    </div>
                    <h3 className="folder-title">{proj.title}</h3>

                    <div className="folder-action-bar">
                      <span className="folder-clean-action">
                        View Case Study <span className="folder-arrow" aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Project interaction note */}
        <div className="folder-footer-hint fade-up d4">
          <span>📁 Click any project to explore full case study, workflows &amp; metrics</span>
        </div>

      </div>

      {/* ============================================================
          EXECUTIVE CASE DOSSIER MODAL (Deep-dive on folder click)
          ============================================================ */}
      {mounted && selectedCase && createPortal(
        <div
          className="dossier-modal-overlay"
          onClick={() => setSelectedCase(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCase.title} dossier`}
        >
          <div
            className="dossier-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="dossier-modal-header">
              <div className="dossier-header-badge">
                <span className="dossier-tab-pill">🏢 INFOTEK Solutions</span>
                <span className="dossier-badge-pill">{selectedCase.badge}</span>
              </div>
              <button
                type="button"
                className="dossier-close-btn"
                onClick={() => setSelectedCase(null)}
                aria-label="Close dossier"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="dossier-modal-content">
              {/* Left/Top: Browser Preview Frame */}
              <div className="dossier-visual-frame">
                <div className="dossier-browser-bar">
                  <div className="browser-dots" aria-hidden="true">
                    <span className="b-dot b-dot-red" />
                    <span className="b-dot b-dot-yellow" />
                    <span className="b-dot b-dot-green" />
                  </div>
                  <div className="browser-url-pill">
                    <span className="lock-icon" aria-hidden="true">🔒</span>
                    <span className="url-slug">{selectedCase.slug}</span>
                  </div>
                </div>
                <div className="dossier-img-wrap">
                  <Image
                    src={selectedCase.image}
                    alt={selectedCase.title}
                    width={1280}
                    height={720}
                    className="dossier-preview-img"
                  />
                </div>
                <span className="dossier-caption">{selectedCase.imageCaption}</span>
              </div>

              {/* Right/Bottom: Case Briefing */}
              <div className="dossier-briefing">
                <div className="dossier-company-lead">
                  <span className="dossier-company-badge">🏢 INFOTEK Solutions</span>
                  <span className="dossier-role-tag">✦ {selectedCase.role}</span>
                </div>
                <h2 className="dossier-title">{selectedCase.title}</h2>
                <p className="dossier-summary">{selectedCase.summary}</p>

                {/* Key Metrics Grid */}
                <div className="dossier-metrics-grid">
                  {selectedCase.metrics.map((m) => (
                    <div key={m.label} className="dossier-metric-box">
                      <span className="dossier-metric-val">{m.value}</span>
                      <span className="dossier-metric-lbl">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* 3-Point Problem-Solving Narrative */}
                <div className="dossier-narrative-block">
                  <div className="narrative-row">
                    <span className="narrative-tag tag-problem">🔴 Friction &amp; Problem</span>
                    <p className="narrative-text">{selectedCase.problem}</p>
                  </div>
                  <div className="narrative-row">
                    <span className="narrative-tag tag-approach">🟡 Systematic Prototype</span>
                    <p className="narrative-text">{selectedCase.approach}</p>
                  </div>
                  <div className="narrative-row">
                    <span className="narrative-tag tag-outcome">🟢 Measurable Outcome</span>
                    <p className="narrative-text">{selectedCase.outcome}</p>
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="dossier-stack-pills">
                  {selectedCase.stack.map((s) => (
                    <span key={s} className="stack-pill">{s}</span>
                  ))}
                </div>

                {/* Actions */}
                {selectedCase.links.length > 0 && (
                  <div className="dossier-links-row">
                    {selectedCase.links.map((link) => (
                      <a
                        key={link.label}
                        className="case-link-btn"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
