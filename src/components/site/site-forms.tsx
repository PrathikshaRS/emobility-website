"use client";

import * as React from "react";

type SubmitState = {
  loading: boolean;
  message: string;
  isError: boolean;
};

const INITIAL_STATE: SubmitState = {
  loading: false,
  message: "",
  isError: false,
};

async function postJson(
  url: string,
  formElement: HTMLFormElement,
  extra?: Record<string, string>
) {
  const fd = new FormData(formElement);
  const payload: Record<string, string> = {};
  fd.forEach((value, key) => {
    payload[key] = typeof value === "string" ? value : "";
  });
  if (extra) {
    Object.assign(payload, extra);
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
}

export function SiteVisitForm() {
  const [state, setState] = React.useState<SubmitState>(INITIAL_STATE);
  const today = React.useMemo(() => new Date().toISOString().split("T")[0], []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setState({ loading: true, message: "", isError: false });

    try {
      await postJson("/api/site-visits", formEl);
      formEl.reset();
      setState({
        loading: false,
        message:
          "Thank you. Your site visit request has been received. Our team will call to confirm the date and time.",
        isError: false,
      });
    } catch (err) {
      setState({
        loading: false,
        message: err instanceof Error ? err.message : "Unable to submit.",
        isError: true,
      });
    }
  }

  return (
    <form className="tool-card booking-form" id="visitForm" onSubmit={handleSubmit}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hp-field"
        aria-hidden="true"
      />
      <div className="booking-fields">
        <label className="tool-label">
          Full name *
          <input name="full_name" required maxLength={120} placeholder="Your name" />
        </label>
        <label className="tool-label">
          Mobile number *
          <input
            name="phone"
            required
            maxLength={30}
            inputMode="tel"
            placeholder="10-digit mobile number"
          />
        </label>
        <label className="tool-label">
          City *
          <input
            name="location"
            required
            maxLength={140}
            defaultValue="Gwalior"
            placeholder="Your city"
          />
        </label>
        <label className="tool-label">
          Visit for *
          <select name="visit_service" required>
            <option value="Solar site inspection">Solar site inspection</option>
            <option value="EV charger site inspection">
              EV charger site inspection
            </option>
            <option value="Solar and EV charger">Solar and EV charger</option>
          </select>
        </label>
        <label className="tool-label">
          Preferred date *
          <input
            name="preferred_date"
            type="date"
            required
            id="visitDate"
            min={today}
          />
        </label>
        <label className="tool-label">
          Preferred time *
          <select name="preferred_time" required>
            <option value="Morning (10 AM–1 PM)">Morning (10 AM–1 PM)</option>
            <option value="Afternoon (1 PM–4 PM)">Afternoon (1 PM–4 PM)</option>
            <option value="Evening (4 PM–6 PM)">Evening (4 PM–6 PM)</option>
          </select>
        </label>
        <label className="tool-label field-wide">
          Site address *
          <textarea
            name="installation_address"
            required
            maxLength={300}
            rows={3}
            placeholder="Area, street, landmark"
          />
        </label>
        <label className="tool-label field-wide">
          Additional details
          <textarea
            name="message"
            maxLength={1000}
            rows={3}
            placeholder="Property type, rooftop details, vehicle model or other notes"
          />
        </label>
      </div>
      <button
        className="btn btn-green tool-action"
        id="visitSubmit"
        type="submit"
        disabled={state.loading}
      >
        {state.loading ? "Submitting..." : "Request a site visit ↗"}
      </button>
      <p
        className={`booking-status${state.isError ? " is-error" : ""}`}
        id="visitStatus"
        role="status"
        aria-live="polite"
      >
        {state.message}
      </p>
      <small className="privacy-note">
        Your details will only be used to respond to this request.
      </small>
    </form>
  );
}

export function CareersSectionAndForm() {
  const [selectedRole, setSelectedRole] = React.useState("");
  const [state, setState] = React.useState<SubmitState>(INITIAL_STATE);
  const positionRef = React.useRef<HTMLSelectElement | null>(null);

  const roles = [
    {
      dept: "FIELD OPERATIONS",
      title: "Solar Installation Technician",
      desc: "Support rooftop solar installation, basic electrical work, site preparation and maintenance activities.",
      meta: "Gwalior · Field role",
      cta: "Apply now ↗",
    },
    {
      dept: "EV INFRASTRUCTURE",
      title: "EV Charger Installation Technician",
      desc: "Assist with AC EV charger site visits, installation coordination, wiring and commissioning support.",
      meta: "Gwalior · Field role",
      cta: "Apply now ↗",
    },
    {
      dept: "GROWTH & OUTREACH",
      title: "Sales & Marketing Executive",
      desc: "Generate enquiries, connect with customers, coordinate follow-ups and support local marketing.",
      meta: "Gwalior · Flexible role",
      cta: "Apply now ↗",
    },
    {
      dept: "TECHNICAL SUPPORT",
      title: "Field Service Engineer",
      desc: "Help with customer site assessments, troubleshooting coordination and service documentation.",
      meta: "Gwalior · Field role",
      cta: "Apply now ↗",
    },
    {
      dept: "BUSINESS DEVELOPMENT",
      title: "Business Development Executive",
      desc: "Build local customer relationships and develop solar and EV charging business opportunities.",
      meta: "Gwalior · Customer-facing",
      cta: "Apply now ↗",
    },
  ];

  function handleSelectRole(roleTitle: string) {
    setSelectedRole(roleTitle);
    const applySection = document.getElementById("apply");
    applySection?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => positionRef.current?.focus({ preventScroll: true }), 250);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setState({ loading: true, message: "", isError: false });

    try {
      await postJson("/api/careers", formEl);
      formEl.reset();
      setSelectedRole("");
      setState({
        loading: false,
        message: "Thank you. Your application has been received.",
        isError: false,
      });
    } catch (err) {
      setState({
        loading: false,
        message: err instanceof Error ? err.message : "Unable to submit.",
        isError: true,
      });
    }
  }

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> CURRENT OPPORTUNITIES
              </div>
              <h2>
                Find your <em>next role.</em>
              </h2>
            </div>
            <p>
              We are building a local team to support clean-energy projects and
              customer requirements across Gwalior. Select a role below to apply.
            </p>
          </div>
          <div className="career-grid">
            {roles.map((role) => (
              <article className="career-card" key={role.title}>
                <span>{role.dept}</span>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <small>{role.meta}</small>
                <a
                  href="#apply"
                  data-role={role.title}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectRole(role.title);
                  }}
                >
                  {role.cta}
                </a>
              </article>
            ))}
            <article className="career-card career-card-note">
              <span>DON&apos;T SEE YOUR ROLE?</span>
              <h3>Introduce yourself</h3>
              <p>
                Tell us about your skills and the kind of opportunity you are
                looking for.
              </p>
              <small>Gwalior and nearby areas</small>
              <a
                href="#apply"
                data-role="Other"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectRole("Other");
                }}
              >
                Send your profile ↗
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section pale-section" id="apply">
        <div className="container application-layout">
          <div>
            <div className="eyebrow">
              <i /> JOIN OUR TEAM
            </div>
            <h2>
              Apply in <em>a few steps.</em>
            </h2>
            <p className="muted-copy">
              Share your details and the role you are interested in. Our team will
              review your application and contact shortlisted candidates.
            </p>
            <div className="application-points">
              <p>✓ Simple online application</p>
              <p>✓ Opportunities focused on Gwalior</p>
              <p>✓ No application fee</p>
            </div>
          </div>

          <form className="contact-form" id="careerForm" onSubmit={handleSubmit}>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hp-field"
              aria-hidden="true"
            />
            <div className="form-heading">
              <span>JOB APPLICATION</span>
              <span>Gwalior · MP</span>
            </div>
            <h3>Candidate details</h3>

            <div className="form-grid">
              <label className="field">
                Full name <b>*</b>
                <input
                  name="full_name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Your full name"
                />
              </label>
              <label className="field">
                Mobile number <b>*</b>
                <input
                  name="phone"
                  required
                  maxLength={30}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91"
                />
              </label>
              <label className="field field-wide">
                Email address <b>*</b>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={180}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="field">
                City <b>*</b>
                <input
                  name="city"
                  required
                  maxLength={100}
                  defaultValue="Gwalior"
                  placeholder="Your city"
                />
              </label>
              <label className="field">
                Position applying for <b>*</b>
                <select
                  ref={positionRef}
                  name="position"
                  id="careerPosition"
                  required
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                >
                  <option value="">Select a role</option>
                  <option>Solar Installation Technician</option>
                  <option>EV Charger Installation Technician</option>
                  <option>Sales &amp; Marketing Executive</option>
                  <option>Field Service Engineer</option>
                  <option>Business Development Executive</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="field field-wide">
                Experience
                <input
                  name="experience"
                  maxLength={80}
                  placeholder="e.g. Fresher / 2 years"
                />
              </label>
              <label className="field field-wide">
                Resume link (optional)
                <input
                  name="resume_link"
                  type="url"
                  maxLength={500}
                  placeholder="Paste a Google Drive or other HTTPS resume link"
                />
              </label>
              <label className="field field-wide">
                Short introduction
                <textarea
                  name="message"
                  maxLength={1200}
                  placeholder="Tell us about your skills, qualification and availability"
                />
              </label>
            </div>

            <button
              className="btn btn-green submit-btn"
              type="submit"
              id="careerSubmit"
              disabled={state.loading}
            >
              {state.loading ? (
                "Submitting..."
              ) : (
                <>
                  Submit application <span>↗</span>
                </>
              )}
            </button>
            <p
              className={`form-status${state.isError ? " is-error" : ""}`}
              id="careerStatus"
              role="status"
              aria-live="polite"
            >
              {state.message}
            </p>
            <p className="privacy-note">
              By submitting, you agree that we may contact you about this
              application.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

