const steps = [
  {
    number: "01",
    title: "Borrow clothing for events",
    description:
      "Event organisers find available pieces from retailers for community events.",
  },
  {
    number: "02",
    title: "Reduce fashion waste",
    description:
      "Unsold and out-of-season clothing gets used instead of sitting unworn.",
  },
  {
    number: "03",
    title: "Enable creative reuse",
    description:
      "Independent designers can give damaged returns a new life through upcycling.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      className="section section--white"
      id="how-it-works"
      aria-labelledby="how-it-works-title"
    >
      <div className="page-width">
        <div className="section-heading">
          <span className="eyebrow">How it works</span>
          <h2 id="how-it-works-title">A simple loop with a lasting impact.</h2>
          <p>
            ecoloop brings the right people together to keep clothing in use
            and create more value from what already exists.
          </p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
