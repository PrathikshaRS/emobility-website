import { SiteShell } from "@/components/site/site-shell";

const SOLUTIONS = [
  {
    badge: "01 / SOLAR ENERGY",
    eyebrow: "HOMES · COMMERCIAL · INDUSTRIAL",
    title: "Solar panel solutions.",
    description:
      "On-grid, off-grid and hybrid solar systems, installation, maintenance and repair support.",
    cta: "Explore solar solutions",
    href: "/solar-solutions.html",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85",
    alt: "Rooftop solar panels",
  },
  {
    badge: "02 / EV INFRASTRUCTURE",
    eyebrow: "HOME · APARTMENTS · WORKPLACES",
    title: "EV charging solutions.",
    description:
      "AC charger installation, electrical readiness, load assessment and installation consultation.",
    cta: "Explore EV chargers",
    href: "/ev-charger-solutions.html",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85",
    alt: "Electric vehicle charging",
  },
  {
    badge: "03 / INSTALLATION",
    eyebrow: "CONSULTATION · EXECUTION · SUPPORT",
    title: "Professional installation.",
    description:
      "Site inspection, system planning, installation coordination, commissioning and after-sales care.",
    cta: "View installation services",
    href: "/installation-services.html",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=85",
    alt: "Professional electrical installation",
  },
];

const USE_CASES = [
  {
    tag: "01 / RESIDENTIAL",
    title: "Homes & rooftops",
    description: "Solar installation and private EV home-charging enquiries.",
    href: "/solar-solutions.html",
  },
  {
    tag: "02 / COMMUNITIES",
    title: "Apartments & societies",
    description: "Shared parking and common-area EV charging assessments.",
    href: "/ev-charger-solutions.html",
  },
  {
    tag: "03 / WORKPLACES",
    title: "Offices & commercial",
    description: "Solar and AC charger planning for business properties.",
    href: "/installation-services.html",
  },
  {
    tag: "04 / INDUSTRIAL",
    title: "Industrial facilities",
    description: "Solar capacity discussions and site-specific installation planning.",
    href: "/solar-solutions.html",
  },
];

const GALLERY_ITEMS = [
  {
    label: "ROOFTOP SOLAR",
    href: "/solar-solutions.html",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85",
    alt: "Rooftop solar panels generating clean energy",
  },
  {
    label: "EV CHARGING",
    href: "/ev-charger-solutions.html",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85",
    alt: "Electric vehicle charging station",
  },
  {
    label: "SOLAR LANDSCAPES",
    href: "/solar-solutions.html",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=85",
    alt: "Solar panels in a sunny landscape",
  },
];

const REASONS = [
  {
    num: "01",
    title: "Requirement-led consultation",
    description:
      "Understand site conditions, electrical needs and the right solution before moving ahead.",
  },
  {
    num: "02",
    title: "Installation-focused support",
    description:
      "Plan the work across equipment, wiring, protection, safety and commissioning requirements.",
  },
  {
    num: "03",
    title: "Support beyond installation",
    description:
      "Discuss maintenance, cleaning, troubleshooting and ongoing technical assistance.",
  },
];

