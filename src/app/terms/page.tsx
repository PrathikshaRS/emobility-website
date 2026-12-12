import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | eMobility System Lab",
  description:
    "Terms for using the eMobility System Lab website and submitting service enquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> eMOBILITY SYSTEM LAB
          </div>
          <h1>Terms &amp; Conditions</h1>
          <p>
            Terms for using the eMobility System Lab website and submitting
            service enquiries.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-copy">
          <h2>Website information</h2>
          <p>
            Information on this website is general in nature and is intended to
            help visitors understand the services offered. Final product
            selection, pricing, installation scope, timelines and technical
            feasibility are confirmed separately after requirement and site
            assessment.
          </p>
          <h2>Enquiries and quotations</h2>
          <p>
            Submitting an enquiry does not constitute an order, confirmed
            booking, quotation acceptance or service contract. Any quotation or
            proposal will be subject to its own scope, terms and validity.
          </p>
          <h2>Technical suitability</h2>
          <p>
            Solar system and EV charger suitability depends on property
            conditions, electrical infrastructure, equipment compatibility,
            applicable standards and other site-specific factors. A technical
            assessment may be required before installation.
          </p>
          <h2>Third-party links and images</h2>
          <p>
            This website may contain links to third-party websites and
            illustrative photographs. We are not responsible for the content or
            policies of external websites. Illustrative images are not
            necessarily photographs of completed company projects.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about these terms, please use the enquiry form on our
            Contact page.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}