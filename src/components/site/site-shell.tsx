"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

type NavItem = { label: string; href: string };

const HOME_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solar Solutions", href: "/solar-solutions.html" },
  { label: "EV Chargers", href: "/ev-charger-solutions.html" },
  { label: "Services", href: "/installation-services.html" },
  { label: "Site Visit Booking", href: "/tools.html" },
  { label: "Careers", href: "/careers.html" },
  { label: "About", href: "/about.html" },
  { label: "Partner With Us", href: "/partners.html" },
];

const CAREERS_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solar Solutions", href: "/solar-solutions.html" },
  { label: "EV Chargers", href: "/ev-charger-solutions.html" },
  { label: "Site Visit Booking", href: "/tools.html" },
  { label: "Partner With Us", href: "/partners.html" },
  { label: "Careers", href: "/careers.html" },
];

const PARTNERS_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solar Solutions", href: "/solar-solutions.html" },
  { label: "EV Chargers", href: "/ev-charger-solutions.html" },
  { label: "Services", href: "/installation-services.html" },
  { label: "Site Visit Booking", href: "/tools.html" },
  { label: "Projects", href: "/projects.html" },
  { label: "About", href: "/about.html" },
  { label: "Partner With Us", href: "/partners.html" },
];

const LEGAL_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solar Solutions", href: "/solar-solutions.html" },
  { label: "EV Chargers", href: "/ev-charger-solutions.html" },
  { label: "Services", href: "/installation-services.html" },
  { label: "Projects", href: "/projects.html" },
  { label: "About", href: "/about.html" },
];

const SUBPAGE_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solar Solutions", href: "/solar-solutions.html" },
  { label: "EV Chargers", href: "/ev-charger-solutions.html" },
  { label: "Services", href: "/installation-services.html" },
  { label: "Projects", href: "/projects.html" },
  { label: "About", href: "/about.html" },
  { label: "Partner With Us", href: "/partners.html" },
];

function getHeaderConfig(pathname: string): {
  links: NavItem[];
  ctaLabel: string;
} {
  const route = pathname === "/" ? "/" : pathname.replace(/\.html$/, "");

  if (route === "/") {
    return { links: HOME_NAV, ctaLabel: "Request a Quote" };
  }
  if (route === "/careers") {
    return { links: CAREERS_NAV, ctaLabel: "Contact Us" };
  }
  if (route === "/partners") {
    return { links: PARTNERS_NAV, ctaLabel: "Request a Quote" };
  }
  if (route === "/privacy" || route === "/terms") {
    return { links: LEGAL_NAV, ctaLabel: "Request a Quote" };
  }
  return { links: SUBPAGE_NAV, ctaLabel: "Request a Quote" };
}

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918882537368";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello eMobility System Lab, I would like to enquire about your services."
)}`;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const pathname = usePathname() || "/";
  const { links, ctaLabel } = getHeaderConfig(pathname);
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Solar energy · EV charging · Installation support</span>
          <span className="topbar-contact">
            <span>Gwalior, Madhya Pradesh</span>
            <span>Office Hours: 10:00 AM – 6:00 PM</span>
            <a href="tel:+918882537368">Call: +91 88825 37368</a>
            <a href="mailto:emobilitysystemlab@gmail.com">
              Email: emobilitysystemlab@gmail.com
            </a>
          </span>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <a
            className="brand"
            href="/"
            aria-label="eMobility System Lab home"
          />
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
          <nav className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="nav-button"
              href="/contact.html"
              onClick={() => setMenuOpen(false)}
            >
              {ctaLabel} <span>↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="container footer-main">
          <div>
            <a className="brand footer-brand" href="/" aria-label="eMobility System Lab home" />
            <p>
              Smart solar installations. Reliable EV charging. Sustainable energy
              for every home and business.
            </p>
          </div>
          <div>
            <b>Explore</b>
            <a href="/about.html">About Us</a>
            <a href="/solar-solutions.html">Solar Solutions</a>
            <a href="/ev-charger-solutions.html">EV Charger Solutions</a>
            <a href="/installation-services.html">Installation Services</a>
            <a href="/projects.html">Our Projects</a>
            <a href="/partners.html">Partner With Us</a>
            <a href="/careers.html">Careers</a>
          </div>
          <div>
            <b>Get in touch</b>
            <a href="/contact.html">Contact Us</a>
            <span>Ganesh Colony, Gwalior, Madhya Pradesh 474003, India</span>
            <a href="/privacy.html">Privacy Policy</a>
            <a href="/terms.html">Terms &amp; Conditions</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 eMobility System Lab. All rights reserved.</span>
          <span>Designed for a cleaner tomorrow.</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener"
        aria-label="Chat with eMobility System Lab on WhatsApp"
      >
        <svg className="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 3.2A12.6 12.6 0 0 0 5.1 22.1L3.4 28.4l6.5-1.7A12.6 12.6 0 1 0 16 3.2Zm0 22.9a10.2 10.2 0 0 1-5.2-1.4l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.4 8.4 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.8 5.1c.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.6-.4Z"
          />
        </svg>
        <span>Let&apos;s talk</span>
      </a>
    </>
  );
}