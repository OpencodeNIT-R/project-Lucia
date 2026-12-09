"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { routes } from "@/config/routes";
import { ABOUT_STATS, ABOUT_STORY } from "../data/about";
import "../styles/about.css";

export interface AboutPageProps {
  /** Provided when opened from the main menu overlay */
  onClose?: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onClose }) => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-kicker">{ABOUT_STORY.kicker}</span>
        <h1 className="about-title">{ABOUT_STORY.title}</h1>
        <p className="about-body">{ABOUT_STORY.body}</p>
      </section>

      <section className="about-stats" aria-label="HackNITR in numbers">
        {ABOUT_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            className="about-stat"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <span className="about-stat-value">{stat.value}</span>
            <span className="about-stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </section>

      <section className="about-cta">
        <Link href={routes.register.href} className="about-btn">
          REGISTER →
        </Link>
        {onClose && (
          <button type="button" className="about-btn" onClick={onClose}>
            ← BACK TO MAIN MENU
          </button>
        )}
      </section>
    </main>
  );
};