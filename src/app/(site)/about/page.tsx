import type { Metadata } from "next";
import { routes } from "@/config/routes";
import { About } from "@/features/about/About";

export const metadata: Metadata = { title: routes.about.label };

export default function AboutPage() {
  return <About />;
}
