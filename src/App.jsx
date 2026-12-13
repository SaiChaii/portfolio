import React, { useEffect, useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  Navigate,
  useLocation,
} from "react-router-dom";
import About, { AboutImage } from "./About";
import Contact from "./Contact";
import Projects from "./Projects";
import Experience, { ExperienceDetail } from "./Experience";
import Snowfall from "react-snowfall";

const exp = [
  {
    id: 1,
    img: "bread_logo.png",
    company: "Bread Financial",
    title: "Software Engineer (Engineer 1)",
    timeline: "April 2026 - Present",
    location: "Bengaluru, India",
    skills: [
      "React",
      "TypeScript",
      "Go",
      "AEM",
      "YAML/JSON Configuration",
      "WooCommerce & Shopify Plugins",
      "REST APIs",
      "Redis",
      "AWS (learning)",
    ],
    contributions: [
      {
        id: 1,
        title: "Configuration Management Insourcing",
        details: [
          "Helped insource Acquisition Configuration Management from the Taivara team",
          "Closed 50+ tickets in a short span while balancing sprint-level work",
          "Absorbed the work quickly when Taivara moved off config support earlier than planned",
        ],
      },
      {
        id: 2,
        title: "Frictionless Features",
        details: [
          "Built the Sticky CTA configuration framework, adopted across multiple brands",
          "Delivered HyLoc card art enhancements within release timelines",
          "Worked on Frictionless enhancements credited by the product team with higher engagement and conversion",
        ],
      },
      {
        id: 3,
        title: "E-Commerce Plugins & Security",
        details: [
          "Resolved multiple high-priority WooCommerce plugin vulnerabilities within expected timelines",
          "Implemented secure fixes using appropriate encryption and security best practices",
          "Worked with the Penetration Testing team to reduce the severity of multiple findings",
          "Deployed and validated plugins across Dev, QA, and Production",
        ],
      },
      {
        id: 4,
        title: "Buyer & Auth Services Analysis",
        details: [
          "Investigated Update Buyer API consumers and DLQ integration within Buyer Service",
          "Ruled out an unnecessary implementation through the DLQ analysis",
          "Analyzed Auth Service dependencies and Redis Lock integration issues",
        ],
      },
      {
        id: 5,
        title: "Releases & Pipeline Support",
        details: [
          "Supported configuration, content, and feature releases across multiple brands",
          "Handled time-sensitive, last-minute changes without missing release dates",
          "Built working knowledge of deployment and production release workflows",
        ],
      },
      {
        id: 6,
        title: "Testing & Quality",
        details: [
          "Wrote positive, negative, boundary, and edge-case test scenarios",
          "Tested Sticky CTA, HyLoc card art, and Ross English-Spanish translation validation",
          "No known production incidents or hotfixes from my changes",
        ],
      },
      {
        id: 7,
        title: "Documentation & Collaboration",
        details: [
          "Wrote Alloy integration documentation used to onboard new joiners",
          "Worked with Bread Pay, Alloy, Core API, and Frictionless teams across onshore and offshore",
          "Supported incident and priority ticket investigations across teams",
        ],
      },
      {
        id: 8,
        title: "Learning & Innovation",
        details: [
          "Placed Top 8 in the FinOps Gamification AWS hackathon",
          "Participated in AWS learning cohorts",
          "Ramped up on a new domain and stack (Frictionless, AEM, Buyer, Auth, Alloy, WooCommerce) within months",
        ],
      },
    ],
  },
  {
    id: 2,
    img: "mewurk_logo.jpeg",
    company: "Mewurk Technologies",
    title: "Front-End Developer",
    timeline: "June 2024 - April 2026",
    location: "Bangalore, India",
    skills: [
      "React",
      "Redux",
      "JavaScript",
      "Axios",
      "Tailwind CSS",
      "C#/.NET (collaboration)",
    ],
    contributions: [
      {
        id: 1,
        title: "Advanced UI Components",
        details: [
          "Built off-canvas sliders, roasters, banners, and dynamic forms",
          "Implemented reusable and scalable React components",
          "Designed smooth transitions and responsive layouts",
        ],
      },
      {
        id: 2,
        title: "State Management",
        details: [
          "Used Redux for global state handling across complex modules",
          "Managed API state, loading states, and cached repeated data",
          "Improved app performance by preventing unnecessary re-renders",
        ],
      },
      {
        id: 3,
        title: "API Integrations",
        details: [
          "Integrated multiple REST APIs using Axios",
          "Configured interceptors, authentication headers, and error handling",
          "Collaborated with backend team to optimize API structures",
        ],
      },
      {
        id: 4,
        title: "UI Architecture",
        details: [
          "Built clean folder structures and reusable UI blocks",
          "Implemented custom hooks and utility functions",
          "Improved maintainability with clean naming and component patterns",
        ],
      },
      {
        id: 5,
        title: "Functional Modules",
        details: [
          "Worked on Payroll & Payrun flows",
          "Contributed to Attendance/Roster scheduling",
          "Developed components for Experience & Organization UI",
        ],
      },
      {
        id: 6,
        title: "UI/UX Enhancements",
        details: [
          "Improved spacing, alignment, and typography consistency",
          "Added micro-interactions and smooth visual transitions",
          "Fixed UX issues reported by QA and users",
        ],
      },
      {
        id: 7,
        title: "Debugging & Performance",
        details: [
          "Solved API edge cases and UI rendering bugs",
          "Optimized slow screens and minimized unnecessary API calls",
          "Improved stability across major modules",
        ],
      },
      {
        id: 8,
        title: "Team Collaboration",
        details: [
          "Followed Agile workflow with Jira",
          "Participated in daily standups and feature discussions",
          "Worked with QA and backend engineers to deliver modules",
        ],
      },
    ],
  },
];

