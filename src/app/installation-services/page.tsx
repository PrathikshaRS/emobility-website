import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Installation Services in Gwalior | eMobility System Lab",
  description:
    "Solar site inspection, system design, installation, electrical wiring, EV charger installation and maintenance support in Gwalior.",
  path: "/installation-services",
});

export default function InstallationServicesPage() {
  return (
    <SiteShell>
      <section className="page-hero install-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> INSTALLATION &amp; TECHNICAL SERVICES
          </div>
          <h1>
            Planned carefully. Installed <em>professionally.</em>
          </h1>
          <p>
            From initial site discussions to installation planning and
            after-sales support, get help understanding the steps involved in
            your solar or EV charging project.
          </p>
          <a className="btn btn-green" href="/contact.html">
            Request installation <span>↗</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> OUR PROCESS
              </div>
              <h2>
                A clear path from enquiry to <em>installation.</em>
              </h2>
            </div>
            <p>
              Each project is different. The final scope, timeline and technical
              requirements are confirmed after site and load assessment.
            </p>
          </div>
          <div className="process-grid">
            <article>
              <span>01</span>
              <h3>Consultation</h3>
              <p>
                Understand your property, usage, preferred solution and project
                expectations.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Site assessment</h3>
              <p>
                Review installation location, roof or parking area, electrical
                supply and access.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>System planning</h3>
              <p>
                Discuss system capacity, equipment, wiring, protection and
                installation scope.
              </p>
            </article>
            <article>
              <span>04</span>
              <h3>Installation &amp; checks</h3>
              <p>
                Coordinate installation, electrical checks and commissioning
                requirements.
              </p>
            </article>
            <article>
              <span>05</span>
              <h3>Ongoing support</h3>
              <p>
                Discuss maintenance, cleaning, troubleshooting and service
                requirements.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pale-section">
        <div className="container inner-grid">
          <div>
            <div className="eyebrow">
              <i /> SERVICE SCOPE
            </div>
            <h2>
              Technical details matter at <em>every step.</em>
            </h2>
          </div>
          <div className="check-list">
            <p>Site inspection and consultation</p>
            <p>Solar system design and capacity planning</p>
            <p>Solar panel and inverter installation</p>
            <p>Electrical wiring, earthing and protection</p>
            <p>EV charger electrical load assessment</p>
            <p>EV charger mounting and connection planning</p>
            <p>System commissioning and technical checks</p>
            <p>After-sales service, cleaning and maintenance</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow on-dark">
              <i /> HAVE AN INSTALLATION IN MIND?
            </div>
            <h2>
              Tell us about <em>your site.</em>
            </h2>
          </div>
          <a className="btn btn-green" href="/contact.html">
            Share your requirement <span>↗</span>
          </a>
        </div>
      </section>
    </SiteShell>
  );
}