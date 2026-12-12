import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Projects | eMobility System Lab",
  description:
    "Explore the eMobility System Lab project portfolio. Verified project photographs and case studies will be added as they become available.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <SiteShell>
      <section className="page-hero project-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> OUR WORK
          </div>
          <h1>
            Good work starts with <em>good planning.</em>
          </h1>
          <p>
            We are building our project portfolio. This page will feature
            verified solar installations, maintenance work and EV charger
            deployments as project details and customer permissions become
            available.
          </p>
        </div>
      </section>

      <section className="section established-section">
        <div className="container">
          <div className="established-card ">
            <div className="eyebrow">
              <i /> OUR STORY
            </div>
            <h2>
              Established in <em>2025</em>
            </h2>
            <p>
              eMobility System Lab was established in 2025 with a focus on
              supporting the transition to clean energy and smarter mobility. We
              work towards making solar energy solutions and electric vehicle
              charging infrastructure more accessible for homes, businesses and
              industries through practical, customer-focused services.
            </p>
            <p>
              Our work is centred on rooftop solar solutions, AC EV charger
              installation, system assessment, commissioning, maintenance and
              support.
            </p>
            <p>
              <strong>Our mission:</strong> To make reliable clean-energy and EV
              charging solutions more accessible, convenient and sustainable.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="portfolio-note">
            <div className="eyebrow">
              <i /> PROJECT PORTFOLIO
            </div>
            <h2>
              Real projects. <em>Real details.</em>
            </h2>
            <p>
              Project case studies will be published here after completion and
              approval for sharing. We do not publish invented customer names,
              project capacities, photographs, ratings or performance claims.
            </p>
            <a className="btn btn-green" href="/contact.html">
              Discuss your project <span>↗</span>
            </a>
          </div>
          <div className="portfolio-placeholders">
            <article>
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80"
                alt="Solar panels illustrative image"
              />
              <small>PORTFOLIO CATEGORY</small>
              <h3>Rooftop Solar Installation</h3>
              <p>Verified project details to be added.</p>
            </article>
            <article>
              <img
                src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80"
                alt="EV charging illustrative image"
              />
              <small>PORTFOLIO CATEGORY</small>
              <h3>AC EV Charger Installation</h3>
              <p>Verified project details to be added.</p>
            </article>
            <article>
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80"
                alt="Electrical installation illustrative image"
              />
              <small>PORTFOLIO CATEGORY</small>
              <h3>Solar Maintenance &amp; Support</h3>
              <p>Verified project details to be added.</p>
            </article>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}