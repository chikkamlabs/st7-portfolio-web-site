"use client";

import Image, { StaticImageData } from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import cyberVaptImg from "@/src/assets/images/cyber_solutions_vapt_1797429726447.jpg";
import cyberSocImg from "@/src/assets/images/cyber_solutions_soc_1797429726433.jpg";
import cyfoPlatformImg from "@/src/assets/images/cyfo_antihack_platform_1797429726300.jpg";
import cyfoHelpdeskImg from "@/src/assets/images/cyfo_antihack_helpdesk_1797429726691.jpg";
import capitalVentureImg from "@/src/assets/images/st7_capital_venture_1797429726469.jpg";
import startupSupportImg from "@/src/assets/images/st7_startup_support_1797429726489.jpg";

interface CoreBusinessItem {
  number: string;
  title: string;
  tagline: string;
  subtitle?: string;
  description: string;
  images: [
    { src: StaticImageData; alt: string },
    { src: StaticImageData; alt: string },
  ];
  listHeading: string;
  items: { title: string; detail?: string }[];
  extraHeading?: string;
  extraContent?: string[];
  approachSteps?: string[];
  footerLine: string;
}

const CORE_BUSINESSES: CoreBusinessItem[] = [
  {
    number: "04",
    title: "ST7 CYBER SOLUTIONS",
    tagline: "Enterprise Cybersecurity. Intelligent Protection. | Powered by ST7 GROUP",
    description:
      "ST7 Cyber Solutions is the enterprise cybersecurity division of ST7 GROUP, helping organizations fortify digital infrastructure, uncover vulnerabilities, and safeguard mission-critical systems.",
    images: [
      {
        src: cyberVaptImg,
        alt: "ST7 Cyber Solutions engineers analyzing network security architecture",
      },
      {
        src: cyberSocImg,
        alt: "Enterprise cloud infrastructure and secure data center operations",
      },
    ],
    listHeading: "Our Core Services",
    items: [
      { title: "Vulnerability Assessment & Penetration Testing (VAPT)" },
      { title: "Web Application Security Testing" },
      { title: "Mobile Application Security Testing" },
      { title: "Network Security Assessment" },
      { title: "Cloud Security Assessment" },
      { title: "Security Audits & Risk Assessments" },
      { title: "Vulnerability Remediation Support" },
      { title: "Security Operations & Monitoring Solutions" },
    ],
    approachSteps: ["DETECT", "ANALYSE", "PROTECT", "GROW"],
    extraHeading: "Strategic Collaborations",
    extraContent: [
      "ST7 GROUP has forged enterprise cybersecurity associations, including a strategic collaboration with Tata AIA for cybersecurity solutions.",
    ],
    footerLine:
      "Our Commitment: Delivering intelligent cybersecurity solutions for a safer digital future.",
  },
  {
    number: "05",
    title: "CYFO ANTI-HACK",
    tagline: "Your Cybersecurity & Career Platform | Powered by ST7 GROUP",
    subtitle: "Protect. Learn. Grow.",
    description:
      "CYFO ANTI-HACK is a cybersecurity-focused digital platform built to make security accessible for individuals and businesses—helping users detect digital threats, strengthen awareness, and access practical defense tools.",
    images: [
      {
        src: cyfoPlatformImg,
        alt: "CYFO ANTI-HACK digital security verification platform on desktop and mobile",
      },
      {
        src: cyfoHelpdeskImg,
        alt: "Cybersecurity advisor reviewing digital threat protection reports with a client",
      },
    ],
    listHeading: "Key Platform Modules",
    items: [
      {
        title: "Cyber Crime Victim Help Desk",
        detail:
          "Dedicated guidance helping individuals respond to cybercrime incidents and digital fraud.",
      },
      {
        title: "URL & Link Security Scanner",
        detail:
          "Rapid inspection tool to evaluate suspicious links and flag harmful URLs.",
      },
      {
        title: "Dark Web Monitoring",
        detail:
          "Planned exposure monitoring focused on identifying personal data leaks and breaches.",
      },
      {
        title: "Encryption & Decryption Tools",
        detail:
          "Practical utilities engineered to support secure information handling.",
      },
      {
        title: "Mobile Security Scanner",
        detail:
          "Diagnostic mobile security solution detecting risks and generating actionable reports.",
      },
    ],
    extraHeading: "Our Vision",
    extraContent: [
      "To build a trusted cybersecurity platform empowering individuals to understand, identify, and defend against evolving digital threats.",
    ],
    footerLine: "CYFO ANTI-HACK – Protect. Learn. Grow.",
  },
  {
    number: "06",
    title: "ST7 CAPITAL",
    tagline: "Invest. Empower. Grow. | Powered by ST7 GROUP",
    description:
      "ST7 CAPITAL is the investment and strategic business development arm of ST7 GROUP—identifying high-potential ventures, backing emerging startups, and cultivating enduring commercial partnerships.",
    images: [
      {
        src: capitalVentureImg,
        alt: "ST7 CAPITAL investment team reviewing growth roadmaps and venture deals",
      },
      {
        src: startupSupportImg,
        alt: "Founders collaborating inside the ST7 Startup Support Ecosystem workspace",
      },
    ],
    listHeading: "Our Key Focus Areas",
    items: [
      {
        title: "Startup Investments",
        detail:
          "Identifying and backing promising startups and emerging ventures with growth capital.",
      },
      {
        title: "Startup Support Ecosystem",
        detail:
          "Equipping founders with strategic direction, infrastructure, and technology resources.",
      },
      {
        title: "Strategic Partnerships",
        detail:
          "Connecting startups, enterprises, investors, and aligned collaborators.",
      },
      {
        title: "Business Development",
        detail:
          "Driving market research, branding, marketing, networking, and expansion.",
      },
      {
        title: "Portfolio Development",
        detail:
          "Growing a diversified business ecosystem through investments and alliances.",
      },
    ],
    extraHeading: "ST7 Startup Support Ecosystem",
    extraContent: [
      "Business idea evaluation & structured startup planning",
      "Technology, infrastructure, branding & marketing support",
      "Strategic business networking & partnership opportunities",
      "Investment opportunities, subject to evaluation",
    ],
    footerLine: "ST7 CAPITAL – Invest. Empower. Grow.",
  },
];

