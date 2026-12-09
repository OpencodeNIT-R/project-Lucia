export interface AboutStat {
  id: string;
  value: string;
  label: string;
}

// TODO: replace with the real numbers from the sponsorship brochure.
export const ABOUT_STATS: AboutStat[] = [
  { id: "builders", value: "1,000+", label: "Builders" },
  { id: "editions", value: "8", label: "Editions" },
  { id: "tracks", value: "6", label: "Tracks" },
];

// TODO: replace with the final About Us copy.
export const ABOUT_STORY = {
  kicker: "WELCOME TO THE 8TH EDITION",
  title: "NOT JUST AN EVENT.",
  body: "HackNITR is the annual hackathon of NIT Rourkela.",
};