const SECTIONS = ["about", "experience", "projects", "contact"];

function Home() {
  const { pathname } = useLocation();
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    setSelectedExperience(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const handleExperienceSelect = (experience) => {
    setSelectedExperience(experience);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExperienceBack = () => {
    setSelectedExperience(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sectionFromPath = pathname.replace("/", "") || "about";
  const currentSection = SECTIONS.includes(sectionFromPath)
    ? sectionFromPath
    : "about";

  return (
    <div className="scroll-smooth flex flex-col items-center bg-neutral-900 min-h-screen">
      <header className="sticky top-0 z-50 w-full bg-neutral-900/95 backdrop-blur-md border-b border-neutral-700">
        <div className="px-4 py-3 md:px-8">
          <div className="flex items-center justify-between md:hidden">
            <div className="text-lg font-semibold text-white">SaiChaii.dev</div>
            <button
              className="text-xl text-gray-200"
              onClick={() => setMenuOpen(true)}
            >
              ☰
            </button>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="flex w-full max-w-4xl items-center gap-4 rounded-full border border-gray-200/60 bg-neutral-900/90 px-4 py-2 shadow dark:border-neutral-700">
              <div className="whitespace-nowrap text-base font-semibold text-white">
                SaiChaii.dev
              </div>
              <nav className="flex flex-1 justify-center gap-2">
                <Pill to="/about">About</Pill>
                <Pill to="/experience">Experience</Pill>
                <Pill to="/projects">Projects</Pill>
                <Pill to="/contact">Contact</Pill>
              </nav>
            </div>
          </div>
        </div>
      </header>
      <div
        className={`fixed top-0 right-0 h-full w-64 z-[60] bg-neutral-900 text-white
        shadow-xl transform transition-transform duration-300 
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-4 flex justify-between items-center border-b border-white/10">
          <span className="font-semibold">Menu</span>
          <button className="text-xl" onClick={() => setMenuOpen(false)}>
            ✖
          </button>
        </div>

        <div className="flex flex-col gap-4 p-4">
          <Pill to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Pill>
          <Pill to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </Pill>
          <Pill to="/experience" onClick={() => setMenuOpen(false)}>
            Experience
          </Pill>
          <Pill to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Pill>
        </div>
      </div>
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 md:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
      {currentSection === "about" && (
        <Section id="about" title="About" first beforeTitle={<AboutImage />}>
          <About />
        </Section>
      )}

      {currentSection === "experience" && (
        <Section
          id="experience"
          title="Experience"
          first
          hideTitle={Boolean(selectedExperience)}
          transparent={Boolean(selectedExperience)}
        >
          {selectedExperience ? (
            <ExperienceDetail
              experience={selectedExperience}
              onBack={handleExperienceBack}
            />
          ) : (
            <div className="experience-view flex flex-col gap-3">
              {exp.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleExperienceSelect(item)}
                  aria-label={`View experience at ${item.company}`}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Experience
                    img={item.img}
                    company={item.company}
                    title={item.title}
                    timeline={item.timeline}
                  />
                </button>
              ))}
            </div>
          )}
        </Section>
      )}

      {currentSection === "projects" && (
        <Section id="projects" title="Projects" first>
          <Projects />
        </Section>
      )}

      {currentSection === "contact" && (
        <Section id="contact" title="Contact" first>
          <Contact />
        </Section>
      )}
    </div>
  );
}

function Pill({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "px-4 py-2 rounded-full font-semibold transition text-sm",
          isActive
            ? "bg-black text-white dark:bg-white dark:text-black"
            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-700",
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

function Section({
  id,
  title,
  children,
  first = false,
  beforeTitle,
  hideTitle = false,
  transparent = false,
}) {
  return (
    <section
      id={id}
      className={[
        "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-10 py-8",
        "scroll-mt-28",
        transparent ? "bg-transparent" : "bg-neutral-900",
        first ? "" : "border-t border-gray-200 dark:border-neutral-700",
      ].join(" ")}
    >
      {beforeTitle}
      {!hideTitle && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
          <h2 className="mb-2 text-2xl dark:text-gray-300 font-bold">
            {title}
          </h2>

          {title === "Experience" && (
            <div className="text-sm dark:text-gray-300 sm:mt-0 sm:mb-1">
              (Tap to view more)
            </div>
          )}
        </div>
      )}

      <div className="text-gray-700 leading-relaxed dark:text-gray-300">
        {children}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Snowfall
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 40,
        }}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/about" replace />} />
        <Route path="/about" element={<Home />} />
        <Route path="/projects" element={<Home />} />
        <Route path="/experience" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="*" element={<Navigate to="/about" replace />} />
      </Routes>
    </>
  );
}
