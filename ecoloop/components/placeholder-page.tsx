import { SiteBrand } from "@/components/site-brand";
import { ButtonLink } from "@/components/ui/button-link";

type PlaceholderPageProps = {
  title: string;
  description: string;
};

export function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <main className="placeholder-page">
      <section className="placeholder-card" aria-labelledby="placeholder-title">
        <SiteBrand />
        <h1 id="placeholder-title">{title}</h1>
        <p>{description}</p>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </section>
    </main>
  );
}
