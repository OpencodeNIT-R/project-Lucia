// PLACEHOLDER schedule: replace names, times, venues and the `at` buildings with the confirmed HACKNITR 8.0 schedule before launch.
// `at` is a building name from src/content/nitrkl-map.ts `places` (real NIT Rourkela buildings from OpenStreetMap); the blip sits there.
import { places as rawPlaces } from "./nitrkl-map";

export const places: Record<string, number[]> = rawPlaces;

export const types = {
  checkin: "Check-in", ceremony: "Ceremony", team: "Teams", code: "Hacking", workshop: "Workshop",
  food: "Food", mentor: "Mentors", games: "Games", judging: "Judging", trophy: "Prizes",
} as const;

export type EventType = keyof typeof types;
export type HackEvent = {
  id: string; day: number; type: EventType; name: string; at: string; description: string;
  time: string; venue: string; x: number; y: number;
};

export const start = "Main Building"; // "You are here" and the GPS start point

const schedule: Omit<HackEvent, "time" | "venue" | "x" | "y">[] = [
  { id: "checkin", day: 1, type: "checkin", name: "Check-in", at: "Golden Jubilee Building", description: "Grab your badge, find your table, settle in." },
  { id: "opening", day: 1, type: "ceremony", name: "Opening Ceremony", at: "BBA", description: "Meet the crew and kick off the HACKNITR weekend." },
  { id: "teams", day: 1, type: "team", name: "Team Formation", at: "SAC", description: "Find collaborators and shape your idea into a plan." },
  { id: "start", day: 1, type: "code", name: "Hacking Begins", at: "Department of Computer Science and Engineering", description: "The clock starts. Build with mentors nearby." },
  { id: "workshop", day: 1, type: "workshop", name: "Workshop", at: "TIIR", description: "A hands-on session to level up mid-build." },
  { id: "dinner", day: 1, type: "food", name: "Dinner", at: "MSS & DBA Mess", description: "Refuel with the whole crew." },
  { id: "games", day: 1, type: "games", name: "Night Games", at: "MSS Gym and Indoor Sports", description: "Step away from the screen for a round." },
  { id: "breakfast", day: 2, type: "food", name: "Breakfast", at: "Day Canteen", description: "Coffee and a second wind." },
  { id: "mentors", day: 2, type: "mentor", name: "Mentor Check-in", at: "Biju Patnaik Central Library", description: "Get feedback, unblock your build, keep moving." },
  { id: "end", day: 2, type: "code", name: "Hacking Ends", at: "Department of Computer Science and Engineering", description: "Pens down. Push your last commit." },
  { id: "judging", day: 2, type: "judging", name: "Judging & Demos", at: "BBA", description: "Show the city what your team made." },
  { id: "closing", day: 2, type: "trophy", name: "Closing & Prizes", at: "Dilip Tirkey Stadium", description: "Winners announced. Photos, then home." },
];

export const events: HackEvent[] = schedule.map((e) => ({ ...e, time: "TBA", venue: "TBA", x: places[e.at][0], y: places[e.at][1] }));
