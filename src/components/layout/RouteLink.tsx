"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SiteRoute } from "@/config/routes";

const linkClassName =
  "rounded px-2 py-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:font-semibold aria-[current=page]:underline";

export function RouteLink({
  route,
  label,
  className,
}: {
  route: SiteRoute;
  label?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const cls = className ?? linkClassName;
  const text = label ?? route.label;

  if (route.external) {
    return <a className={cls} href={route.href}>{text}</a>;
  }

  return (
    <Link
      aria-current={pathname === route.href ? "page" : undefined}
      className={cls}
      href={route.href}
    >
      {text}
    </Link>
  );
}
