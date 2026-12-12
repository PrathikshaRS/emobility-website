import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { SiteVisitForm } from "@/components/site/site-forms";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Site Visit in Gwalior | eMobility System Lab",
  description:
    "Request a solar or EV charger site visit from eMobility System Lab in Gwalior.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <SiteShell>
      <section className="page-hero tools-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> PLAN YOUR CLEAN ENERGY PROJECT
          </div>
          <h1>
            Estimate. Plan. <em>Make the switch.</em>
          </h1>
          <p>
            Get a quick planning estimate for rooftop solar or an AC EV charger,
            then request a site visit for a more accurate assessment.
          </p>
        </div>
      </section>

      <section className="section booking-section" id="book-visit">
        <div className="container booking-grid">
          <div>
            <div className="eyebrow">
              <i /> 03 / SITE VISIT BOOKING
            </div>
            <h2>
              Let’s take a look <em>at your site.</em>
            </h2>
            <p>
              Request an inspection for rooftop solar or EV charger installation.
              We’ll contact you to confirm availability and the visit details.
            </p>
            <ul className="booking-points">
              <li>Rooftop and shade assessment</li>
              <li>Electrical load and wiring review</li>
              <li>Installation scope discussion</li>
            </ul>
            <p className="tool-note">
              Submitting this form sends a booking request, not a confirmed
              appointment. Our team will call to confirm the date and time.
            </p>
          </div>
          <SiteVisitForm />
        </div>
      </section>
    </SiteShell>
  );
}