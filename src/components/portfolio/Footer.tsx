"use client";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/ankitsharma38", external: true },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ankit-sharma-08b37a26a/",
    external: true,
  },
  {
    name: "Email",
    href: "mailto:ankitsharma7805@gmail.com",
    external: false,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="other"
      className="relative pt-14 pb-2 sm:pb-3 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Divider */}
        <div
          className="h-px w-full mb-8"
          style={{ backgroundColor: "var(--border)" }}
        />

        {/* Social Links & Meta Bar (above the watermark) */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-5 text-xs mb-10 md:mb-14"
          style={{ color: "var(--muted)" }}
        >
          <span>© {currentYear} Ankit Sharma</span>

          <nav
            aria-label="Footer navigation and social links"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition-colors duration-200 hover:text-[var(--foreground)]"
              >
                {link.name}
              </a>
            ))}

            <span
              className="h-3 w-px hidden sm:inline-block"
              style={{ backgroundColor: "var(--border)" }}
              aria-hidden="true"
            />

            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="transition-colors duration-200 hover:text-[var(--foreground)]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <span>Software Development Engineer • Rajkot, Gujarat</span>
        </div>

        {/* Giant Bottom-Faded Wordmark sitting near the bottom edge */}
        <div
          className="w-full text-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <p
            className="font-black uppercase tracking-[-0.04em] leading-[0.82] whitespace-nowrap"
            style={{
              fontSize: "clamp(2.8rem, 11.4vw, 9.4rem)",
              color: "var(--foreground)",
              opacity: 0.1,
              maskImage:
                "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 55%, transparent 100%)",
            }}
          >
            ANKIT SHARMA
          </p>
        </div>
      </div>
    </footer>
  );
}
