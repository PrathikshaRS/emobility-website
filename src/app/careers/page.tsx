import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { CareersSectionAndForm } from "@/components/site/site-forms";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers & Jobs in Gwalior | eMobility System Lab",
  description:
    "Explore career opportunities with eMobility System Lab in Gwalior. Apply for solar, EV charger, field service and business roles.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <SiteShell>
      <section className="page-hero careers-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> CAREERS AT eMOBILITY SYSTEM LAB
          </div>
          <h1>
            Build the future <em>with clean energy.</em>
          </h1>
          <p>
            Explore opportunities in solar energy, EV charging and customer
            solutions. We welcome applications from motivated candidates in
            Gwalior and nearby areas.
          </p>
          <a className="btn btn-green" href="#apply">
            Apply for an opportunity <span>↓</span>
          </a>
        </div>
      </section>

      <CareersSectionAndForm />
    </SiteShell>
  );
}