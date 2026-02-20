"use client";

export default function Hero() {
    return (
      <section id ="home"
        className="relative h-screen flex flex-col justify-center px-6"
        style={{ background: "linear-gradient(180deg, #060d18 0%, #0a1628 100%)" }}
      >
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
  
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(52,211,153,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.03) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
  
        {/* Corner accent — top left */}
        <div className="absolute top-10 left-10 opacity-20">
          <div className="w-6 h-6 border-t border-l" style={{ borderColor: "#34d399" }} />
        </div>
        {/* Corner accent — bottom right */}
        <div className="absolute bottom-10 right-10 opacity-20">
          <div className="w-6 h-6 border-b border-r" style={{ borderColor: "#34d399" }} />
        </div>
  
        {/* Content — left aligned */}
        <div className="max-w-3xl mx-auto w-full">
  
          {/* Eyebrow */}
          <p
            className="text-xs tracking-[0.25em] uppercase mb-6"
            style={{ color: "rgba(52,211,153,0.55)", fontFamily: "'JetBrains Mono', monospace" }}
          >
            ── MERN Stack Developer
          </p>
  
          {/* Name */}
          <h1
            className="text-5xl md:text-7xl font-bold leading-none mb-2"
            style={{
              color: "#e2f4ee",
              fontFamily: "'DM Serif Display', Georgia, serif",
              letterSpacing: "-0.03em",
            }}
          >
            Hi, I'm
          </h1>
          <h1
            className="text-5xl md:text-7xl font-bold leading-none mb-8"
            style={{
              color: "#34d399",
              fontFamily: "'DM Serif Display', Georgia, serif",
              letterSpacing: "-0.03em",
              fontStyle: "italic",
            }}
          >
            Athira.
          </h1>
  
          {/* Subtext */}
          <p
            className="text-sm leading-relaxed mb-12 max-w-md"
            style={{
              color: "rgba(180,210,200,0.55)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            I build modern, scalable web applications with clean UI and real-world functionality.
          </p>
  
          {/* Buttons */}
          <div className="flex gap-5 items-center">
            <a
              href="#projects"
              className="text-sm font-medium px-6 py-3 rounded-lg transition-all duration-200"
              style={{
                background: "#34d399",
                color: "#060d18",
                fontFamily: "'JetBrains Mono', monospace",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              View Projects
            </a>
  
            <a
              href="#contact"
              className="text-sm font-medium px-6 py-3 rounded-lg transition-all duration-200"
              style={{
                background: "transparent",
                color: "rgba(180,210,200,0.7)",
                border: "1px solid rgba(52,211,153,0.2)",
                fontFamily: "'JetBrains Mono', monospace",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(52,211,153,0.5)";
                e.currentTarget.style.color = "#e2f4ee";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(52,211,153,0.2)";
                e.currentTarget.style.color = "rgba(180,210,200,0.7)";
              }}
            >
              Let's Talk
            </a>
          </div>
  
        </div>
  
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "rgba(52,211,153,0.3)", fontFamily: "'JetBrains Mono', monospace" }}
          >
            Scroll
          </span>
          <div
            className="w-px h-8"
            style={{ background: "linear-gradient(to bottom, rgba(52,211,153,0.3), transparent)" }}
          />
        </div>
  
      </section>
    );
  }