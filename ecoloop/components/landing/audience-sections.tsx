import Link from "next/link";

const audiences = [
  {
    id: "for-organisers",
    icon: "↗",
    title: "For Event Organisers",
    description:
      "Find clothing for community events, borrow what you need, and help each piece keep moving.",
    link: "Explore event organising",
  },
  {
    id: "for-retailers",
    icon: "◇",
    title: "For Retailers",
    description:
      "Give unsold and out-of-season inventory a useful next chapter by sharing it with local events.",
    link: "Become a retail partner",
  },
  {
    id: "for-designers",
    icon: "✳",
    title: "For Designers",
    description:
      "Discover damaged returns and recover materials for new ideas, one creative reuse at a time.",
    link: "Discover creative reuse",
  },
];

export function AudienceSections() {
  return (
    <>
      <section
        className="section"
        aria-labelledby="audiences-title"
        id="about"
      >
        <div className="page-width">
          <div className="section-heading">
            <span className="eyebrow">One ecosystem, three perspectives</span>
            <h2 id="audiences-title">There’s a place for you in the loop.</h2>
            <p>
              Whether you have clothing to share, an event to outfit, or
              materials to reimagine, ecoloop connects you to the next step.
            </p>
          </div>
          <div className="audience-grid">
            {audiences.map((audience) => (
              <article
                className="audience-card"
                id={audience.id}
                key={audience.id}
              >
                <span className="audience-icon" aria-hidden="true">
                  {audience.icon}
                </span>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
                <Link className="text-link" href="/signup">
                  {audience.link} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="about-strip" aria-label="About ecoloop">
        <div className="page-width about-inner">
          <h2>Make room for a more circular way to share fashion.</h2>
          <p>
            ecoloop connects retailers, event organisers, and designers to
            reduce waste and make more from the clothes we already have.
          </p>
        </div>
      </section>
    </>
  );
}
