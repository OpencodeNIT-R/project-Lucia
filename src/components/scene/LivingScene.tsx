/* eslint-disable @next/next/no-img-element -- decorative CSS-animated layers; next/image's wrapper and lazy loading would fight the layout and animation */
import type { CSSProperties } from "react";
import art from "@/content/scene-art.json";
import * as layout from "@/content/scene-layout";
import "./living-scene.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;
const { W, H, train } = layout;
const pct = (v: number, of: number) => `${(100 * v) / of}%`;
const dir = "/intro/layers/";

// Train and track share one scale (art-src/cut-layers.mjs), so the rail sits under the wheels at any train.width.
const k = train.width / art.train[0];
const trackTop = train.track.bottom - art.track[1] * k;
const trainH = art.train[1] * k, win = train.window, winW = win.right - win.left, railY = trackTop + 4;

// The scene stacked from the layers in src/content/scene-layout.ts, plus the moving train and birds, all in % of the 2560x1440 art box.
export function LivingScene({ variant }: { variant: "scene" | "backdrop" }) {
  const { items, birds } = layout[variant];
  return (
    <div className="living" aria-hidden="true">
      {variant === "scene" && (
        <svg width="0" height="0" className="living-defs">
          <filter id="living-mblur" x="-20%" width="140%"><feGaussianBlur stdDeviation="14 0" /></filter>
        </svg>
      )}
      <div className="living-art">
        {items.map((item, i) => {
          if (item === "track") {
            return <img key={i} className="living-layer" src={`${dir}track.webp`} alt="" width={art.track[0]} height={art.track[1]}
              style={{ left: pct(train.track.left, W), bottom: pct(H - train.track.bottom, H), height: pct(art.track[1] * k, H) }} />;
          }
          if (item === "train") {
            // window: the train only shows between win.left and win.right (put win.left behind the temple)
            return (
              <div key={i} className="living-track" style={{ left: pct(win.left, W), width: pct(winW, W), top: pct(railY - trainH - 10, H), height: pct(trainH + 10, H) }}>
                <div className="living-train" style={{ width: pct(train.width, winW), "--from": "-101%", "--to": pct(winW + 10, train.width), "--rest": pct(Math.min(winW - train.width, 900), train.width) } as Vars}>
                  {/* motion blur: horizontally blurred copies trailing the train, faded in while it is fast */}
                  <img className="living-smear living-smear--far" src={`${dir}train.webp`} alt="" width={art.train[0]} height={art.train[1]} />
                  <img className="living-smear" src={`${dir}train.webp`} alt="" width={art.train[0]} height={art.train[1]} />
                  <img src={`${dir}train.webp`} alt="" width={art.train[0]} height={art.train[1]} />
                </div>
              </div>
            );
          }
          if (item === "birds") {
            return birds.map(([sprite, top, width, dur, phase], j) => (
              <div key={`${i}-${j}`} className="living-bird"
                style={{ top: pct(top, H), "--dur": `${dur}s`, "--delay": `${-dur * phase}s`, "--start": `${phase * 120 - 10}%`, "--bob": `${(dur / 13).toFixed(2)}s`, "--flap": `${(1.6 + (j % 3) * 0.35).toFixed(2)}s` } as Vars}>
                <span className="living-bob" style={{ width: pct(width, W) }}>
                  <img src={`${dir}bird-${sprite}.webp`} alt="" width={160} height={120} />
                </span>
              </div>
            ));
          }
          const size = art[item.name as keyof typeof art];
          if (!size) throw new Error(`scene-layout: no image public/intro/layers/${item.name}.webp`);
          const [nw, nh] = size;
          return (
            <img key={i} className="living-layer" src={`${dir}${item.name}.webp`} alt="" width={nw} height={nh}
              style={{
                left: pct(item.left, W), bottom: pct(H - item.bottom, H),
                width: item.w ? pct(item.w, W) : "auto", height: item.h ? pct(item.h, H) : "auto",
                opacity: item.opacity, transform: item.flip ? "scaleX(-1)" : undefined,
              }} />
          );
        })}
      </div>
      <div className="living-grain" />
    </div>
  );
}
