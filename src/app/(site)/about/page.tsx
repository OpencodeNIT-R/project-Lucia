import type { Metadata } from "next";
import { routes } from "@/config/routes";
import { AboutPage as AboutFeature } from "@/features/about/pages/AboutPage";

const { label } = routes.about;

export const metadata: Metadata = { title: label };

export default function AboutPage() {
  return <AboutFeature />;
}