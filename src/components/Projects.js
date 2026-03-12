"use client";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Neighborly",
    description: "A location-based service marketplace that connects users with local helpers for everyday tasks. It features booking workflows, provider-controlled availability and pricing, secure deposit payments, and an admin-driven dispute resolution system.",
    tech: ["React", "Node.js", "MongoDB","Redux","React Query","Stripe","Socket.io"],
    github: "https://github.com/athiravjacob/neighborly_backend",
    images:[
      "/images/neighborly1.png",
      "/images/neighborly2.png",
      "/images/neighborly3.png",
      "/images/neighborly4.png",
      "/images/neighborly5.png",
      "/images/neighborly6.png",
      "/images/neighborly7.png",
      "/images/neighborly8.png",
      "/images/neighborly9.png",
      "/images/neighborly10.png",
      "/images/neighborly11.png",
      "/images/neighborly12.png",
      "/images/neighborly13.png",
      "/images/neighborly14.png",
      "/images/neighborly15.png",
      "/images/neighborly16.png",
    ]
  },
  {
    title: "Muse",
    description: "An e-commerce platform for handcrafted ceramic products, featuring product browsing, cart management, and order processing. Built with a structured MVC architecture for maintainability and scalability.",
    tech: ["Ejs", "Express", "MongoDB","MVC"],
    github: "https://github.com/athiravjacob/MuseStudio",
    live:"https://muse.athira-projects.in/",
    images:[
      "/images/muse1.png",
      "/images/muse2.png",
      "/images/muse3.png",
      "/images/muse4.png",
      "/images/muse5.png",

    ]
  },
  
  {
    title: "Solar System",
    description: "An interactive 3D visualization of the solar system , allowing users to explore planetary motion, orbital paths, and spatial relationships in a dynamic, real-time environment",
       tech: ["React", "React Three Fiber","three.js","Drei"],
    github: "https://github.com/athiravjacob/solar-system-3d",
    live:"https://solar-system-3d-rho.vercel.app/",
    images:[
      "/images/solarsystem1.png",
      "/images/solarsystem2.png",
      "/images/solarsystem3.png",
      
    ]
  },
  {
    title: "Netflix Clone",
    description:"A movie streaming web application inspired by Netflix, built using React and Firebase. It integrates the TMDB API to fetch dynamic movie data and features user authentication.",
    tech: ["React", "tailwind","firebase authentication","TMBD API","axios"],
    github: "https://github.com/athiravjacob/netflix",
    images:[
      "/images/netflix1.png",
      "/images/netflix2.png",
      "/images/netflix3.png",
      
    ]
  },
];

export default function Projects() {
  return (
    <section id="projects"
      className="py-24 px-6"
      style={{
        background: "linear-gradient(180deg, #060d18 0%, #0a1628 100%)",
        minHeight: "100vh",
      }}
    >
      {/* Link DM Serif Display from Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500;700&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p
            className="text-xs font-mono tracking-[0.25em] uppercase mb-3"
            style={{ color: "#34d399", opacity: 0.7 }}
          >
            ── Selected work
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{
              color: "#e2f4ee",
              fontFamily: "'DM Serif Display', Georgia, serif",
              letterSpacing: "-0.02em",
            }}
          >
            Projects
          </h2>
          <p
            className="mt-3 text-sm max-w-md"
            style={{ color: "rgba(180,210,200,0.45)", fontFamily: "'JetBrains Mono', monospace" }}
          >
            Things I've built — from side projects to production apps.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        {/* Footer CTA */}
        {/* <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase transition-colors duration-200"
            style={{ color: "rgba(52,211,153,0.5)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#34d399")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(52,211,153,0.5)")}
          >
            View all projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div> */}
      </div>
    </section>
  );
}