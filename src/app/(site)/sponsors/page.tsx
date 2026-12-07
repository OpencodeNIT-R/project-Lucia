import type { Metadata } from "next";
import { routes } from "@/config/routes";

const { label } = routes.sponsors;

export const metadata: Metadata = { title: label };

export default function SponsorsPage() {
  return (
    <main className="space-y-2 px-4 py-8">
      <h1 className="text-2xl font-semibold">{label}</h1>
      <p>Content coming soon.</p>
    </main>
  );
}
