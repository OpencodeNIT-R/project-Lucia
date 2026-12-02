import { pendingContent, sponsors } from "@/content/event";

export function SponsorsSection() {
  if (!sponsors.length) return <p>{pendingContent.sponsors}</p>;

  return <ul className="content-list">{sponsors.map((sponsor) => (
    <li key={sponsor.id}>
      {sponsor.url ? <a href={sponsor.url}>{sponsor.name}</a> : sponsor.name}
      <p>{sponsor.tier ? `${sponsor.tier} · ` : ""}{sponsor.relationship === "sponsor" ? "Sponsor" : "Partner"}</p>
    </li>
  ))}</ul>;
}
