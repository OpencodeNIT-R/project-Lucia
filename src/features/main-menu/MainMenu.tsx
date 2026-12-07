"use client";

import { useEffect, useRef, useState } from "react";
import { LivingScene } from "@/components/scene/LivingScene";
import { EventMap } from "@/features/event-map/EventMap";
import { galleryTitles, menuDetails, menuItems } from "@/content/menu";
import { tips } from "@/content/tips";
import "./main-menu.css";

function CityBackdrop() {
  return <div className="backdrop" aria-hidden="true"><LivingScene variant="backdrop" /></div>;
}

function MenuList({ active, onSelect, onActivate }: { active: number; onSelect: (i: number) => void; onActivate: (item: string) => void }) {
  return (
    <nav className="menu" aria-label="Main menu">
      {menuItems.map((item, i) => (
        <button key={item} className={`menu-item ${active === i ? "selected" : ""}`} onMouseEnter={() => onSelect(i)} onFocus={() => onSelect(i)}
          onClick={() => { onSelect(i); onActivate(item); }} aria-current={active === i ? "true" : undefined}>
          <span className="selector" /><span className="menu-label">{item}</span>
        </button>
      ))}
    </nav>
  );
}

function Gallery({ onClose, onView }: { onClose: () => void; onView: (n: number) => void }) {
  return (
    <section className="scene">
      <button className="back" onClick={onClose}>← MAIN MENU <kbd>ESC</kbd></button>
      <div className="scene-heading"><p className="eyebrow">STREET STORIES</p><h2>GALLERY</h2></div>
      <div className="gallery-grid">
        {galleryTitles.map((title, n) => (
          <button className={`photo photo-${n}`} key={n} onClick={() => onView(n)} aria-label={`View gallery photo ${n + 1}`}><span>{title}</span></button>
        ))}
      </div>
    </section>
  );
}

function ImageViewer({ index, onClose }: { index: number; onClose: () => void }) {
  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label="Gallery image">
      <button onClick={onClose}>× <span>Close</span></button>
      <div className={`photo photo-${index}`} />
    </div>
  );
}

function InfoScene({ title, onClose }: { title: string; onClose: () => void }) {
  const [heading, body] = menuDetails[title];
  return (
    <section className="scene info-scene">
      <button className="back" onClick={onClose}>← MAIN MENU <kbd>ESC</kbd></button>
      <p className="eyebrow">HACKNITR • NIT ROURKELA</p>
      <h2>{title}</h2>
      <article className="info-card"><h3>{heading}</h3><p>{body}</p></article>
    </section>
  );
}

function LoadingScreen({ tip }: { tip: string }) {
  return (
    <div className="loading">
      <p className="eyebrow">HACKNITR PRESENTS</p>
      <h2>ROURKELA<br />IS WAITING.</h2>
      <p className="tip">{tip}</p>
      <div className="progress"><i /></div>
    </div>
  );
}

export function MainMenu() {
  const [active, setActive] = useState(0), [scene, setScene] = useState(""), [viewer, setViewer] = useState(-1), [loading, setLoading] = useState(false), [tip, setTip] = useState("");
  const [veil, setVeil] = useState(false), [leaving, setLeaving] = useState(false), fade = useRef<ReturnType<typeof setTimeout> | 0>(0);
  // Pause-map transition: menu desaturates and blurs, dips to black, then the next scene fades up (and the reverse on close).
  const fadeTo = (next: string) => {
    if (fade.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setScene(next); setLeaving(next === "map"); return; }
    setLeaving(true); setVeil(true);
    fade.current = setTimeout(() => { fade.current = 0; setScene(next); setVeil(false); setLeaving(next === "map"); }, 850);
  };
  useEffect(() => () => { if (fade.current) clearTimeout(fade.current); }, []);
  const go = (target: string) => {
    if (target === "EVENT MAP") return fadeTo("map");
    const selected = target === "GALLERY" ? "gallery" : target;
    setTip(tips[Math.floor(Math.random() * tips.length)]); setLoading(true);
    requestAnimationFrame(() => requestAnimationFrame(() => { setScene(selected); setLoading(false); }));
  };
  const close = () => { setViewer(-1); setScene(""); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!document.querySelector(".opening.done") || scene === "map" || fade.current) return; // menu keys only once the intro has landed; the map handles its own keys
      if (e.key === "Escape") { if (viewer >= 0) setViewer(-1); else if (scene) close(); }
      if (!scene && viewer < 0 && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); setActive((i) => (i + (e.key === "ArrowDown" ? 1 : -1) + menuItems.length) % menuItems.length); }
      if (!scene && viewer < 0 && e.key === "Enter") { e.preventDefault(); go(menuItems[active]); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  return (
    <main className={`game${leaving ? " leaving" : ""}`}>
      <CityBackdrop />
      <header className="brand">
        <p>WELCOME TO</p>
        {/* eslint-disable-next-line @next/next/no-img-element -- the intro reads this element's box and fades it in; next/image would wrap it */}
        <h1><img className="brand-logo" src="/intro/brand-hacknitr.svg?v=2" width="694" height="175" alt="HackNITR" /></h1>
        <small>NATIONAL INSTITUTE OF TECHNOLOGY ROURKELA</small>
      </header>
      <div className="edition">DEFINITIVE<br />HACKATHON EXPERIENCE</div>
      <div className="location">ROURKELA <span>•</span> ODISHA</div>
      <MenuList active={active} onSelect={setActive} onActivate={go} />
      <button className="register-pill" onClick={() => go("REGISTER NOW")}>REGISTER <span>↗</span></button>
      <footer><span>© HACKNITR</span><span>BUILD YOUR OWN WAY</span><span>↑ ↓ SELECT &nbsp; ENTER CONFIRM</span></footer>
      {scene && (
        <div className={`scene-layer${scene === "map" && veil ? " closing" : ""}`} key={scene}>
          {scene === "map" ? <EventMap onClose={() => fadeTo("")} /> : scene === "gallery" ? <Gallery onClose={close} onView={setViewer} /> : <InfoScene title={scene} onClose={close} />}
        </div>
      )}
      {viewer >= 0 && <ImageViewer index={viewer} onClose={() => setViewer(-1)} />}
      {loading && <LoadingScreen tip={tip} />}
      <div className={`veil${veil ? " on" : ""}`} aria-hidden="true" />
    </main>
  );
}
