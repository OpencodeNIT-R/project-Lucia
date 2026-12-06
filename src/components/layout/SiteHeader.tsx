import { RouteLink } from "@/components/layout/RouteLink";
import { SiteNavigation } from "@/components/layout/SiteNavigation";
import { headerRoutes, routes } from "@/config/routes";

export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center gap-4 border-b px-4 py-4">
      <RouteLink route={routes.home} />
      <SiteNavigation label="Main" links={headerRoutes} />
    </header>
  );
}
