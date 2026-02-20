"use client";

export default function About() {
    return (
      <section
      id="about"
        className="py-24 px-6"
        style={{ background: "linear-gradient(180deg, #060d18 0%, #0a1628 100%)" }}
      >
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
  
        <div className="max-w-3xl mx-auto">
  
          {/* Header */}
          <div className="mb-16">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3"
              style={{ color: "rgba(52,211,153,0.55)", fontFamily: "'JetBrains Mono', monospace" }}
            >
              ── Who I am
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{
                color: "#e2f4ee",
                fontFamily: "'DM Serif Display', Georgia, serif",
                letterSpacing: "-0.02em",
              }}
            >
              About Me
            </h2>
          </div>
  
          {/* Body */}
          <div className="space-y-6">
            {[
              "After earning my BCA degree, I explored a variety of professional experiences — including tutoring and administrative roles — which helped me develop strong problem-solving and organizational skills.",
              "Driven by a passion for technology, I taught myself web development, building multiple real-world projects and gaining hands-on experience with the MERN stack.",
              "I thrive on solving complex problems, building scalable applications, and continuously learning modern web technologies. My diverse background gives me a unique perspective in creating solutions that are both user-friendly and technically robust.",
            ].map((text, i) => (
              <p
                key={i}
                className="leading-relaxed"
                style={{
                  color: "rgba(180,210,200,0.65)",
                  fontSize: "1rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 400,
                }}
              >
                {text}
              </p>
            ))}
          </div>
  
          {/* Divider + stat row */}
          <div
            className="mt-16 pt-10 grid grid-cols-3 gap-6"
            style={{ borderTop: "1px solid rgba(52,211,153,0.08)" }}
          >
            {[
              { value: "BCA",    label: "Degree"          },
              { value: "MERN",   label: "Stack"           },
              { value: "∞",      label: "Curiosity"       },
            ].map(({ value, label }) => (
              <div key={label}>
                <p
                  className="text-2xl font-bold mb-1"
                  style={{
                    color: "#e2f4ee",
                    fontFamily: "'DM Serif Display', Georgia, serif",
                  }}
                >
                  {value}
                </p>
                <p
                  className="text-[10px] tracking-[0.2em] uppercase"
                  style={{ color: "rgba(52,211,153,0.4)", fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }