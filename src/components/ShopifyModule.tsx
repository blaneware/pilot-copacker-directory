import { getSite } from "@/lib/catalog";

export function ShopifyModule() {
  const { shopify } = getSite();
  return (
    <aside className="shopify-module">
      <p className="eyebrow">After the first run</p>
      <h2>{shopify.label}</h2>
      <p>
        Once a pilot batch is real, most brands still need a storefront for samples, wholesale
        inquiries, and the first direct orders.
      </p>
      <a className="button" href={shopify.url} rel="sponsored noopener noreferrer" target="_blank">
        Open Shopify
      </a>
      <p className="fine">{shopify.disclosure}</p>
    </aside>
  );
}
