import Link from "next/link";
import { getSite } from "@/lib/catalog";

export function SiteFooter() {
  const site = getSite();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{site.name}</strong>
          <p>
            A public directory for founders looking for US co-packers and food innovation centers that
            publish small-batch or pilot-run production. Minimums change. Confirm every figure with the
            facility.
          </p>
        </div>
        <div>
          <Link href="/methodology">Verification notes</Link>
          <Link href="/regions">Browse by region</Link>
          <Link href="/moq">Browse by MOQ</Link>
          <Link href="/certifications">Browse by certification</Link>
          <Link href="/list-your-facility">List your facility</Link>
          <a href="mailto:bwareracing@gmail.com?subject=Pilot%20Run%20Featured%20Listing">
            Get Featured / Partner With Us
          </a>
        </div>
        <p className="fine">
          Data file updated {site.dataUpdated}. Listings are compiled from public facility pages and
          cited sources. This site does not place orders or guarantee capacity.
        </p>
        <p className="fine">
          Disclosure: Pilot Run may earn a commission from partner links such as Shopify, at no extra
          cost to you.
        </p>
      </div>
    </footer>
  );
}
