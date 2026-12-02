import { SiteShell } from "@/components/site/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow on-dark">
            <i /> 404
          </div>
          <h1>
            Page not <em>found.</em>
          </h1>
          <p>
            The page you are looking for does not exist or may have moved.
          </p>
          <a className="btn btn-green" href="/">
            Back to Home <span>↗</span>
          </a>
        </div>
      </section>
    </SiteShell>
  );
}