export function PartnershipForm() {
  const [state, setState] = React.useState<SubmitState>(INITIAL_STATE);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setState({ loading: true, message: "", isError: false });

    try {
      await postJson("/api/enquiries", formEl, { kind: "partnership" });
      formEl.reset();
      setState({
        loading: false,
        message:
          "Thank you. Your partnership enquiry has been received. Our team will contact you to discuss the proposal.",
        isError: false,
      });
    } catch (err) {
      setState({
        loading: false,
        message: err instanceof Error ? err.message : "Unable to submit.",
        isError: true,
      });
    }
  }

  return (
    <form
      className="enquiry-form contact-form"
      id="leadForm"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hp-field"
        aria-hidden="true"
      />
      <div className="form-heading">
        <span>BUSINESS COLLABORATION</span>
        <span>LET&apos;S CONNECT</span>
      </div>
      <h3>Become a partner.</h3>
      <input type="hidden" name="service" value="Business Partnership" />
      <div className="form-grid">
        <label className="field">
          Company / Business name <b>*</b>
          <input
            name="company_name"
            required
            maxLength={160}
            placeholder="Your company name"
          />
        </label>
        <label className="field">
          Contact person <b>*</b>
          <input
            name="full_name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your full name"
          />
        </label>
        <label className="field">
          Mobile number <b>*</b>
          <input
            name="phone"
            required
            maxLength={30}
            autoComplete="tel"
            inputMode="tel"
            placeholder="Your contact number"
          />
        </label>
        <label className="field">
          Business email
          <input
            name="email"
            type="email"
            maxLength={180}
            autoComplete="email"
            placeholder="name@company.com"
          />
        </label>
        <label className="field">
          City / operating area <b>*</b>
          <input
            name="location"
            required
            maxLength={140}
            placeholder="e.g. Gwalior"
          />
        </label>
        <label className="field">
          Partnership interest <b>*</b>
          <select name="partnership_type" required>
            <option value="">Choose collaboration type</option>
            <option>Solar dealership / distribution</option>
            <option>EV charger dealership / distribution</option>
            <option>Installation / electrical contracting</option>
            <option>Lead referral / channel partner</option>
            <option>Corporate / fleet / property collaboration</option>
            <option>Technology / service partner</option>
            <option>Other business collaboration</option>
          </select>
        </label>
        <label className="field field-wide">
          Tell us about your business and proposal
          <textarea
            name="message"
            rows={4}
            maxLength={1200}
            placeholder="Your products or services, experience, locations covered and how you would like to collaborate..."
          />
        </label>
      </div>
      <button
        className="btn btn-green submit-btn"
        id="sendBtn"
        type="submit"
        disabled={state.loading}
      >
        {state.loading ? (
          "Submitting..."
        ) : (
          <>
            Submit partnership enquiry <span>↗</span>
          </>
        )}
      </button>
      <p
        className={`form-status${state.isError ? " is-error" : ""}`}
        id="formStatus"
        role="status"
        aria-live="polite"
      >
        {state.message}
      </p>
      <small className="privacy-note">
        Submitting this form is an expression of interest, not a confirmed
        agreement. Our team will contact you to discuss the proposal.
      </small>
    </form>
  );
}

