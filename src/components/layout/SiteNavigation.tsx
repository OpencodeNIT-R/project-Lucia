import type { SiteRoute } from "@/config/routes";
import { RouteLink } from "@/components/layout/RouteLink";

export function SiteNavigation({
  label,
  links,
}: {
  label: string;
  links: readonly SiteRoute[];
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-2 gap-y-3">
        {links.map((route) => (
          <li key={route.href}>
            <RouteLink route={route} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
