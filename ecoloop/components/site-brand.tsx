import Link from "next/link";

export function SiteBrand() {
  return (
    <Link className="brand" href="/" aria-label="ecoloop home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M19.5 8.5A8 8 0 0 0 5 6.2L3.8 8M3.8 8V4.7M3.8 8h3.4M4.5 15.5A8 8 0 0 0 19 17.8l1.2-1.8m0 0v3.3m0-3.3h-3.4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </span>
      <span>ecoloop</span>
    </Link>
  );
}