const STANDARD_SERVICES = [
  "Solar Installation",
  "Solar Savings Estimate",
  "Solar Maintenance & Repair",
  "EV Charger Installation",
  "Installation Consultation",
];

export function ProjectEnquiryForm({
  initialService = "",
}: {
  initialService?: string;
}) {
  const [service, setService] = React.useState(initialService);
  const [state, setState] = React.useState<SubmitState>(INITIAL_STATE);

  const hasCustomInitialService =
    Boolean(initialService) && !STANDARD_SERVICES.includes(initialService);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setState({ loading: true, message: "", isError: false });

    try {
      await postJson("/api/enquiries", formEl, { kind: "contact" });
      formEl.reset();
      setService(initialService);
      setState({
        loading: false,
        message:
          "Thank you. Your enquiry has been received. Our team will follow up shortly.",
        isError: false,
      });
    } catch (err) {
      setState({
        loading: false,
        message: err instanceof Error ? err.message : "Unable to submit.",
        isError: true,
      });
    }
  }

  return (
    <form
      className="enquiry-form contact-form"
      id="leadForm"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hp-field"
        aria-hidden="true"
      />
      <div className="form-heading">
        <span>PROJECT ENQUIRY</span>
        <span>LET&apos;S CONNECT</span>
      </div>
      <h3>Request a free consultation.</h3>
      <div className="form-grid">
        <label className="field">
          Full name <b>*</b>
          <input
            name="full_name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your full name"
          />
        </label>
        <label className="field">
          Mobile number <b>*</b>
          <input
            name="phone"
            required
            maxLength={30}
            autoComplete="tel"
            inputMode="tel"
            placeholder="Your contact number"
          />
        </label>
        <label className="field">
          City <b>*</b>
          <input
            name="location"
            required
            maxLength={140}
            placeholder="e.g. Gwalior"
          />
        </label>
        <label className="field">
          Service required <b>*</b>
          <select
            name="service"
            id="serviceSelect"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">Choose a service</option>
            {STANDARD_SERVICES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
            {hasCustomInitialService && (
              <option value={initialService}>{initialService}</option>
            )}
          </select>
        </label>
        <label className="field">
          Property type
          <select name="property_type">
            <option value="">Select property type</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Industrial</option>
          </select>
        </label>
        <label className="field">
          Solar capacity required
          <input
            name="solar_capacity"
            placeholder="e.g. 3 kW, 5 kW, not sure"
          />
        </label>
        <label className="field">
          EV charger type
          <select name="charger_type">
            <option value="">Select if applicable</option>
            <option>3.3 kW AC</option>
            <option>7.4 kW AC</option>
            <option>11 kW AC</option>
            <option>22 kW AC</option>
            <option>Need guidance</option>
          </select>
        </label>
        <label className="field field-wide">
          Installation address
          <input
            name="installation_address"
            maxLength={300}
            placeholder="Area, street or site address"
          />
        </label>
        <label className="field field-wide">
          Additional requirements
          <textarea
            name="message"
            rows={4}
            maxLength={1200}
            placeholder="Tell us about your site, electricity bill, existing system or EV model..."
          />
        </label>
      </div>
      <button
        className="btn btn-green submit-btn"
        id="sendBtn"
        type="submit"
        disabled={state.loading}
      >
        {state.loading ? (
          "Submitting..."
        ) : (
          <>
            Submit enquiry <span>↗</span>
          </>
        )}
      </button>
      <p
        className={`form-status${state.isError ? " is-error" : ""}`}
        id="formStatus"
        role="status"
        aria-live="polite"
      >
        {state.message}
      </p>
      <small className="privacy-note">
        Your information will only be used to respond to this enquiry.
      </small>
    </form>
  );
}