import Link from "next/link";
import { event } from "@/content/event";
import { RegistrationLink } from "@/components/ui/registration-link";
import type { SectionConfig } from "@/types/content";

export function HeroSection({ section, explorationTarget }: { section: SectionConfig; explorationTarget?: { id: string; title: string } }) {
  return (
    <section id={section.id} aria-labelledby="hero-heading" className="section">
      <h1 id="hero-heading">{event.name}</h1>
      <p>{event.positioning}</p>
      <dl className="event-details">
        {event.details.map((detail) => (
          <div key={detail.id}>
            <dt>{detail.label}</dt>
            <dd>{detail.value ?? detail.placeholder}</dd>
          </div>
        ))}
      </dl>
      <div className="actions">
        <RegistrationLink />
        {explorationTarget && <Link href={`#${explorationTarget.id}`}>Explore {explorationTarget.title}</Link>}
      </div>
    </section>
  );
}
