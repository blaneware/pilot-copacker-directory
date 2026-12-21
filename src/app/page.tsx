import type { Metadata } from "next";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { ShopifyModule } from "@/components/ShopifyModule";
import { getFacilities, getSite } from "@/lib/catalog";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const site = getSite();
  const facilities = getFacilities();
  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow">Food, beverage, and CPG</p>
        <h1>Find a US co-packer that will run a small batch.</h1>
        <p className="lede">
          {site.tagline}. Search by state, format, published minimum, and certification. If a facility
          has not published a unit minimum, the listing says Contact for MOQ.
        </p>
      </section>
      <div className="wrap">
        <DirectoryExplorer facilities={facilities} />
        <div className="shopify-home">
          <ShopifyModule variant="home" />
        </div>
      </div>
    </>
  );
}
