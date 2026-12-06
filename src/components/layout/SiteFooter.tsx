import { SiteNavigation } from "@/components/layout/SiteNavigation";
import { footerRoutes } from "@/config/routes";

export function SiteFooter() {
  return (
    <footer className="border-t px-4 py-4">
      <SiteNavigation label="Footer" links={footerRoutes} />
    </footer>
  );
}
