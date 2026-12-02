
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { navigationContent, siteContent } from "@/data";

type NavigationLink = {
  label: string;
  href: string;
  dropdown?: boolean;
};

const navLinks: NavigationLink[] = navigationContent.links;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const manualOverrideRef = useRef(false);
  const manualOverrideTimerRef = useRef<number | null>(null);

  // Sticky navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (manualOverrideTimerRef.current !== null) {
        window.clearTimeout(manualOverrideTimerRef.current);
      }
    };
  }, []);

  // Automatic active section detection
  useEffect(() => {
    const sections = [
      ...navLinks
        .map((link) => document.querySelector(link.href))
        .filter((section): section is HTMLElement => section instanceof HTMLElement),
      ...(document.querySelector("#contact")
        ? [document.querySelector("#contact") as HTMLElement]
        : []),
    ].filter((section, index, allSections) => allSections.indexOf(section) === index);

    const updateActiveSection = () => {
      if (manualOverrideRef.current) {
        return;
      }

      const activeLine = window.innerHeight * 0.35;
      const currentSection = sections
        .filter((section) => section.getBoundingClientRect().top <= activeLine)
        .at(-1);
      const nextActiveSection = currentSection?.id ?? sections[0]?.id;

      if (nextActiveSection) {
        setActiveSection(nextActiveSection);
      }
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Close mobile menu and set the intended section immediately
  const handleNavigation = (href?: string) => {
    setMenuOpen(false);

    if (href) {
      setActiveSection(href.substring(1));
    }
  };

  const handleConsultationNavigation = () => {
    setMenuOpen(false);
    setActiveSection("contact");
    manualOverrideRef.current = true;

    if (manualOverrideTimerRef.current !== null) {
      window.clearTimeout(manualOverrideTimerRef.current);
    }

    manualOverrideTimerRef.current = window.setTimeout(() => {
      manualOverrideRef.current = false;
      manualOverrideTimerRef.current = null;
    }, 1500);
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full pt-3 sm:pt-5 px-5 sm:px-12 xl:px-16">

      <motion.nav
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`
          relative mx-auto flex max-w-[1600px] items-center
          justify-between rounded-full border
          px-3 py-2 sm:px-5 sm:py-2.5 lg:px-3
          transition-all duration-500
          ${
            scrolled
              ? "border-white/15 bg-[#1c2b35]/95 shadow-xl shadow-black/20 backdrop-blur-2xl"
              : "border-white/10 bg-[#2d3b45]/90 backdrop-blur-xl"
          }
        `}
      >

        {/* LOGO */}
        <a
          href={navigationContent.links[0].href}
          onClick={() => handleNavigation(navigationContent.links[0].href)}
          className="relative z-10 flex shrink-0 items-center"
          aria-label={siteContent.homeLinkLabel}
        >
          <Image
            src={siteContent.logo}
            alt={siteContent.alt}
            width={160}
            height={55}
            priority
            className="h-10 w-auto object-contain sm:h-12 lg:h-[52px]"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 xl:gap-9 lg:flex">

          {navLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              onClick={() => handleNavigation(link.href)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.15 + index * 0.08,
                duration: 0.4,
              }}
              className={`
                group relative flex items-center gap-1.5
                whitespace-nowrap py-3 text-[15px]
                font-semibold transition-colors duration-300
                ${
                  activeSection === link.href.substring(1)
                    ? "text-[#b86c54]"
                    : "text-white hover:text-[#b86c54]"
                }
              `}
            >
              {link.label}

              {/* Animated underline */}
              <span
                className={`
                  absolute bottom-1 left-0 h-[2px]
                  rounded-full bg-[#b86c54]
                  transition-all duration-300
                  ${
                    activeSection === link.href.substring(1)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }
                `}
              />
            </motion.a>
          ))}

        </div>

        {/* DESKTOP CTA */}
        <motion.a
          href={navigationContent.button.href}
          onClick={handleConsultationNavigation}
          whileHover={{ scale: 1.035 }}
          whileTap={{ scale: 0.96 }}
          className="
            hidden shrink-0 items-center gap-3
            rounded-full bg-[#b86c54] py-1.5 pl-5 pr-1.5
            text-[14px] font-bold text-white
            shadow-lg shadow-[#b86c54]/10
            transition-colors duration-300
            hover:bg-[#e2bd68] lg:flex
          "
        >
          <span>{navigationContent.button.label}</span>

          <span
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full bg-[#172630] text-white
              transition-transform duration-300
              hover:rotate-45
            "
          >
            <ArrowUpRight size={23} strokeWidth={1.8} />
          </span>
        </motion.a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen
              ? navigationContent.menuLabels.close
                : navigationContent.menuLabels.open
          }
          aria-expanded={menuOpen}
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full border border-white/20
            bg-white/5 text-white transition-all
            hover:border-[#b86c54] hover:text-[#b86c54]
            lg:hidden
          "
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* MOBILE DROPDOWN */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="
                absolute left-0 right-0 top-[calc(100%+12px)]
                overflow-hidden rounded-3xl
                border border-white/10
                bg-[#1c2b35]/98 p-5
                shadow-2xl shadow-black/30
                backdrop-blur-2xl lg:hidden
              "
            >

              <div className="flex flex-col">

                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => handleNavigation(link.href)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className={`
                      flex items-center justify-between
                      border-b border-white/[0.08]
                      py-3.5 text-[15px] font-semibold
                      transition-colors duration-300
                      ${
                        activeSection === link.href.substring(1)
                          ? "text-[#b86c54]"
                          : "text-white hover:text-[#b86c54]"
                      }
                    `}
                  >
                    {link.label}

                    {link.dropdown && (
                      <ChevronDown size={17} />
                    )}
                  </motion.a>
                ))}

                {/* MOBILE CTA */}
                <motion.a
                  href={navigationContent.button.href}
                  onClick={handleConsultationNavigation}
                  whileTap={{ scale: 0.97 }}
                  className="
                    mt-5 flex items-center justify-between
                    rounded-full bg-[#b86c54]
                    py-2 pl-5 pr-2
                    text-sm font-bold text-white
                  "
                >
                  {navigationContent.button.label}

                  <span className="
                    flex h-10 w-10 items-center justify-center
                    rounded-full bg-[#172630]
                  ">
                    <ArrowUpRight size={21} />
                  </span>
                </motion.a>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.nav>
    </header>
  );
}
