import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { ProjectEnquiryForm } from "@/components/site/site-forms";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | eMobility System Lab",
  description:
    "Contact eMobility System Lab for solar installation, solar maintenance and AC EV charger installation enquiries in Gwalior.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <SiteShell>
      <section className="page-hero contact-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> CONTACT eMOBILITY SYSTEM LAB
          </div>
          <h1>
            Let’s discuss <em>your requirement.</em>
          </h1>
          <p>
            Tell us about your property, solar requirement or EV charger
            installation. Our team will review your enquiry and follow up.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-page-grid">
          <div>
            <div className="eyebrow">
              <i /> GET IN TOUCH
            </div>
            <h2>
              Start with a <em>conversation.</em>
            </h2>
            <p className="muted-copy">
              Serving Gwalior, Madhya Pradesh and nearby locations. Share your
              contact details and the service you are looking for.
            </p>
            <div className="contact-info-card">
              <small>BUSINESS LOCATION</small>
              <strong>Ganesh Colony, Gwalior, Madhya Pradesh 474003, India</strong>
              <small>SERVICES</small>
              <strong>
                Solar Installation · Solar Maintenance · EV AC Charger
                Installation
              </strong>
              <small>CALL / WHATSAPP</small>
              <strong>
                <a href="tel:+918882537368">+91 88825 37368</a>
              </strong>
              <small>FOUNDER</small>
              <strong>Raunak Rajawat</strong>
            </div>
          </div>

          <ProjectEnquiryForm initialService={service || ""} />
        </div>
      </section>
    </SiteShell>
  );
}