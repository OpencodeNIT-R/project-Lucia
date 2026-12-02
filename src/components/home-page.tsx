import type { ComponentType } from "react";
import { homeSections } from "@/config/sections";
import { Section } from "@/components/ui/section";
import { HeroSection } from "@/components/sections/hero-section";
import { OverviewSection } from "@/components/sections/overview-section";
import { TracksSection } from "@/components/sections/tracks-section";
import { PrizesSection } from "@/components/sections/prizes-section";
import { ScheduleSection } from "@/components/sections/schedule-section";
import { SponsorsSection } from "@/components/sections/sponsors-section";
import { FaqSection } from "@/components/sections/faq-section";
import { RegistrationSection } from "@/components/sections/registration-section";
import type { SectionId } from "@/types/content";

const sections: Record<Exclude<SectionId, "hero">, ComponentType> = {
  overview: OverviewSection,
  tracks: TracksSection,
  prizes: PrizesSection,
  schedule: ScheduleSection,
  sponsors: SponsorsSection,
  faq: FaqSection,
  register: RegistrationSection,
};

export function HomePage() {
  const enabledSections = homeSections.filter((section) => section.enabled);
  const explorationTarget = enabledSections.find((section) => section.id !== "hero" && section.id !== "register");

  return enabledSections.map((section) => {
    if (section.id === "hero") {
      return <HeroSection key={section.id} section={section} explorationTarget={explorationTarget} />;
    }

    const Content = sections[section.id];
    return <Section key={section.id} section={section}><Content /></Section>;
  });
}
