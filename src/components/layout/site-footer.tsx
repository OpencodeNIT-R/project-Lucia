import Link from "next/link";
import { contact, event, pendingContent, policyLinks, socialLinks } from "@/content/event";

export function SiteFooter() {
  return (
    <footer className="site-footer page-width">
      <p className="wordmark">{event.name}</p>
      <address>
        {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : pendingContent.contact}
      </address>
      {socialLinks.length ? (
        <nav aria-label="Social links"><ul className="link-list">
          {socialLinks.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
        </ul></nav>
      ) : <p>{pendingContent.socials}</p>}
      <nav aria-label="Policies"><ul className="link-list">
        {policyLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
      </ul></nav>
      <p>{pendingContent.policies}</p>
    </footer>
  );
}
