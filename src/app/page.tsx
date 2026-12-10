import type { Metadata } from "next";
import { Intro } from "@/features/intro/Intro";
import { Loader } from "@/features/loader/Loader";
import { MainMenu } from "@/features/main-menu/MainMenu";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: `${siteConfig.name} — Rourkela, Odisha` };

export default function HomePage() {
  return (
    <>
      <Intro>
        <MainMenu />
      </Intro>
      <Loader />
    </>
  );
}
