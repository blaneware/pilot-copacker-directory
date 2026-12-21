import { getSite } from "@/lib/catalog";

type Props = {
  variant?: "home" | "facility";
};

export function ShopifyModule({ variant = "home" }: Props) {
  const { shopify } = getSite();
  const isFacility = variant === "facility";

  return (
    <aside className={`shopify-module${isFacility ? " shopify-module-compact" : ""}`}>
      <p className="eyebrow">Shopify partner</p>
      <h2>
        {isFacility
          ? "Selling your pilot run online? Launch your store on Shopify"
          : "Ready to Sell Your First Run?"}
      </h2>
      <p>
        {isFacility
          ? "After this co-packer finishes a small batch, a direct-to-consumer storefront is the usual next step for samples, first orders, and wholesale inquiries."
          : "You found a pilot-run co-packer. Launch a clean direct-to-consumer storefront so small-batch CPG and food founders can sell that first production run online."}
      </p>
      <a
        className="button"
        href={shopify.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
      >
        {shopify.label}
      </a>
      <p className="fine">{shopify.disclosure}</p>
    </aside>
  );
}
