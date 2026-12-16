"use client";

import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import techCyberImg from "@/src/assets/images/sector_tech_cybersecurity_1797425556991.jpg";
import investmentStartupImg from "@/src/assets/images/sector_investment_startup_1797425556592.jpg";
import naturalStonesImg from "@/src/assets/images/sector_natural_stones_1797425554821.jpg";
import hospitalityImg from "@/src/assets/images/sector_hospitality_1797425557421.jpg";
import cyberEducationImg from "@/src/assets/images/sector_cyber_education_1797425556882.jpg";
import globalNetworkingImg from "@/src/assets/images/sector_global_networking_1797425558304.jpg";

interface SectorSlide {
  title: string;
  image: StaticImageData;
  alt: string;
}

const SECTORS: SectorSlide[] = [
  {
    title: "Technology & Cybersecurity",
    image: techCyberImg,
    alt: "Modern enterprise technology and cybersecurity operations center",
  },
  {
    title: "Investment & Startup Development",
    image: investmentStartupImg,
    alt: "Executive investment boardroom overlooking global financial district",
  },
  {
    title: "Natural Stones & Infrastructure",
    image: naturalStonesImg,
    alt: "Monumental natural stone quarry and stone-clad architectural infrastructure",
  },
  {
    title: "Hospitality & Accommodation",
    image: hospitalityImg,
    alt: "Luxury boutique hospitality resort courtyard at twilight",
  },
  {
    title: "Cybersecurity Education",
    image: cyberEducationImg,
    alt: "Contemporary cybersecurity education auditorium and training lab",
  },
  {
    title: "Global Business & Networking",
    image: globalNetworkingImg,
    alt: "Illuminated international business hub and waterfront skyline at night",
  },
];

const SLIDE_INTERVAL_MS = 4500;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SECTORS.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const currentSector = SECTORS[activeIndex];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-deep-navy flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-12"
    >
      {/* Background Sector Slideshow */}
      <div className="absolute inset-0 z-0 bg-deep-navy">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeIndex}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.06 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1 }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: "easeInOut" },
              scale: { duration: 5.5, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={currentSector.image}
              alt={currentSector.alt}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-deep-navy/85 via-deep-navy/65 to-deep-navy/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy/80 via-deep-navy/40 to-transparent"
        />
      </div>

      {/* Center / Foreground Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-5xl space-y-6 sm:space-y-8">
            {/* ST7 Group of Companies | Animated Sector */}
            <h1 className="font-display font-bold tracking-tight text-pure-white text-2xl sm:text-4xl lg:text-[42px] leading-snug flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span className="whitespace-nowrap">ST7 Group of Companies</span>
              <span
                aria-hidden="true"
                className="text-electric-lime font-normal select-none"
              >
                |
              </span>
              <span className="relative inline-flex min-h-[1.35em] items-baseline overflow-hidden">
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={currentSector.title}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -18 }
                    }
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="text-electric-lime"
                  >
                    {currentSector.title}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* Hairline Divider */}
            <div className="w-20 h-[2px] bg-electric-lime/80" aria-hidden="true" />

            {/* Motto & Impact Statement */}
            <div className="space-y-4">
              <p className="font-display font-extrabold tracking-tight text-pure-white text-3xl sm:text-5xl lg:text-6xl leading-[1.12] text-balance">
                INNOVATE. COLLABORATE. GROW.
              </p>
              <p className="text-base sm:text-xl lg:text-2xl text-off-white/90 font-normal leading-relaxed max-w-3xl text-balance">
                Building Opportunities. Empowering Businesses. Creating Impact.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sector Sequence Selector */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 pt-6 border-t border-pure-white/15"
          role="tablist"
          aria-label="Business sectors"
        >
          {SECTORS.map((sector, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={sector.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime rounded-sm cursor-pointer"
              >
                <div className="h-[2px] w-full bg-pure-white/20 overflow-hidden mb-2.5">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isActive
                        ? "w-full bg-electric-lime"
                        : "w-0 group-hover:w-1/2 bg-soft-lime/70"
                    }`}
                  />
                </div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-[11px] font-semibold tabular-nums transition-colors ${
                      isActive ? "text-electric-lime" : "text-slate-grey"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={`text-xs font-medium leading-snug transition-colors line-clamp-2 ${
                      isActive
                        ? "text-pure-white"
                        : "text-slate-grey group-hover:text-off-white"
                    }`}
                  >
                    {sector.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
