import type { Metadata } from "next";
import { SiteNavigation } from "@/components/layout/SiteNavigation";
import { headerRoutes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: siteConfig.name };

export default function HomePage() {
  return (
    <main className="space-y-4 px-4 py-8">
      <h1 className="text-2xl font-semibold">{siteConfig.name}</h1>
      <p>Content coming soon.</p>
      <SiteNavigation label="Explore the site" links={headerRoutes} />
    </main>
  );
}
