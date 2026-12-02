import { ButtonLink } from "@/components/ui/button-link";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-width hero-inner">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            A new life for fashion
          </span>
          <h1 id="hero-title">
            ecoloop — A <span>Circular Ecosystem</span> for Fashion
          </h1>
          <p className="hero-copy">
            Connecting retailers, event organisers, and designers to give
            unsold fashion a second life.
          </p>
          <div className="hero-actions">
            <ButtonLink href="/signup">
              Sign up <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink href="/login" variant="secondary">
              Log in
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="secondary">
              Learn more
            </ButtonLink>
          </div>
          <p className="hero-note">
            One shared loop. More possibilities for every garment.
          </p>
        </div>

        <div
          className="loop-visual"
          role="img"
          aria-label="Retailers, community events, and designers connected in a circular fashion ecosystem"
        >
          <div className="loop-orbit" aria-hidden="true">
            ↻
          </div>
          <div className="visual-card visual-card--retailers">
            <span className="visual-card-icon" aria-hidden="true">
              ◇
            </span>
            <div>
              <strong>Retailers</strong>
              <span>Share available stock</span>
            </div>
          </div>
          <div className="visual-card visual-card--events">
            <span className="visual-card-icon" aria-hidden="true">
              ♧
            </span>
            <div>
              <strong>Community events</strong>
              <span>Borrow for a moment</span>
            </div>
          </div>
          <div className="visual-card visual-card--designers">
            <span className="visual-card-icon" aria-hidden="true">
              ✳
            </span>
            <div>
              <strong>Designers</strong>
              <span>Make something new</span>
            </div>
          </div>
          <span className="visual-label">fashion, in a better cycle</span>
        </div>
      </div>
    </section>
  );
}
