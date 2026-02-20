"use client";

export default function Contact() {
    return (
      <section id="contact"
        className="py-24 px-6"
        style={{ background: "linear-gradient(180deg, #0a1628 0%, #060d18 100%)" }}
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
              ── Get in touch
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{
                color: "#e2f4ee",
                fontFamily: "'DM Serif Display', Georgia, serif",
                letterSpacing: "-0.02em",
              }}
            >
              Contact
            </h2>
            <p
              className="mt-4 text-sm max-w-sm"
              style={{ color: "rgba(180,210,200,0.45)", fontFamily: "'JetBrains Mono', monospace" }}
            >
              Have a project in mind or just want to say hello? I'd love to hear from you.
            </p>
          </div>
  
          {/* Contact details */}
          <div className="space-y-8">
            {[
              { label: "Email",    value: "athiravj1497@gmail.com",      href: "mailto:athira@email.com" },
              { label: "LinkedIn", value: "linkedin.com/in/athira-v-jacob-920487246/", href: "https://www.linkedin.com/in/athira-v-jacob-920487246/" },
              { label: "GitHub",   value: "github.com/athiravjacob",      href: "https://github.com/athiravjacob" },
            ].map(({ label, value, href }) => (
              <div key={label} className="flex gap-8 md:gap-16">
                <div className="w-20 shrink-0 pt-0.5">
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase"
                    style={{ color: "rgba(52,211,153,0.4)", fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {label}
                  </span>
                </div>
                <a
                  href={href}
                  className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(180,210,200,0.6)", fontFamily: "'JetBrains Mono', monospace" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#e2f4ee")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(180,210,200,0.6)")}
                >
                  {value}
                </a>
              </div>
            ))}
          </div>
  
          {/* Footer */}
          <div
            className="mt-20 pt-8 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(52,211,153,0.08)" }}
          >
            <span
              className="text-xs tracking-[0.15em]"
              style={{ color: "rgba(52,211,153,0.3)", fontFamily: "'JetBrains Mono', monospace" }}
            >
              © {new Date().getFullYear()} Athira
            </span>
            
          </div>
  
        </div>
      </section>
    );
  }