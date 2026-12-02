/**
 * Closing spread: services and collaborative process.
 * The mobile recto keeps canonical ids; its desktop duplicate uses idSuffix.
 */
const services = [
  {
    title: "Websites & Prototypes",
    description: "Responsive websites and working prototypes to introduce a business, present a product, or test an idea before investing in a larger solution.",
    audience: "For business owners, founders, and new product ideas."
  },
  {
    title: "Business Tools & Dashboards",
    description: "Custom web tools to organize information, manage records, monitor business activity, and reduce repetitive manual work.",
    audience: "For small businesses and operational teams."
  },
  {
    title: "Offline-Capable Web Apps",
    description: "Web applications designed to keep selected features and information available when internet connectivity is limited.",
    audience: "For mobile users and businesses with unreliable internet access."
  }
];

const steps = [
  {
    label: "UNDERSTAND",
    title: "Understand",
    description: "We discuss your idea, intended users, and the problem you want to solve.",
    detail: "A conversation, sketch, or example is enough to start."
  },
  {
    label: "DEFINE",
    title: "Define",
    description: "Together, we agree on the essential features and a realistic scope.",
    detail: "We focus on a useful first version."
  },
  {
    label: "BUILD",
    title: "Build",
    description: "I develop a working website or application around the agreed requirements.",
    detail: "Usability and functionality guide the implementation."
  },
  {
    label: "REVIEW",
    title: "Review",
    description: "You try the product, share feedback, and we refine the experience.",
    detail: "We test important workflows and address issues."
  },
  {
    label: "DELIVER",
    title: "Deliver",
    description: "I prepare the agreed version for launch and provide usage guidance.",
    detail: "We clarify the handover and any next steps."
  }
];

export default function ColophonContent({
  folio,
  idSuffix = "",
}: Readonly<{ folio: string; idSuffix?: string }>) {
  return (
    <div className="book-colophon">
      <div className="page-content">
        <p className="book-lede">Colophon · Monograph Vol. 01</p>
        <h2 id={`book-heading-colophon${idSuffix}`} className="book-page-title" tabIndex={-1}>
          Working Together.
        </h2>
        <section className="book-block" aria-labelledby={`services-heading${idSuffix}`}>
          <h3 className="book-block-title" id={`services-heading${idSuffix}`} tabIndex={-1}>
            What I Can Build for You
          </h3>
          <div className="capabilities-grid">
            {services.map((service, index) => (
              <article className="capability-card" key={service.title}>
                <span className="num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h4>{service.title}</h4>
                <p className="cap-desc">{service.description}</p>
                <p className="cap-examples">{service.audience}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="book-block" aria-labelledby={`workflow-heading${idSuffix}`}>
          <h3 className="book-block-title" id={`workflow-heading${idSuffix}`} tabIndex={-1}>
            How We Work Together
          </h3>
          <div className="process-track">
            {steps.map((step, index) => (
              <div className="process-step" key={step.title}>
                <div className="step-num">{String(index + 1).padStart(2, "0")} / {step.label}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
                <p className="step-detail">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <span className="folio" aria-hidden="true">{folio}</span>
    </div>
  );
}
