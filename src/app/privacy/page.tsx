import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | eMobility System Lab",
  description:
    "How eMobility System Lab handles information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> eMOBILITY SYSTEM LAB
          </div>
          <h1>Privacy Policy</h1>
          <p>
            How eMobility System Lab handles information submitted through this
            website.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-copy">
          <h2>Information you provide</h2>
          <p>
            When you submit an enquiry, we may collect your name, mobile number,
            city, service interest, property type, project details and any
            message you choose to provide.
          </p>
          <h2>How information is used</h2>
          <p>
            We use enquiry information to understand your requirements, respond
            to your request, discuss relevant services and maintain records of
            customer communication.
          </p>
          <h2>Sharing and security</h2>
          <p>
            We do not publish enquiry details. Information may be processed by
            the website hosting and database providers required to operate this
            website. Reasonable safeguards are used, but no internet
            transmission or storage method can be guaranteed to be completely
            secure.
          </p>
          <h2>Your choices</h2>
          <p>
            You may contact us to request correction or deletion of information
            you have submitted, subject to applicable legal and operational
            requirements. To make a privacy-related request or ask a question
            about this policy, contact eMobility System Lab by phone or WhatsApp
            at +91 88825 37368, or write to us at Ganesh Colony, Gwalior, Madhya
            Pradesh 474003, India.
          </p>
          <h2>Updates</h2>
          <p>
            This policy may be updated as our website and services evolve.
            Please review this page periodically.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}