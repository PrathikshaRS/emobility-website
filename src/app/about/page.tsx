import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | eMobility System Lab",
  description:
    "Learn about eMobility System Lab, a Gwalior-based solar energy and EV charging solutions company.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> ABOUT eMOBILITY SYSTEM LAB
          </div>
          <h1>
            Engineering a more <em>sustainable everyday.</em>
          </h1>
          <p>
            A technology-driven approach to solar energy and electric vehicle
            charging infrastructure for homes, businesses and industry.
          </p>
          <a className="btn btn-green" href="/contact.html">
            Talk to our team <span>↗</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container inner-grid">
          <div>
            <div className="eyebrow">
              <i /> WHO WE ARE
            </div>
            <h2>
              Local understanding. <em>Engineering mindset.</em>
            </h2>
          </div>
          <div>
            <p>
              eMobility System Lab is focused on helping customers explore and
              adopt clean-energy and electric-mobility solutions. Based in
              Gwalior, Madhya Pradesh, we welcome enquiries from residential,
              commercial and industrial customers.
            </p>
            <p>
              Our service focus includes rooftop solar installation, solar
              maintenance and repair, AC EV charger installation, site
              assessment and technical consultation.
            </p>
            <p>
              We believe a good solution begins with understanding the property,
              electrical infrastructure, usage pattern and customer
              expectations.
            </p>
          </div>
        </div>
      </section>

      <section className="dark-band">
        <div className="container band-grid">
          <div>
            <div className="eyebrow on-dark">
              <i /> OUR COMMITMENT
            </div>
            <h2>
              Clear advice. <em>Thoughtful execution.</em>
            </h2>
            <p>
              We aim to make the process easier to understand—from the first
              enquiry and site discussion through installation planning and
              after-sales support.
            </p>
          </div>
          <div className="reason-list">
            <article>
              <span>01</span>
              <div>
                <h3>Customer-first consultation</h3>
                <p>
                  We listen to your needs before discussing possible solutions.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Practical technical planning</h3>
                <p>
                  Site conditions, electrical readiness and equipment suitability
                  matter.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Service-oriented support</h3>
                <p>
                  Maintenance and technical support are part of the clean-energy
                  journey.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow">
            <i /> LEADERSHIP
          </div>
          <h2>
            People behind <em>the initiative.</em>
          </h2>
          <div className="people-cards">
            <article>
              <small>FOUNDER</small>
              <h3>Raunak Rajawat</h3>
              <p>
                <strong>Qualification:</strong> M.Tech in Electronics
                <br />
                <strong>Experience:</strong> 7+ years
              </p>
            </article>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}