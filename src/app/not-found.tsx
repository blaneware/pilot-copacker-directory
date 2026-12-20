import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero wrap">
      <p className="eyebrow">Not found</p>
      <h1>That page is not in the directory.</h1>
      <p className="lede">
        <Link href="/">Return to the co-packer directory</Link>
      </p>
    </section>
  );
}
