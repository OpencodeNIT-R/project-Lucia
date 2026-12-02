import type {
  Benefit,
  EventContent,
  Faq,
  FooterLink,
  Prize,
  ScheduleEntry,
  Sponsor,
  Track,
} from "../types/content";

// null and empty arrays intentionally represent unconfirmed event facts.
// Replace them only with organizer-approved details.
export const event: EventContent = {
  name: "HackNITR 8.0",
  edition: "8.0",
  positioning: "A student hackathon for ideas, collaboration, and building.",
  description: "HackNITR 8.0 is a student hackathon. Event details will be announced here.",
  details: [
    { id: "dates", label: "Dates", value: null, placeholder: "To be announced" },
    { id: "venue", label: "Venue", value: null, placeholder: "To be announced" },
    { id: "format", label: "Format", value: null, placeholder: "To be announced" },
  ],
  registration: {
    url: null,
    label: "Register for HackNITR 8.0",
    pendingLabel: "Registration link to be announced",
    pendingMessage: "Registration details and the official link will be announced here.",
  },
  overview: [
    "HackNITR 8.0 is a student hackathon centered on ideas, collaboration, and building projects.",
    "Participation details, eligibility, and what to expect will be shared once confirmed.",
  ],
  closingMessage: "Bring your curiosity and ideas. Stay tuned for registration details.",
};

export const tracks: readonly Track[] = [];
export const prizes: readonly Prize[] = [];
export const benefits: readonly Benefit[] = [];
export const schedule: readonly ScheduleEntry[] = [];
export const sponsors: readonly Sponsor[] = [];

export const faqs: readonly Faq[] = [
  {
    id: "event-details",
    question: "When and where is HackNITR 8.0?",
    answer: "Dates, venue, and event format are to be announced.",
  },
  {
    id: "registration",
    question: "How can I register?",
    answer: "The official registration link and participation requirements are to be announced.",
  },
  {
    id: "eligibility",
    question: "Who can participate?",
    answer: "Eligibility, team size, and participation guidelines are to be announced.",
  },
];

export const pendingContent = {
  tracks: "Hackathon themes and problem areas are to be announced.",
  prizes: "Prize categories and amounts are to be announced.",
  benefits: "Participant benefits are to be announced.",
  schedule: "The event schedule and time zone are to be announced.",
  scheduleTime: "Time to be announced",
  sponsors: "Sponsors and partners are to be announced.",
  contact: "Contact email to be announced.",
  socials: "Official social links to be announced.",
  policies: "Additional policy links will be added when approved.",
};

// Add only verified official destinations. Do not use '#' as a fake URL.
export const contact: { email: string | null } = { email: null };
export const socialLinks: readonly FooterLink[] = [];
export const policyLinks: readonly FooterLink[] = [
  { label: "Code of conduct", href: "/code-of-conduct" },
];

// Keep null until a canonical production origin is confirmed.
export const site: { url: `https://${string}` | null; language: string } = {
  url: null,
  language: "en",
};
