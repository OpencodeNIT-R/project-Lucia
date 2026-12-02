import Link from "next/link";
import { navigation } from "@/config/sections";
import { event } from "@/content/event";
import { RegistrationLink } from "@/components/ui/registration-link";

export function SiteHeader() {
  return (
    <header className="site-header page-width">
      {/* Text wordmark until an approved logo is supplied. */}
      <Link className="wordmark" href="/" aria-label={`${event.name} home`}>{event.name}</Link>
      <nav aria-label="Main navigation">
        <ul className="link-list">
          {navigation.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
        </ul>
      </nav>
      <RegistrationLink />
    </header>
  );
}
