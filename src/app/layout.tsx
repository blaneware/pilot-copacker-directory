import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSite, siteUrl } from "@/lib/catalog";
import { pageSocial } from "@/lib/social";
import "./globals.css";

const site = getSite();
const defaultTitle = `${site.name} · Small-batch US co-packers`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: defaultTitle,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  ...pageSocial({
    title: defaultTitle,
    description: site.description,
    path: "/",
  }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="impact-site-verification"
          {...({ value: "764922c0-9631-4ae1-9822-54d9e250a882" } as Record<string, string>)}
        />
      </head>
      <body>
        <a className="honeypot" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
