import type { ReactNode } from "react";
import type { SectionConfig } from "@/types/content";

export function Section({
  section,
  children,
}: {
  section: SectionConfig;
  children: ReactNode;
}) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-heading`} className="section">
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.description && <p>{section.description}</p>}
      <div className="section-content">{children}</div>
    </section>
  );
}
