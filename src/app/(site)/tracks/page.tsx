import type { Metadata } from "next";
import { routes } from "@/config/routes";
import { Tracks } from "@/features/tracks/Tracks";

export const metadata: Metadata = { title: routes.tracks.label };

export default function TracksPage() {
  return <Tracks />;
}
