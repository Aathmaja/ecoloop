import Link from "next/link";
import { SiteBrand } from "@/components/site-brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-main">
          <div>
            <SiteBrand />
            <p className="footer-brand-copy">
              Giving unsold and damaged clothing a new purpose through local
              collaboration.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="#about">About</Link>
            <Link href="/policies">Policies</Link>
            <Link href="/contact">Contact</Link>
            <Link href="#for-retailers">Partner retailers</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© ecoloop</span>
          <span>A little less waste, a lot more possibility.</span>
        </div>
      </div>
    </footer>
  );
}
