export type ExternalUrl = `https://${string}`;
export type PublicLink = ExternalUrl | `mailto:${string}` | `/${string}`;

export type SectionId =
  | "hero"
  | "overview"
  | "tracks"
  | "prizes"
  | "schedule"
  | "sponsors"
  | "faq"
  | "register";

export interface SectionConfig {
  id: SectionId;
  title: string;
  description?: string;
  navigationLabel?: string;
  enabled: boolean;
}

export interface EventDetail {
  id: string;
  label: string;
  value: string | null;
  placeholder: string;
}

export interface EventContent {
  name: string;
  edition: string;
  positioning: string;
  description: string;
  details: readonly EventDetail[];
  registration: {
    url: ExternalUrl | null;
    label: string;
    pendingLabel: string;
    pendingMessage: string;
  };
  overview: readonly string[];
  closingMessage: string;
}

export interface Track {
  id: string;
  name: string;
  description: string;
}

export interface Prize {
  id: string;
  title: string;
  amount: string | null;
  description: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
}

export interface ScheduleEntry {
  id: string;
  title: string;
  // ISO 8601 with an explicit UTC offset; null until confirmed.
  startsAt: string | null;
  endsAt?: string | null;
  description: string;
}

export interface Sponsor {
  id: string;
  name: string;
  relationship: "sponsor" | "partner";
  tier?: string;
  url: ExternalUrl | null;
  // Approved local asset path only. No fabricated logos.
  logo?: { src: `/${string}`; alt: string; width: number; height: number };
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface FooterLink {
  label: string;
  href: PublicLink;
}
