import type { Metadata } from "next";
import { siteUrl } from "./catalog";

const OG_IMAGE_ALT =
  "Pilot Run directory of US food and beverage co-packers for small-batch and pilot production";

export function pageSocial({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const base = siteUrl();
  const url = path === "/" ? base : `${base}${path}`;
  const image = `${base}/og-image.png`;

  return {
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
