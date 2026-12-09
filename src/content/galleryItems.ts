import { galleryTitles } from "@/content/menu";

export type GalleryArtworkKind =
  | "sunrise"
  | "soundwave"
  | "laptops"
  | "stage"
  | "mentors"
  | "dusk"
  | "huddle"
  | "judging"
  | "trophy"
  | "skyline";

export interface GalleryItem {
  id: string;
  cameraLabel: string;
  title: string;
  location: string;
  timestamp: string;
  caption: string;
  artwork: GalleryArtworkKind;
  /** Optional photo path inside `/public` for drop-in photography replacement. */
  image?: string;
}

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "frame-01",
    cameraLabel: "CAM-01 // 35MM",
    title: galleryTitles[0],
    location: "LA Lawn",
    timestamp: "DAY 01 · 02:15 IST",
    caption: "Deep-focus prototypes glowing across the hall past midnight.",
    artwork: "laptops",
  },
  {
    id: "frame-02",
    cameraLabel: "CAM-02 // 24MM",
    title: galleryTitles[1],
    location: "Student Activity Centre",
    timestamp: "DAY 01 · 18:15 IST",
    caption: "Squads syncing repositories and wiring hardware before sprint freeze.",
    artwork: "huddle",
  },
  {
    id: "frame-03",
    cameraLabel: "CAM-03 // 50MM",
    title: galleryTitles[2],
    location: "RM Hall",
    timestamp: "DAY 01 · 21:40 IST",
    caption: "Keyboards clacking non-stop under warm amber monitor light.",
    artwork: "sunrise",
  },
  {
    id: "frame-04",
    cameraLabel: "CAM-04 // 35MM",
    title: galleryTitles[3],
    location: "Golden Hour Lawn",
    timestamp: "DAY 02 · 18:30 IST",
    caption: "Neon pink sky over campus towers as evening sprints kick off.",
    artwork: "skyline",
  },
  {
    id: "frame-05",
    cameraLabel: "CAM-05 // 85MM",
    title: galleryTitles[4],
    location: "Design Terrace",
    timestamp: "DAY 02 · 20:05 IST",
    caption: "Whiteboard sketches turning into shipping product demos.",
    artwork: "mentors",
  },
  {
    id: "frame-06",
    cameraLabel: "CAM-06 // 50MM",
    title: galleryTitles[5],
    location: "Courtyard Stage",
    timestamp: "DAY 02 · 23:55 IST",
    caption: "Midnight lo-fi beats keeping builders locked in until dawn.",
    artwork: "soundwave",
  },
  {
    id: "frame-07",
    cameraLabel: "CAM-07 // 28MM",
    title: "Keynote Kickoff",
    location: "BBA Auditorium",
    timestamp: "DAY 01 · 16:30 IST",
    caption: "Opening tracks revealed before a packed auditorium of builders.",
    artwork: "stage",
  },
  {
    id: "frame-08",
    cameraLabel: "CAM-08 // 50MM",
    title: "Evening Courtyard Dusk",
    location: "Central Quad",
    timestamp: "DAY 02 · 19:20 IST",
    caption: "Violet twilight clouds settling above the main hackathon quad.",
    artwork: "dusk",
  },
  {
    id: "frame-09",
    cameraLabel: "CAM-09 // 35MM",
    title: "Judge Pitch",
    location: "Expo Floor",
    timestamp: "DAY 03 · 10:30 IST",
    caption: "Live walkthroughs under rapid-fire technical Q&A from mentors.",
    artwork: "judging",
  },
  {
    id: "frame-10",
    cameraLabel: "CAM-10 // 50MM",
    title: "Final Trophy Showcase",
    location: "Main Stage",
    timestamp: "DAY 03 · 16:45 IST",
    caption: "Track champions celebrating 36 hours of relentless shipping.",
    artwork: "trophy",
  },
];