const FAQS = [
  {
    q: "Do you provide solar installation for homes and businesses?",
    a: "Yes. Enquiries are welcome for residential, commercial and industrial solar projects. The system type and scope are discussed after understanding the site and energy requirements.",
  },
  {
    q: "Can you help with solar panel cleaning and maintenance?",
    a: "Yes. You can contact us for solar panel cleaning, routine maintenance, system checks and repair support. Share your system details so the requirement can be assessed.",
  },
  {
    q: "Which EV AC charger capacities can I enquire about?",
    a: "We accept enquiries for 3.3 kW, 7.4 kW, 11 kW and 22 kW AC charging solutions. Final suitability depends on the vehicle, supply and site electrical assessment.",
  },
  {
    q: "Do you install EV chargers at homes and apartments?",
    a: "Home, apartment, society, office and commercial charging enquiries are welcome. Installation planning includes electrical load, wiring, protection and earthing considerations.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA),
        }}
      />
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow on-dark">
              <i /> POWERING A CLEANER TOMORROW
            </div>
            <h1>
              Gwalior&apos;s No. 1 <em>EV &amp; Solar Solutions</em> Destination.
            </h1>
            <p>
              Powering Today. Electrifying Tomorrow. Discover solar energy and
              EV charging solutions for your home, business and future.
            </p>
            <div className="hero-actions">
              <a className="btn btn-green" href="/contact.html">
                Get Free Consultation <span>↗</span>
              </a>
              <a className="btn btn-ghost" href="/installation-services.html">
                Request Installation <span>→</span>
              </a>
            </div>
            <div className="hero-caption">
              <span className="caption-rule" /> RESIDENTIAL · COMMERCIAL · INDUSTRIAL
            </div>
          </div>
          <div className="hero-index">
            01 <span>/</span> CLEAN ENERGY FOR ALL
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <div>
            <small>OUR PROMISE</small>
            <strong>Practical solutions, designed around your needs.</strong>
          </div>
          <div className="trust-items">
            <span>Solar Installation</span>
            <span>Solar Maintenance</span>
            <span>AC EV Chargers</span>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> OUR SOLUTIONS
              </div>
              <h2>
                Energy solutions for <em>what’s next.</em>
              </h2>
            </div>
            <p>
              From your rooftop to your EV parking space, explore dependable
              installation and technical support for a cleaner energy future.
            </p>
          </div>

          <div className="service-grid">
            {SOLUTIONS.map((item) => (
              <a className="service-card" key={item.badge} href={item.href}>
                <div className="service-photo">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span>{item.badge}</span>
                </div>
                <div className="service-info">
                  <small>{item.eyebrow}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <b>
                    {item.cta} <i>↗</i>
                  </b>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-ribbon">
        <div className="container quote-ribbon-inner">
          <div>
            <strong>Planning a solar or EV charging project in Gwalior?</strong>
            <p>Share your site and requirement to start a practical consultation.</p>
          </div>
          <a className="btn" href="/contact.html">
            Request a Quote <span>↗</span>
          </a>
        </div>
      </section>

      <section className="usecase-section">
        <div className="container">
          <div className="eyebrow">
            <i /> SOLUTIONS FOR DIFFERENT SPACES
          </div>
          <div className="section-head">
            <div>
              <h2>
                Designed around <em>your property.</em>
              </h2>
            </div>
            <p>
              Explore solar and EV charging enquiries for the places where people
              live, work, travel and operate their businesses.
            </p>
          </div>
          <div className="usecase-grid">
            {USE_CASES.map((item) => (
              <a className="usecase-card" key={item.tag} href={item.href}>
                <span>{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="green-gallery">
        <div className="container">
          <div className="gallery-heading">
            <div>
              <div className="eyebrow">
                <i /> CLEAN ENERGY IN ACTION
              </div>
              <h2>
                A brighter way to <em>power tomorrow.</em>
              </h2>
            </div>
            <p>
              Explore the technologies shaping a cleaner future—from rooftop
              solar to electric mobility and renewable power.
            </p>
          </div>
          <div className="energy-gallery">
            {GALLERY_ITEMS.map((item) => (
              <a className="energy-photo" key={item.label} href={item.href}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span>
                  {item.label} <b>↗</b>
                </span>
              </a>
            ))}
          </div>
          <div className="floating-green-bulb" aria-hidden="true">
            <img src="/tree-bulb.webp" alt="" />
          </div>
        </div>
      </section>

      <section className="dark-band">
        <div className="container band-grid">
          <div>
            <div className="eyebrow on-dark">
              <i /> WHY eMOBILITY SYSTEM LAB
            </div>
            <h2>
              Technology with a <em>practical purpose.</em>
            </h2>
            <p>
              Every property and installation is different. We start by
              understanding your requirement and help you explore a solution
              that fits your site, usage and expectations.
            </p>
            <a className="btn btn-green" href="/about.html">
              Get to know us <span>↗</span>
            </a>
          </div>
          <div className="reason-list">
            {REASONS.map((item) => (
              <article key={item.num}>
                <span>{item.num}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section split-section">
        <div className="container split-grid">
          <div className="split-image">
            <img
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85"
              alt="Solar panels on a modern building"
              loading="lazy"
            />
            <span>BUILDING A MORE SUSTAINABLE FUTURE</span>
          </div>
          <div>
            <div className="eyebrow">
              <i /> LOCAL FOCUS, PRACTICAL SERVICE
            </div>
            <h2>
              Helping Gwalior move <em>forward.</em>
            </h2>
            <p>
              eMobility System Lab is focused on solar energy solutions and EV
              charging infrastructure for residential, commercial and industrial
              customers in Gwalior and nearby areas.
            </p>
            <p>
              Whether you are planning a rooftop solar system, need maintenance
              for an existing installation or want a 7.4 kW AC charger at home,
              start with a conversation about your requirement.
            </p>
            <a className="inline-link" href="/contact.html">
              Discuss your project <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow on-dark">
              <i /> READY TO TAKE THE NEXT STEP?
            </div>
            <h2>
              Let’s plan your <em>energy upgrade.</em>
            </h2>
          </div>
          <a className="btn btn-green" href="/contact.html">
            Request a free consultation <span>↗</span>
          </a>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> FAQS
              </div>
              <h2>
                Good questions. <em>Clear answers.</em>
              </h2>
            </div>
            <p>
              Some of the things customers ask before planning solar or EV
              charger installation.
            </p>
          </div>
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span>+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      
    </SiteShell>
  );
}