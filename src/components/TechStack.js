"use client";

const techStack = [
    { name: "HTML",       category: "frontend" },
    { name: "CSS",        category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "React",      category: "frontend" },
    { name: "Next.js",    category: "frontend" },
    { name: "Node.js",    category: "backend"  },
    { name: "Express",    category: "backend"  },
    { name: "MongoDB",    category: "backend"  },
    { name: "Git",        category: "tools"    },
    { name: "GitHub",     category: "tools"    },
  ];
  
  const categories = [
    { key: "frontend", label: "Frontend" },
    { key: "backend",  label: "Backend"  },
    { key: "tools",    label: "Tools"    },
  ];
  
  export default function TechStack() {
    return (
      <section
        className="py-24 px-6"
        style={{ background: "linear-gradient(180deg, #0a1628 0%, #060d18 100%)" }}
      >
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
  
        <div className="max-w-3xl mx-auto">
  
          {/* Header */}
          <div className="mb-16">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3"
              style={{ color: "rgba(52,211,153,0.55)", fontFamily: "'JetBrains Mono', monospace" }}
            >
              ── What I work with
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{
                color: "#e2f4ee",
                fontFamily: "'DM Serif Display', Georgia, serif",
                letterSpacing: "-0.02em",
              }}
            >
              Tech Stack
            </h2>
          </div>
  
          {/* Categories */}
          <div className="space-y-10">
            {categories.map(({ key, label }) => (
              <div key={key} className="flex gap-8 md:gap-16">
  
                {/* Category label — fixed width column */}
                <div className="w-20 shrink-0 pt-0.5">
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase"
                    style={{ color: "rgba(52,211,153,0.4)", fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {label}
                  </span>
                </div>
  
                {/* Tech names */}
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {techStack
                    .filter((t) => t.category === key)
                    .map((tech, i) => (
                      <span
                        key={i}
                        className="text-sm transition-colors duration-200 cursor-default"
                        style={{
                          color: "rgba(180,210,200,0.6)",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "#e2f4ee")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(180,210,200,0.6)")}
                      >
                        {tech.name}
                      </span>
                    ))}
                </div>
  
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }