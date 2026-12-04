export type SiteRoute = {
  label: string;
  href: string;
  external: boolean;
  header: boolean;
};

export const routes = {
  home: { label: "Home", href: "/", external: false, header: false },
  about: { label: "About", href: "/about", external: false, header: true },
  tracks: { label: "Tracks", href: "/tracks", external: false, header: true },
  prizes: { label: "Prizes", href: "/prizes", external: false, header: true },
  schedule: { label: "Schedule", href: "/schedule", external: false, header: false },
  sponsors: { label: "Sponsors", href: "/sponsors", external: false, header: false },
  team: { label: "Team", href: "/team", external: false, header: false },
  faq: { label: "FAQ", href: "/faq", external: false, header: true },
  register: { label: "Register", href: "/register", external: false, header: true },
} as const satisfies Record<string, SiteRoute>;

export const footerRoutes: readonly SiteRoute[] = Object.values(routes);
export const headerRoutes = footerRoutes.filter((route) => route.header);
