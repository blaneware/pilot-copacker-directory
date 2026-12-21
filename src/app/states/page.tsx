import type { Metadata } from "next";
import Link from "next/link";
import { listedStates } from "@/lib/catalog";
import { STATE_NAMES } from "@/lib/labels";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "Co-packers by state",
  description: "Browse small-batch and pilot-run US co-packers and food innovation centers by state.",
  alternates: { canonical: "/states" },
  ...pageSocial({
    title: "Co-packers by state",
    description: "Browse small-batch and pilot-run US co-packers and food innovation centers by state.",
    path: "/states",
  }),
};

export default function StatesPage() {
  const states = listedStates();
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Locations</p>
        <h1>Co-packers by state</h1>
        <p className="lede">Only states with a verified listing in the current data file are shown.</p>
      </section>
      <div className="wrap browse-grid">
        {states.map((state) => (
          <Link key={state.code} href={`/states/${state.slug}`}>
            {STATE_NAMES[state.code]}
            <span>
              {state.count} {state.count === 1 ? "facility" : "facilities"}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
