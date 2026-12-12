import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Solar Solutions in Gwalior | eMobility System Lab",
  description:
    "Residential, commercial and industrial rooftop solar installation, system maintenance, cleaning and repair enquiries in Gwalior.",
  path: "/solar-solutions",
});

export default function SolarSolutionsPage() {
  return (
    <SiteShell>
      <section className="page-hero solar-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> SOLAR ENERGY SOLUTIONS
          </div>
          <h1>
            Make your roof work <em>smarter.</em>
          </h1>
          <p>
            Explore solar solutions for homes, commercial properties and
            industrial facilities—planned around your energy needs and site
            conditions.
          </p>
          <a
            className="btn btn-green"
            href="/contact.html?service=Solar%20Installation"
          >
            Request a solar consultation <span>↗</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> SOLAR SYSTEMS
              </div>
              <h2>
                Choose a system that fits your <em>needs.</em>
              </h2>
            </div>
            <p>
              System selection depends on your electricity usage, roof or site
              conditions, utility connection and backup requirements.
            </p>
          </div>
          <div className="detail-grid">
            <article>
              <span>01</span>
              <h3>On-grid solar</h3>
              <p>
                Grid-connected rooftop solar for properties looking to generate
                power alongside their utility connection.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Off-grid solar</h3>
              <p>
                Solar solutions designed around standalone operation and suitable
                battery storage requirements.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Hybrid solar</h3>
              <p>
                A combination of solar, grid and battery elements, planned around
                the site&apos;s energy and backup needs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pale-section">
        <div className="container inner-grid">
          <div>
            <div className="eyebrow">
              <i /> OUR SOLAR SERVICES
            </div>
            <h2>
              From planning to <em>ongoing care.</em>
            </h2>
          </div>
          <div className="check-list">
            <p>Residential rooftop solar installation</p>
            <p>Commercial and industrial solar installation</p>
            <p>Site inspection and system consultation</p>
            <p>Solar system design and capacity discussion</p>
            <p>Inverter installation, electrical wiring and protection</p>
            <p>System commissioning and performance checks</p>
            <p>Solar panel cleaning and preventive maintenance</p>
            <p>Solar system repair and technical support</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> UNDERSTAND YOUR SAVINGS
              </div>
              <h2>
                See what solar could mean for <em>your bill.</em>
              </h2>
            </div>
            <p>
              Your estimated savings depend on monthly electricity use,
              applicable tariff, system capacity, roof conditions and how much
              solar power you use during the day.
            </p>
          </div>
          <div className="detail-grid">
            <article>
              <span>01</span>
              <h3>Monthly savings estimate</h3>
              <p>
                Share your latest electricity bill and we can help estimate a
                suitable system size, solar generation and potential bill
                reduction.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Residential subsidy</h3>
              <p>
                Eligible homes may receive central assistance of up to ₹78,000
                under PM Surya Ghar, subject to current scheme rules and
                approvals.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Free initial consultation</h3>
              <p>
                Get basic guidance on system options, estimated project cost and
                savings before deciding on an installation.
              </p>
            </article>
          </div>
          <p
            style={{
              fontSize: "12px",
              color: "var(--muted)",
              marginTop: "18px",
              lineHeight: 1.7,
            }}
          >
            Savings and generation are estimates, not guarantees. Subsidy is
            subject to residential eligibility, scheme guidelines, approved
            process and applicable DISCOM requirements. Commercial and
            industrial connections are not covered by this residential subsidy.
          </p>
          <a
            className="btn btn-green"
            style={{ marginTop: "18px" }}
            href="/contact.html?service=Solar%20Savings%20Estimate"
          >
            Get a free solar savings estimate <span>↗</span>
          </a>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow on-dark">
              <i /> PLAN YOUR SOLAR PROJECT
            </div>
            <h2>
              Start with a site <em>conversation.</em>
            </h2>
          </div>
          <a
            className="btn btn-green"
            href="/contact.html?service=Solar%20Installation"
          >
            Get free consultation <span>↗</span>
          </a>
        </div>
      </section>
    </SiteShell>
  );
}