"use client";

import { SiteShell } from "@/components/site/site-shell";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> ERROR
          </div>
          <h1>
            Something went <em>wrong.</em>
          </h1>
          <p>Please try reloading the page or contact +91 88825 37368.</p>
          <button type="button" className="btn btn-green" onClick={reset}>
            Try again <span>↗</span>
          </button>
        </div>
      </section>
    </SiteShell>
  );
}