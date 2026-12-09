import type { Metadata } from "next";
import { routes } from "@/config/routes";
import { SponsorsPage as SponsorsFeature } from "@/features/sponsors/pages/SponsorsPage";

const { label } = routes.sponsors;

export const metadata: Metadata = {
  title: label,
};

export default function SponsorsPage() {
  return <SponsorsFeature />;
}