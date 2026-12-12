import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { PartnershipForm } from "@/components/site/site-forms";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner With Us | eMobility System Lab",
  description:
    "Partner with eMobility System Lab in Gwalior for solar, EV charger installation, distribution, electrical contracting and business collaboration.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <SiteShell>
      <section className="page-hero contact-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> GROW WITH eMOBILITY SYSTEM LAB
          </div>
          <h1>
            Let&apos;s build <em>the future together.</em>
          </h1>
          <p>
            Are you a solar company, EV charger brand, electrical contractor,
            installer, dealer or business looking to collaborate in Gwalior and
            nearby markets? Let&apos;s explore a partnership.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page-grid">
          <div>
            <div className="eyebrow">
              <i /> PARTNER NETWORK
            </div>
            <h2>
              Stronger together. <em>Greater possibilities.</em>
            </h2>
            <p className="muted-copy">
              We welcome genuine business collaborations that help customers
              access reliable solar and EV charging solutions.
            </p>
            <div className="contact-info-card">
              <small>WHO CAN PARTNER</small>
              <strong>Solar manufacturers, distributors &amp; EPC companies</strong>
              <strong>EV charger brands, dealers &amp; suppliers</strong>
              <strong>Electrical contractors &amp; installation teams</strong>
              <strong>Real estate, fleet, parking &amp; commercial businesses</strong>
              <small>COLLABORATION OPPORTUNITIES</small>
              <strong>
                Lead referrals · Installation execution · Dealership ·
                Distribution · Local service support
              </strong>
            </div>
          </div>

          <PartnershipForm />
        </div>
      </section>

      <section className="quote-ribbon">
        <div className="container quote-ribbon-inner">
          <div>
            <strong>Have a partnership proposal?</strong>
            <p>Call our team to discuss opportunities in Gwalior.</p>
          </div>
          <a className="btn" href="tel:+918882537368">
            Call +91 88825 37368 <span>↗</span>
          </a>
        </div>
      </section>
    </SiteShell>
  );
}