import { event } from "@/content/event";

export function OverviewSection() {
  return event.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}
