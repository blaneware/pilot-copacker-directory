import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { getFacility } from "@/lib/catalog";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "Request a pilot-run intro",
  description: "Ask the directory to review a pilot-run introduction for a small food, beverage, or CPG brand.",
  alternates: { canonical: "/request-intro" },
  ...pageSocial({
    title: "Request a pilot-run intro",
    description: "Ask the directory to review a pilot-run introduction for a small food, beverage, or CPG brand.",
    path: "/request-intro",
  }),
};

type Props = { searchParams: Promise<{ facility?: string }> };

export default async function RequestIntroPage({ searchParams }: Props) {
  const { facility: slug } = await searchParams;
  const facility = slug ? getFacility(slug) : undefined;
  return (
    <section className="page-hero wrap" style={{ paddingBottom: 48 }}>
      <p className="eyebrow">For founders</p>
      <h1>Request a pilot-run intro</h1>
      <p className="lede">
        Share the product, the first-run quantity, and any facility you already have in mind. The
        request is stored for the directory operator. It is not sent to the co-packer automatically.
      </p>
      <InquiryForm kind="pilot-intro" facilitySlug={facility?.slug} facilityName={facility?.name} />
    </section>
  );
}
