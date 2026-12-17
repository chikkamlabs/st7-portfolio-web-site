import Image from "next/image";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";

const MENU_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About ST7 Group", href: "#about-st7-group" },
  { label: "About Founder", href: "#about-founder" },
  { label: "Our Businesses", href: "#our-businesses" },
  { label: "Achievements & Milestones", href: "#achievements-milestones" },
  { label: "Projects & Portfolio", href: "#projects-portfolio" },
  { label: "Contact us", href: "#contact-us" },
];

const SECTORS = [
  "Technology & Cybersecurity",
  "Investment & Startup Development",
  "Natural Stones & Infrastructure",
  "Hospitality & Accommodation",
  "Cybersecurity Education",
  "Global Business & Networking",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-navy text-pure-white border-t border-pure-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-lime rounded-md"
            >
              <div className="h-11 w-11 rounded-full overflow-hidden bg-pure-white p-0.5 shrink-0 ring-1 ring-pure-white/25">
                <Image
                  src="/st7group-logo.png"
                  alt="ST7 Group of Companies Logo"
                  width={44}
                  height={44}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover rounded-full"
                />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-pure-white">
                ST7 Group of Companies
              </span>
            </a>

            <div className="space-y-2.5 max-w-sm">
              <p className="font-display text-sm font-semibold tracking-wider text-electric-lime">
                INNOVATE. COLLABORATE. GROW.
              </p>
              <p className="text-sm text-slate-grey leading-relaxed">
                Building Opportunities. Empowering Businesses. Creating Impact.
                A multi-sector enterprise group committed to resilient growth,
                strategic partnerships, and enduring global value.
              </p>
            </div>
          </div>

          {/* Navigation Menu Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-pure-white">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {MENU_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group relative inline-block text-sm text-slate-grey hover:text-pure-white transition-colors duration-200"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-electric-lime origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-pure-white">
              Our Sectors
            </h2>
            <ul className="space-y-2.5">
              {SECTORS.map((sector) => (
                <li key={sector}>
                  <a
                    href="#our-businesses"
                    className="group relative inline-block text-sm text-slate-grey hover:text-soft-lime transition-colors duration-200"
                  >
                    <span>{sector}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-electric-lime origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Contact Details Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-pure-white">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm text-slate-grey">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-electric-lime shrink-0 mt-0.5" />
                <span>Limda, Waghodia, Vadodara, Gujarat 391760</span>
              </li>
              <li>
                <a
                  href="mailto:info@st7group.com"
                  className="inline-flex items-center gap-2.5 hover:text-pure-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-electric-lime shrink-0" />
                  <span>st7groupofcompanies@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+918000000007"
                  className="inline-flex items-center gap-2.5 hover:text-pure-white transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-electric-lime shrink-0" />
                  <span>7901000440</span>
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  className="inline-flex items-center gap-2.5 hover:text-pure-white transition-colors"
                >
                  <Globe className="h-4 w-4 text-electric-lime shrink-0" />
                  <span>www.st7group.com</span>
                </a>
              </li>
            </ul>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="#home"
                aria-label="Visit ST7 Group Portal"
                className="h-9 w-9 rounded-md bg-navy-blue border border-pure-white/10 flex items-center justify-center text-off-white hover:text-deep-navy hover:bg-electric-lime transition-colors duration-200"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:info@st7group.com"
                aria-label="Email ST7 Group"
                className="h-9 w-9 rounded-md bg-navy-blue border border-pure-white/10 flex items-center justify-center text-off-white hover:text-deep-navy hover:bg-electric-lime transition-colors duration-200"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-navy-blue/40 border-t border-pure-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-grey">
          <p className="tabular-nums">
            &copy; {currentYear} ST7 Group of Companies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-pure-white transition-colors">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-pure-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
