import Link from "next/link";
import { SiteBrand } from "@/components/site-brand";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <SiteBrand />

        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#how-it-works">How it works</Link>
          <Link href="#for-organisers">For organisers</Link>
          <Link href="#for-retailers">For retailers</Link>
          <Link href="#for-designers">For designers</Link>
        </nav>

        <div className="header-actions">
          <Link className="login-link" href="/login">
            Log in
          </Link>
          <ButtonLink href="/signup" size="small">
            Sign up
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
