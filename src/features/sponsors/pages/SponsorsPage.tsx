"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { HACKNITR_NAV, SPONSORS, TIER_METADATA, getSponsorsByTier } from "../data/sponsors";
import { HackNitrHeader } from "../components/city/HackNitrHeader";
import { AnimatedClouds } from "../components/city/AnimatedClouds";
import { AnimatedBirds } from "../components/city/AnimatedBirds";
import { AnimatedHelicopter } from "../components/city/AnimatedHelicopter";
import { CityWindowsOverlay } from "../components/city/CityWindowsOverlay";
import { AnimatedWaterfront } from "../components/city/AnimatedWaterfront";
import { AnimatedPalms } from "../components/city/AnimatedPalms";
import { CityBillboard, SponsorArtwork } from "../components/city/CityBillboard";
import "../styles/viceCitySunset.css";

export interface SponsorsPageProps {
  /** Provided when launched from MainMenu overlay; omitted on standalone /sponsors route */
  onClose?: () => void;
}

export const SponsorsPage: React.FC<SponsorsPageProps> = ({ onClose }) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);

  // When rendered inside MainMenu's overlay, lock underlying document scroll
  // so scrolling the Sponsors city never rewinds the Home Intro timeline.
  useEffect(() => {
    if (!onClose) return;
    const htmlEl = document.documentElement;
    if (document.querySelector(".opening:not(.done)")) {
      window.scrollTo({ top: htmlEl.scrollHeight, behavior: "instant" });
    }

    const prevOverflowY = htmlEl.style.overflowY;
    const lockedScrollY = window.scrollY;
    htmlEl.style.setProperty("overflow-y", "hidden");

    return () => {
      htmlEl.style.setProperty("overflow-y", prevOverflowY);
      window.scrollTo({ top: lockedScrollY, behavior: "instant" });
    };
  }, [onClose]);

  const { scrollYProgress } = useScroll({
    container: onClose ? scrollContainerRef : undefined,
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Multi-depth scroll parallax: clouds slowest, skyline subtle, foreground palms faster
  const cloudsY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const skylineY = useTransform(scrollYProgress, [0, 1], ["0%", "4%"]);
  const palmsY = useTransform(scrollYProgress, [0, 1], ["0%", "-7%"]);
  const heroTitleY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const content = (
    <div className={`vc-app ${onClose ? "vc-app--overlay" : "vc-app--route"}`}>
      <HackNitrHeader onClose={onClose} scrollContainerRef={scrollContainerRef} />

      <main>
        {/* ================================================================
            FULL-SCALE ANIMATED VICE CITY SUNSET SKYLINE (EXACT REFERENCE)
            ================================================================ */}
        <section
          id="city-skyline"
          ref={heroRef}
          className="vc-skyline-stage"
          aria-labelledby="our-sponsors-title"
        >
          {/* Layer 0 + 1: Slow parallax sunset clouds */}
          <motion.div className="vc-layer-sky" style={{ y: cloudsY }}>
            <AnimatedClouds />
          </motion.div>

          {/* Layer 2: Independent flying helicopter & curved-flight bird flocks */}
          <AnimatedBirds />
          <AnimatedHelicopter />

          {/* Layer 4 & 5: Cleaned cityscape plate + window lights + 22 sponsor billboards */}
          <motion.div className="vc-layer-city" style={{ y: skylineY }}>
            <Image
              src="/assets/vice-city-plate.jpg"
              alt="HackNITR 8.0 Vice City sunset skyline covered with sponsor billboards"
              width={1024}
              height={576}
              priority
              className="vc-city-plate"
            />
            <CityWindowsOverlay />

            <div className="vc-billboards-canvas">
              {SPONSORS.map((sponsor, idx) => (
                <CityBillboard
                  key={sponsor.id}
                  sponsor={sponsor}
                  flickerDelay={`${(idx * 0.45) % 6}s`}
                />
              ))}
            </div>

            {/* Layer 6: Shimmering waterfront reflections */}
            <AnimatedWaterfront />
          </motion.div>

          {/* Layer 7: Foreground palm leaves moving faster on scroll */}
          <motion.div className="vc-layer-palms" style={{ y: palmsY }}>
            <AnimatedPalms />
          </motion.div>

          {/* Layer 8: Reference Center Typography ("OUR SPONSORS") */}
          <motion.div className="vc-hero-heading-wrap" style={{ y: heroTitleY }}>
            <span className="vc-hero-kicker">OUR</span>
            <h1 id="our-sponsors-title" className="vc-hero-main">
              SPONSORS
            </h1>
            <div className="vc-hero-brush" aria-hidden="true" />
            <p className="vc-hero-sub">POWERING INNOVATION. TOGETHER.</p>
          </motion.div>

          {/* Subtle scroll prompt */}
          <a href="#tier-title" className="vc-scroll-cue">
            <span>EXPLORE SPONSOR DISTRICTS</span>
            <span className="vc-scroll-chev" aria-hidden="true">
              ↓
            </span>
          </a>
        </section>

        {/* ================================================================
            EXPLORABLE SPONSOR DISTRICTS (SCROLL REVEAL BY TIER)
            ================================================================ */}
        <div className="vc-districts-flow">
          {TIER_METADATA.map((tierMeta) => {
            const tierSponsors = getSponsorsByTier(tierMeta.id);
            if (tierSponsors.length === 0) return null;

            return (
              <section
                key={tierMeta.id}
                id={`tier-${tierMeta.id}`}
                className={`vc-tier-section vc-tier-section--${tierMeta.id}`}
                aria-labelledby={`heading-${tierMeta.id}`}
              >
                <motion.header
                  className="vc-tier-header"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="vc-tier-district">{tierMeta.district}</span>
                  <h2 id={`heading-${tierMeta.id}`} className="vc-tier-title">
                    {tierMeta.title}
                  </h2>
                  <p className="vc-tier-subtitle">{tierMeta.subtitle}</p>
                </motion.header>

                <div className={`vc-tier-billboards vc-tier-billboards--${tierMeta.id}`}>
                  {tierSponsors.map((sponsor, idx) => {
                    const hasUrl = Boolean(sponsor.websiteUrl);
                    const CardTag = hasUrl ? motion.a : motion.div;
                    return (
                      <CardTag
                        key={sponsor.id}
                        {...(hasUrl
                          ? {
                              href: sponsor.websiteUrl,
                              target: "_blank",
                              rel: "noopener noreferrer",
                            }
                          : {})}
                        className={`vc-showcase-billboard vc-showcase-billboard--${tierMeta.id}`}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <div className="vc-showcase-palm-art" aria-hidden="true" />
                        <div className="vc-showcase-top">
                          <span className="vc-showcase-badge">
                            {tierMeta.title.replace(" SPONSORS", "")}
                          </span>
                          <span className="vc-showcase-loc">{sponsor.tagline}</span>
                        </div>

                        <div className="vc-showcase-logo-wrap">
                          <SponsorArtwork sponsor={sponsor} variant="showcase" />
                        </div>

                        <div className="vc-showcase-bottom">
                          <span className="vc-showcase-name">{sponsor.name}</span>
                          {hasUrl && <span className="vc-showcase-visit">VISIT ↗</span>}
                        </div>
                      </CardTag>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Final Become a Sponsor Banner */}
          <section id="become-sponsor" className="vc-partner-cta-section">
            <motion.div
              className="vc-partner-marquee"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="vc-tier-district">HACKNITR 8.0 // PARTNERSHIP DESK</span>
              <h2 className="vc-cta-heading">PUT YOUR BRAND ON THE SKYLINE</h2>
              <p className="vc-cta-copy">
                Join the organizations backing 1,000+ builders at HackNITR 8.0.
              </p>
              <div className="vc-cta-row">
                <a
                  href={`mailto:${HACKNITR_NAV.contactEmail}?subject=HackNITR%208.0%20Sponsorship`}
                  className="vc-cta-primary"
                >
                  PARTNER WITH US →
                </a>
                <a href="#city-skyline" className="vc-cta-secondary">
                  BACK TO SKYLINE ↑
                </a>
                {onClose && (
                  <button type="button" className="back" onClick={onClose}>
                    ← BACK TO MAIN MENU
                  </button>
                )}
              </div>
            </motion.div>

            <footer className="vc-page-footer">
              <span>HACKNITR 8.0 // OUR SPONSORS</span>
              <span>•</span>
              <span>
                MANAGE SPONSORS IN <code>src/features/sponsors/data/sponsors.ts</code>
              </span>
            </footer>
          </section>
        </div>
      </main>
    </div>
  );

  if (onClose) {
    return (
      <div
        ref={scrollContainerRef}
        className="vc-overlay-scroll"
        role="region"
        aria-label="HackNITR 8.0 Sponsors City"
      >
        {content}
      </div>
    );
  }

  return content;
};