export default function CoreBusiness() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="our-businesses"
      className="scroll-mt-24 sm:scroll-mt-28 bg-deep-navy text-pure-white py-20 sm:py-28 border-t border-pure-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        {/* Section Intro */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.35, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-4"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-electric-lime">
            Our Businesses
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-pure-white text-balance">
            Core Divisions Driving Digital Security and Venture Growth
          </h2>
        </motion.div>

        {/* Alternating 3 Core Businesses */}
        <div className="space-y-24 sm:space-y-32">
          {CORE_BUSINESSES.map((biz, index) => {
            const imagesOnLeft = index % 2 === 0;

            return (
              <div
                key={biz.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* 2 Images Column */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0.35, x: imagesOnLeft ? -28 : 28 }
                  }
                  whileInView={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }
                  }
                  viewport={{ once: false, amount: 0.05 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 ${
                    imagesOnLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-pure-white/15 bg-navy-blue shadow-lg">
                    <Image
                      src={biz.images[0].src}
                      alt={biz.images[0].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-pure-white/15 bg-navy-blue shadow-lg lg:ml-8">
                    <Image
                      src={biz.images[1].src}
                      alt={biz.images[1].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </motion.div>

                {/* Content Column */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0.35, x: imagesOnLeft ? 28 : -28 }
                  }
                  whileInView={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }
                  }
                  viewport={{ once: false, amount: 0.05 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-7 space-y-6 ${
                    imagesOnLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Number & Title */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-electric-lime tabular-nums">
                      <span>{biz.number}</span>
                      <span aria-hidden="true" className="text-pure-white/40">
                        |
                      </span>
                      <span className="uppercase">{biz.title}</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl leading-snug text-pure-white text-balance">
                      {biz.tagline}
                    </h3>
                    {biz.subtitle && (
                      <p className="font-display font-semibold text-base text-soft-lime">
                        {biz.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-base text-off-white/85 leading-relaxed">
                    {biz.description}
                  </p>

                  {/* Core Services / Modules / Focus Areas */}
                  <div className="rounded-2xl bg-navy-blue/65 border border-pure-white/10 p-6 space-y-4">
                    <h4 className="font-display text-xs font-semibold tracking-widest uppercase text-electric-lime">
                      {biz.listHeading}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {biz.items.map((item, idx) => (
                        <div key={item.title} className="flex items-start gap-2.5">
                          <span className="text-xs font-bold text-electric-lime tabular-nums mt-0.5 shrink-0">
                            0{idx + 1}.
                          </span>
                          <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-pure-white leading-snug">
                              {item.title}
                            </p>
                            {item.detail && (
                              <p className="text-xs text-slate-grey leading-relaxed">
                                {item.detail}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Optional Approach Row */}
                  {biz.approachSteps && (
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
                      <span className="text-xs font-semibold tracking-widest uppercase text-slate-grey mr-2">
                        Our Approach:
                      </span>
                      {biz.approachSteps.map((step, idx) => (
                        <span
                          key={step}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-bold tracking-wide text-pure-white"
                        >
                          <span>{step}</span>
                          {idx < biz.approachSteps!.length - 1 && (
                            <ArrowRight className="h-3.5 w-3.5 text-electric-lime" />
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Extra Collaborations / Vision / Startup Support */}
                  {biz.extraHeading && biz.extraContent && (
                    <div className="rounded-xl bg-navy-blue/40 border border-pure-white/10 p-5 space-y-2.5">
                      <h4 className="font-display text-xs font-semibold tracking-widest uppercase text-soft-lime">
                        {biz.extraHeading}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-off-white/85 leading-relaxed">
                        {biz.extraContent.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Commitment / Closing Line */}
                  <p className="text-sm font-medium text-electric-lime pt-1">
                    {biz.footerLine}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
