"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { routes } from "@/config/routes";
import {
  ABOUT_CAMPUS,
  ABOUT_CLOSING,
  ABOUT_HERO,
  ABOUT_INTEL,
  ABOUT_PRINCIPLES,
  ABOUT_STORY,
  ABOUT_TICKER,
} from "../data/about";
import "../styles/about.css";

export interface AboutPageProps {
  /** Provided when opened from the main menu overlay */
  onClose?: () => void;
}

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export const AboutPage: React.FC<AboutPageProps> = ({ onClose }) => {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-skyline" aria-hidden="true" />
        <div className="about-hero-palm" aria-hidden="true" />
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <p className="about-kicker">
              {ABOUT_HERO.kicker} <span className="about-badge">{ABOUT_HERO.badge}</span>
            </p>
            <h1 id="about-title" className="about-title">
              {ABOUT_HERO.title}
            </h1>
            <p className="about-lead">{ABOUT_HERO.body}</p>
            <Link href={routes.tracks.href} className="about-btn about-btn--solid">
              {ABOUT_HERO.cta} →
            </Link>
          </div>

          <aside className="about-intel" aria-label="HackNITR 8.0 at a glance">
            <p className="about-intel-kicker">[ EVENT INTEL ]</p>
            <h2 className="about-intel-title">HACKNITR 8.0 AT A GLANCE</h2>
            <dl className="about-intel-list">
              {ABOUT_INTEL.map((row) => (
                <div key={row.label} className="about-intel-row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* TICKER */}
      <div className="about-ticker" aria-hidden="true">
        {ABOUT_TICKER.map((item, i) => (
          <React.Fragment key={item}>
            {i > 0 && <span>/</span>}
            <span>{item}</span>
          </React.Fragment>
        ))}
      </div>

      {/* STORY */}
      <section className="about-section about-story">
        <motion.div className="about-map-card" {...reveal}>
          <span className="about-map-caption">{ABOUT_STORY.mapCaption}</span>
        </motion.div>
        <motion.div {...reveal}>
          <p className="about-section-kicker">{ABOUT_STORY.kicker}</p>
          <h2 className="about-section-title">{ABOUT_STORY.title}</h2>
          {ABOUT_STORY.paragraphs.map((p) => (
            <p key={p} className="about-copy">
              {p}
            </p>
          ))}
        </motion.div>
      </section>

      {/* HOW WE BUILD */}
      <section className="about-section about-principles">
        <p className="about-section-kicker">{"// HOW WE BUILD"}</p>
        <div className="about-principle-grid">
          {ABOUT_PRINCIPLES.map((item, idx) => (
            <motion.article
              key={item.id}
              className="about-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <h3 className="about-card-title">
                <span className="about-card-num">{item.id}</span> {item.title}
              </h3>
              <p className="about-copy">{item.body}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CAMPUS */}
      <section className="about-section">
        <motion.div className="about-campus" {...reveal}>
          <div className="about-campus-art">
            <span className="about-map-caption">{ABOUT_CAMPUS.tag}</span>
          </div>
          <div className="about-campus-text">
            <p className="about-section-kicker">{ABOUT_CAMPUS.kicker}</p>
            <h2 className="about-section-title">{ABOUT_CAMPUS.title}</h2>
            <p className="about-copy">{ABOUT_CAMPUS.body}</p>
            <p className="about-note">{ABOUT_CAMPUS.note}</p>
          </div>
        </motion.div>
      </section>

      {/* CLOSING */}
      <section className="about-closing">
        <div className="about-closing-art" aria-hidden="true" />
        <motion.div className="about-closing-inner" {...reveal}>
          <h2 className="about-closing-title">{ABOUT_CLOSING.title}</h2>
          <p className="about-lead">{ABOUT_CLOSING.body}</p>
          <div className="about-cta-row">
            <Link href={routes.register.href} className="about-btn about-btn--solid">
              {ABOUT_CLOSING.primary} →
            </Link>
            <Link href={routes.schedule.href} className="about-link">
              {ABOUT_CLOSING.secondary} →
            </Link>
            {onClose && (
              <button type="button" className="about-btn" onClick={onClose}>
                ← BACK TO MAIN MENU
              </button>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
};