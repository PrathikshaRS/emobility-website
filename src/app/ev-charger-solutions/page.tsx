import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "EV Charger Solutions in Gwalior | eMobility System Lab",
  description:
    "AC EV charger installation enquiries for 3.3 kW, 7.4 kW, 11 kW and 22 kW home, apartment and commercial applications in Gwalior.",
  path: "/ev-charger-solutions",
});

export default function EvChargerSolutionsPage() {
  return (
    <SiteShell>
      <section className="page-hero ev-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> EV CHARGING INFRASTRUCTURE
          </div>
          <h1>
            Charge with <em>confidence.</em>
          </h1>
          <p>
            Explore AC EV charger installation for homes, apartments, offices and
            commercial properties in Gwalior and nearby areas.
          </p>
          <a
            className="btn btn-green"
            href="/contact.html?service=EV%20Charger%20Installation"
          >
            Request charger installation <span>↗</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> AC CHARGER OPTIONS
              </div>
              <h2>
                The right charging setup starts with <em>assessment.</em>
              </h2>
            </div>
            <p>
              Charger suitability depends on your EV&apos;s onboard AC charging
              capability, available electrical supply, load and installation
              location.
            </p>
          </div>
          <div className="charger-grid">
            <article>
              <strong>
                3.3 <small>kW</small>
              </strong>
              <h3>AC charging</h3>
              <p>For compatible EVs and suitable electrical installations.</p>
            </article>
            <article className="highlight">
              <strong>
                7.4 <small>kW</small>
              </strong>
              <h3>AC charging</h3>
              <p>
                Home charging enquiries and suitable single-phase installation
                assessments.
              </p>
              <b>Primary enquiry focus</b>
            </article>
            <article>
              <strong>
                11 <small>kW</small>
              </strong>
              <h3>AC charging</h3>
              <p>For compatible vehicles and appropriate three-phase supply.</p>
            </article>
            <article>
              <strong>
                22 <small>kW</small>
              </strong>
              <h3>AC charging</h3>
              <p>
                For suitable vehicles, supply capacity and commercial or private
                locations.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pale-section dc-fast-section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> DC FAST CHARGER OPTIONS
              </div>
              <h2>
                High-power charging with <em>CCS2 technology.</em>
              </h2>
            </div>
            <p>
              DC fast-charging solutions for commercial sites, fleet operators and
              public charging locations. Final configuration depends on vehicle
              compatibility, sanctioned electrical load and site conditions.
            </p>
          </div>
          <div className="charger-grid dc-charger-grid">
            <article className="highlight">
              <strong>
                60 <small>kW</small>
              </strong>
              <h3>CCS2 DC Fast Charger</h3>
              <p>
                High-speed DC charging option for compatible CCS2 electric
                vehicles, fleet depots and commercial charging sites.
              </p>
              <b>COMMERCIAL DC CHARGING</b>
            </article>
            <article>
              <strong>
                120 <small>kW</small>
              </strong>
              <h3>CCS2 DC Fast Charger</h3>
              <p>
                Higher-power DC charging option for suitable EVs and locations
                with adequate electrical infrastructure and load availability.
              </p>
              <b>HIGH-POWER DC CHARGING</b>
            </article>
          </div>
          <p className="dc-note">
            Charging speed and actual power delivery depend on the vehicle&apos;s
            battery, CCS2 charging capability, charger configuration and
            available site power.
          </p>
          <div className="dc-cta">
            <a
              className="btn btn-green"
              href="/contact.html?service=CCS2%20DC%20Fast%20Charger"
            >
              Enquire about DC fast chargers <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section pale-section">
        <div className="container inner-grid">
          <div>
            <div className="eyebrow">
              <i /> WHERE WE INSTALL
            </div>
            <h2>
              Charging for <em>everyday places.</em>
            </h2>
          </div>
          <div className="check-list">
            <p>Individual homes and private parking spaces</p>
            <p>Apartment buildings and residential societies</p>
            <p>Offices and workplace parking</p>
            <p>Commercial properties and business premises</p>
            <p>EV charger wiring, earthing and protection assessment</p>
            <p>Electrical load assessment and installation consultation</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow on-dark">
              <i /> NEED A HOME EV CHARGER?
            </div>
            <h2>
              Ask us about a <em>7.4 kW setup.</em>
            </h2>
          </div>
          <a
            className="btn btn-green"
            href="/contact.html?service=EV%20Charger%20Installation"
          >
            Enquire now <span>↗</span>
          </a>
        </div>
      </section>
    </SiteShell>
  );
}