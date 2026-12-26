"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Calendar, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import ContactModal from "./ContactModal";
import Cursor from "./Cursor";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scrollspy so active pill tracks the visible section
  useEffect(() => {
    if (!mounted) return;
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mounted]);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 92;
      const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const isDark = resolvedTheme === "dark";

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = isDark ? "light" : "dark";
    const isReverse = nextTheme === "dark"; // Light -> Dark shrinks light back into button
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || reducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    if (isReverse) {
      root.classList.add("theme-reversing");
    } else {
      root.classList.remove("theme-reversing");
    }

    const transition = doc.startViewTransition(() => {
      root.classList.remove("light", "dark");
      root.classList.add(nextTheme);
      root.style.colorScheme = nextTheme;
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      root.animate(
        {
          clipPath: isReverse
            ? [
                `circle(${endRadius}px at ${x}px ${y}px)`,
                `circle(0px at ${x}px ${y}px)`,
              ]
            : [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
        },
        {
          duration: 480,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: isReverse
            ? "::view-transition-old(root)"
            : "::view-transition-new(root)",
        }
      );
    });

    transition.finished.finally(() => {
      root.classList.remove("theme-reversing");
    });
  };

  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 py-6">
        <nav className="max-w-350 mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            <div className="w-14 h-14 rounded-full glass-strong animate-pulse" />
            <div className="h-14 px-8 glass-strong rounded-full w-64 animate-pulse" />
            <div className="w-32 h-14 rounded-full glass-strong animate-pulse" />
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-6">
      <nav className="max-w-350 mx-auto px-6 md:px-8 lg:px-12">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center relative">
          {/* Theme Toggle - Left */}
          <div className="absolute left-0">
            <button
              className="relative w-14 h-14 rounded-full glass-strong flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              style={{ boxShadow: "var(--shadow-elevation-low)" }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <div
                className="absolute transition-all duration-300"
                style={{ opacity: isDark ? 1 : 0, transform: isDark ? "none" : "scale(0) rotate(-180deg)" }}
              >
                <Moon className="w-5 h-5 text-white" />
              </div>
              <div
                className="absolute transition-all duration-300"
                style={{ opacity: isDark ? 0 : 1, transform: isDark ? "scale(0) rotate(180deg)" : "none" }}
              >
                <Sun className="w-5 h-5 text-amber-500" />
              </div>
            </button>
          </div>

          {/* Nav Links - Center */}
          <div
            className="flex items-center gap-1 glass-strong rounded-full shadow-xl shadow-black/10 h-12 px-2"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.name.toLowerCase();
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className="nav-link relative px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer flex items-center"
                  style={{
                    color: isActive ? "var(--foreground)" : "var(--muted)",
                  }}
                >
                  {isActive && (
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{ background: "var(--accent)", border: "1px solid var(--accent)", opacity: 0.14 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Book a Call - Right */}
          <div className="absolute right-0">
            <ContactModal />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center justify-between relative">
          {/* Theme Toggle - Left */}
          <div className="absolute left-0">
            <button
              className="relative w-12 h-12 rounded-full glass-strong flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              style={{ boxShadow: "var(--shadow-elevation-low)" }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDark ? <Moon className="w-5 h-5 text-white" /> : <Sun className="w-5 h-5 text-amber-500" />}
            </button>
          </div>

          {/* Hamburger Menu - Center */}
          <button
            className="glass-strong rounded-full shadow-xl shadow-black/10 p-4 mx-auto"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" style={{ color: "var(--foreground)" }} />
            ) : (
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className="block h-0.5 w-5 rounded-full transition-transform duration-300" style={{ background: "var(--foreground)" }} />
                <span className="block h-0.5 w-5 rounded-full transition-opacity duration-300" style={{ background: "var(--foreground)" }} />
                <span className="block h-0.5 w-5 rounded-full transition-transform duration-300" style={{ background: "var(--foreground)" }} />
              </div>
            )}
          </button>

          {/* Book a Call - Right */}
          <div className="absolute right-0">
            <ContactModal>
              <Cursor magnetic>
                <button
                  className="glass-strong rounded-full shadow-xl shadow-black/10 flex items-center gap-2 text-sm font-semibold transition-transform duration-300 px-4 py-3"
                  style={{ color: "var(--foreground)" }}
                >
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">Book a Call</span>
                </button>
              </Cursor>
            </ContactModal>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4">
            <div className="glass-strong rounded-2xl shadow-xl shadow-black/10 p-4">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.href)}
                    className="relative text-sm font-semibold rounded-full transition-colors duration-300 cursor-pointer text-center py-3"
                    style={{
                      color: activeSection === item.name.toLowerCase() ? "var(--foreground)" : "var(--muted)",
                      background: activeSection === item.name.toLowerCase() ? "var(--accent)" : "transparent",
                      opacity: activeSection === item.name.toLowerCase() ? 1 : 0.8,
                    }}
                  >
                    {item.name}
                  </button>
                ))}
              <ContactModal>
                  <Cursor magnetic>
                    <button
                      className="flex items-center justify-center gap-2 text-sm font-semibold rounded-full transition-transform duration-300 mt-2 hover:scale-[1.02] py-3 w-full"
                      style={{ color: "var(--foreground)", border: "1px solid var(--card-border)" }}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book a Call</span>
                    </button>
                  </Cursor>
                </ContactModal>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
