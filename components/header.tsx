"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import ReachOutForm from "@/components/reachoutform";

const ABOUT_LINKS = [
  { label: "About ST7 Group", href: "#about-st7-group" },
  { label: "About Founder", href: "#about-founder" },
];

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about-st7-group", hasDropdown: true },
  { label: "Our Businesses", href: "#our-businesses" },
  { label: "Achievements & Milestones", href: "#achievements-milestones" },
  { label: "Projects & Portfolio", href: "#projects-portfolio" },
  { label: "Contact us", href: "#contact-us" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAboutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setContactModalOpen(false);
        setAboutOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (contactModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [contactModalOpen]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setAboutOpen(false);
    setMobileMenuOpen(false);
    setMobileAboutOpen(false);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

  const openGetInTouch = () => {
    setMobileMenuOpen(false);
    setAboutOpen(false);
    setContactModalOpen(true);
  };

  return (
    <>
      <header
        className={`fixed top-9 left-0 right-0 z-40 transition-all duration-300 ease-out ${
          isScrolled
            ? "bg-deep-navy/75 backdrop-blur-lg border-b border-pure-white/15 shadow-lg"
            : "bg-transparent border-b border-pure-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Left: Logo & Brand Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime rounded-md"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden bg-pure-white p-0.5 shrink-0 ring-1 ring-pure-white/25 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/st7group-logo.png"
                alt="ST7 Group of Companies Logo"
                width={40}
                height={40}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover rounded-full"
                priority
              />
            </div>
            <span className="font-display font-bold text-sm sm:text-base lg:text-lg tracking-tight text-pure-white whitespace-nowrap shrink-0">
              ST7 Group of Companies
            </span>
          </a>

          {/* Center: Desktop Menu */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setAboutOpen(true)}
                    onMouseLeave={() => setAboutOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={aboutOpen}
                      aria-haspopup="menu"
                      onClick={() => setAboutOpen((prev) => !prev)}
                      className="group relative py-2 inline-flex items-center gap-1 text-sm font-medium text-pure-white/90 hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime rounded-sm"
                    >
                      <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:-translate-y-0.5">
                        {item.label}
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-electric-lime transition-transform duration-200 ${
                            aboutOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 right-0 bottom-0.5 h-[2px] bg-electric-lime origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                      />
                    </button>

                    <AnimatePresence>
                      {aboutOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-0 top-full pt-2 w-52"
                        >
                          <div className="rounded-lg bg-deep-navy/95 backdrop-blur-xl border border-pure-white/15 shadow-xl py-1.5 overflow-hidden">
                            {ABOUT_LINKS.map((subItem) => (
                              <a
                                key={subItem.label}
                                role="menuitem"
                                href={subItem.href}
                                onClick={(e) => handleNavClick(e, subItem.href)}
                                className="group/sub relative block px-4 py-2.5 text-sm font-medium text-off-white/90 hover:text-pure-white hover:bg-navy-blue/80 transition-colors duration-150"
                              >
                                <span className="relative inline-block transition-transform duration-200 group-hover/sub:translate-x-1">
                                  {subItem.label}
                                  <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] bg-electric-lime origin-left scale-x-0 group-hover/sub:scale-x-100 transition-transform duration-200 ease-out"
                                  />
                                </span>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="group relative py-2 inline-flex items-center text-sm font-medium text-pure-white/90 hover:text-pure-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime rounded-sm"
                >
                  <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 bottom-0.5 h-[2px] bg-electric-lime origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Get in Touch Button + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openGetInTouch}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded-md bg-electric-lime text-deep-navy hover:bg-soft-lime transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
            >
              Get in Touch
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center h-10 w-10 rounded-md text-pure-white hover:bg-navy-blue/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden bg-deep-navy/95 backdrop-blur-xl border-b border-pure-white/15 px-4 py-4"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                {NAV_ITEMS.map((item) => {
                  if (item.hasDropdown) {
                    return (
                      <div key={item.label} className="flex flex-col">
                        <button
                          type="button"
                          onClick={() => setMobileAboutOpen((prev) => !prev)}
                          className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-pure-white rounded-md hover:bg-navy-blue/60 transition-colors cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-electric-lime transition-transform duration-200 ${
                              mobileAboutOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {mobileAboutOpen && (
                          <div className="pl-4 flex flex-col space-y-1 py-1 border-l border-pure-white/15 ml-3">
                            {ABOUT_LINKS.map((subItem) => (
                              <a
                                key={subItem.label}
                                href={subItem.href}
                                onClick={(e) => handleNavClick(e, subItem.href)}
                                className="px-3 py-2 text-sm text-slate-grey hover:text-pure-white transition-colors"
                              >
                                {subItem.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="px-3 py-2.5 text-sm font-medium text-pure-white/90 hover:text-pure-white hover:bg-navy-blue/60 rounded-md transition-colors"
                    >
                      {item.label}
                    </a>
                  );
                })}

                <div className="pt-3 sm:hidden">
                  <button
                    type="button"
                    onClick={openGetInTouch}
                    className="w-full py-2.5 px-4 text-sm font-semibold rounded-md bg-electric-lime text-deep-navy hover:bg-soft-lime transition-colors cursor-pointer"
                  >
                    Get in Touch
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Get in Touch Overlay Modal */}
      <AnimatePresence>
        {contactModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Get in Touch Form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setContactModalOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-deep-navy/85 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl my-auto"
            >
              <button
                type="button"
                aria-label="Close contact form"
                onClick={() => setContactModalOpen(false)}
                className="absolute right-4 top-4 z-10 inline-flex items-center justify-center h-9 w-9 rounded-lg bg-navy-blue text-pure-white hover:bg-electric-lime hover:text-deep-navy border border-pure-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime"
              >
                <X className="h-4 w-4" />
              </button>

              <ReachOutForm />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
