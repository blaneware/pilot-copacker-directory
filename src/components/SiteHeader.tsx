import Link from "next/link";
import { getSite } from "@/lib/catalog";

export function SiteHeader() {
  const site = getSite();
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="wordmark">
          <span className="wordmark-mark">PR</span>
          <span>
            <strong>{site.name}</strong>
            <em>Small-batch co-packer directory</em>
          </span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/">Directory</Link>
          <Link href="/formats">Formats</Link>
          <Link href="/states">States</Link>
          <Link href="/methodology">How listings work</Link>
          <Link href="/list-your-facility">List a facility</Link>
          <Link href="/request-intro" className="nav-cta">
            Request an intro
          </Link>
        </nav>
      </div>
    </header>
  );
}
