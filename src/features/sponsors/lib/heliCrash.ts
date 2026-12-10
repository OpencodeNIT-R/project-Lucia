/**
 * Scripted crash for the wanted-level helicopter.
 *
 * Not a simulation: one eased timeline tuned to look smooth. On the second hit
 * the CSS flight is frozen and the wreck falls in an even arc over 1.3-1.4 s:
 * steady sideways drift while the drop bends the path down, nose easing into
 * the direction of travel, starting one slow turn a little way into the fall that ends as the skid stops. On the ground it doesn't bounce; it skids
 * to a stop while it levels out to a slight tilt.
 *
 * Where it crashed shapes the timeline:
 * - Altitude sets the fall time and how hard it lands.
 * - Heading and room left on screen set the direction and length of the curve;
 *   close to the edge it's flying toward, it turns back instead.
 * - Tap point: a nose hit dives steeply and short; a tail hit glides further;
 *   a hit above the body drops it at once, below lifts it a little first.
 */

type Vec = { x: number; y: number };

export type CrashOptions = {
  /** Viewport point that was tapped; null for keyboard activation. */
  hit?: Vec | null;
  /** Called once the wreck has come to rest, with its box on screen. */
  onSettle?: (wreck: DOMRect) => void;
};

/** Centre of the body in viewBox units (180 x 72), matching transform-origin 45% 56%. */
const COM: Vec = { x: 180 * 0.45, y: 72 * 0.56 };
const ENGINE: Vec = { x: 98, y: 30 };
const SKID_Y = 55;
const STEP = 1 / 240; // precompute resolution of the flight path
const SPIN_START = 0.25; // share of the fall before the spin starts
const SLIDE = 0.8; // seconds of skid after touchdown
const RPM0 = 6.25; // the CSS rotor cycles every 0.16 s

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const smoothstep = (t: number) => t * t * (3 - 2 * t);

function readMatrix(el: Element): DOMMatrixReadOnly {
  const t = getComputedStyle(el).transform;
  try {
    return new DOMMatrixReadOnly(!t || t === "none" ? undefined : t);
  } catch {
    return new DOMMatrixReadOnly();
  }
}

/** Current translate of an element and the direction its CSS animation is moving it. */
function sampleMotion(el: Element) {
  const now = readMatrix(el);
  const motion = { x: now.m41, y: now.m42, vx: 0 };
  const anim = el.getAnimations()[0];
  const time = anim?.currentTime;
  if (anim && typeof time === "number" && time > 40) {
    anim.currentTime = time - 40;
    motion.vx = now.m41 - readMatrix(el).m41;
    anim.currentTime = time;
  }
  return motion;
}

type Debris = { el: HTMLElement; x: number; y: number; vx: number; vy: number; spin: number; rot: number; age: number };

/** Starts the crash. Returns a cleanup that removes effects and restores the flight. */
export function startHeliCrash(flight: HTMLElement, bob: HTMLElement, { hit = null, onSettle }: CrashOptions = {}): () => void {
  const stage = flight.closest<HTMLElement>(".vc-skyline-stage");
  const layer = flight.offsetParent as HTMLElement | null;
  const mainRotor = bob.querySelector<SVGGElement>(".vc-heli-main-rotor");
  const tailRotor = bob.querySelector<SVGGElement>(".vc-heli-tail-rotor");
  if (!stage || !layer) {
    onSettle?.(bob.getBoundingClientRect());
    return () => undefined;
  }

  const stageRect = stage.getBoundingClientRect();
  const layerRect = layer.getBoundingClientRect();
  const box = bob.getBoundingClientRect();
  const fly = sampleMotion(flight);
  const bobbing = sampleMotion(bob);

  // Freeze the CSS animations where they are, so the hand-off has no snap.
  for (const el of [flight, bob, mainRotor, tailRotor]) if (el) el.style.animation = "none";
  flight.style.willChange = bob.style.willChange = "transform";
  bob.style.transformOrigin = "45% 56%";

  const scale = box.width / 180;
  const com0 = { x: box.left + COM.x * scale, y: box.top + COM.y * scale };
  const groundY = stageRect.top + stageRect.height * 0.8;
  const drop = Math.max(80, groundY - (com0.y + (SKID_Y - COM.y) * scale));

  const fx = document.createElement("div");
  fx.className = "vc-heli-fx";
  fx.setAttribute("aria-hidden", "true");
  layer.appendChild(fx);
  const local = (p: Vec) => ({ x: p.x - layerRect.left, y: p.y - layerRect.top });
  let raf = 0; // declared before any early return: cleanup() reads it

  const render = (x: number, y: number, angle: number) => {
    flight.style.transform = `translate3d(${fly.x + x}px, ${fly.y + y}px, 0)`;
    bob.style.transform = `translate3d(0, ${bobbing.y}px, 0) rotate(${angle}rad)`;
  };

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // globals.css gives everything a 0.01ms transition here, which takes a few frames to land,
    // so the box read straight away would still be where it started.
    flight.style.transition = bob.style.transition = "none";
    render(0, drop, 0);
    onSettle?.(bob.getBoundingClientRect());
    return cleanup;
  }

  // Where it was tapped, in body units: u < 0 is the nose, u > 0 the tail.
  const u = hit ? clamp((hit.x - com0.x) / (box.width / 2), -1, 1) : 0.4;
  const v = hit ? clamp((hit.y - com0.y) / (box.height / 2), -1, 1) : 0;
  const tailHit = clamp((u - 0.15) / 0.6, 0, 1);
  const noseHit = clamp((-u - 0.15) / 0.6, 0, 1);

  // Direction and length of the curve.
  const inset = stageRect.width * 0.04;
  const heading = fly.vx > 0 ? 1 : -1; // the CSS traverse flies right-to-left
  const roomAhead = heading < 0 ? com0.x - stageRect.left - inset : stageRect.right - inset - com0.x;
  const dir = roomAhead < stageRect.width * 0.3 ? -heading : heading; // too little room for the long arc
  const room = dir === heading ? roomAhead : stageRect.width - 2 * inset - roomAhead;
  const reach = Math.min(stageRect.width * (0.45 + 0.1 * tailHit - 0.08 * noseHit), room * 0.85);

  const dive = 0.45 + 0.2 * noseHit; // how much of the travel angle the nose follows
  const restTilt = dir * (0.06 + 0.08 * noseHit);
  const strength = clamp(drop / 650, 0.45, 1);

  // The flight path, worked out once at 240 Hz. It reads as a thrown object:
  // - Vertical: the rotor's lift fades over the first third of a second (it hangs for a beat), then
  //   gravity takes it, and air drag caps the speed so it drops hard but never plummets like a stone.
  //   A tap below the body pops it up a little first.
  // - Horizontal: it eases from its flying speed into the launch speed, which then bleeds off slowly
  //   (it travels steadily sideways while the drop bends the path down), scaled to cover `reach`.
  // - Pitch: the nose follows the direction of travel, smoothed so the pop doesn't snap it.
  const g = clamp(stageRect.height * 2, 1300, 2100);
  const terminal = 1600 + 300 * noseHit; // px/s, high enough that the arc stays an even curve
  const DRAG = 0.2; // 1/s, horizontal
  const xs: number[] = [];
  const ys: number[] = [];
  const angles: number[] = [];
  const vxs: number[] = [];
  {
    // Horizontal speed is worked out in units of the launch speed, then scaled to cover `reach`.
    let px = 0;
    let py = 0;
    let vy = -clamp(15 + 20 * v, 0, 35);
    for (let t = 0; py < drop && t < 4; t += STEP) {
      vy += (g * smoothstep(Math.min(1, t / 0.15)) - (g / terminal) * vy) * STEP;
      const vx = Math.exp(-DRAG * t);
      px += vx * STEP;
      py = Math.min(drop, py + vy * STEP);
      xs.push(px);
      ys.push(py);
      vxs.push(vx);
      angles.push(vy); // vertical speed for now; turned into pitch below
    }
    const k = (dir * reach) / px;
    let pitch = 0;
    for (let i = 0; i < xs.length; i += 1) {
      xs[i] *= k;
      vxs[i] *= k;
      const target = Math.atan2(angles[i], Math.abs(vxs[i])) * dir * dive;
      pitch += (target - pitch) * (1 - Math.exp(-STEP / 0.2));
      angles[i] = pitch;
    }
  }
  // Playback is retimed so the drop always takes 1.3-1.4 s (higher = longer)
  // without changing the shape of the arc.
  const fall = clamp(1.6 + (drop - 250) / 3500, 1.6, 1.7); // seconds in the air
  const stretch = fall / (xs.length * STEP);
  for (let i = 0; i < vxs.length; i += 1) vxs[i] /= stretch;
  const sample = (arr: number[], t: number) => {
    const f = Math.min(arr.length - 1, t / STEP);
    const i = Math.floor(f);
    const j = Math.min(arr.length - 1, i + 1);
    return arr[i] + (arr[j] - arr[i]) * (f - i);
  };

  // Skid: keeps the touchdown speed and eases it to zero, never past the stage edge.
  const vLand = vxs[vxs.length - 1];
  const skid = dir * Math.min((Math.abs(vLand) * SLIDE) / 3, Math.max(0, room * 0.95 - reach));
  const landAngle = angles[angles.length - 1];
  const landX = xs[xs.length - 1];

  const debris: Debris[] = [];
  const puff = (at: Vec, size: number, life: number, drift: number) => {
    const el = document.createElement("i");
    el.className = "vc-heli-puff";
    const p = local(at);
    el.style.cssText = `left:${p.x}px;top:${p.y}px;--s:${size};--dx:${drift}px;animation-duration:${life}s`;
    el.addEventListener("animationend", () => el.remove(), { once: true });
    fx.appendChild(el);
  };
  const touchdown = (at: Vec) => {
    const p = local(at);
    const flash = document.createElement("i");
    flash.className = "vc-heli-impact";
    flash.style.cssText = `left:${p.x}px;top:${p.y}px;--s:${0.4 + strength * 0.6}`;
    flash.addEventListener("animationend", () => flash.remove(), { once: true });
    fx.appendChild(flash);
    // Low sparks thrown forward along the skid, not a cartoon burst.
    for (let i = 0; i < 5; i += 1) {
      const el = document.createElement("i");
      el.className = "vc-heli-debris";
      fx.appendChild(el);
      debris.push({
        el, x: p.x, y: p.y, rot: Math.random() * 360, age: 0,
        vx: dir * (160 + Math.random() * 260) * strength,
        vy: -(80 + Math.random() * 160) * strength,
        spin: (Math.random() - 0.5) * 700,
      });
    }
    for (let i = 0; i < 4; i += 1) puff({ x: at.x - dir * i * 14 * scale, y: at.y }, 1 + strength * 0.6, 1.4, dir * (20 + i * 10));
  };

  const gravity = 1500;
  const start = performance.now();
  let last = start;
  let landed = false;
  let settled = false;
  let smokeIn = 0;
  let rotorPhase = 0;

  // It falls level at first; once it has dropped a little, turbulence takes it into one slow turn
  // that eases in and out and carries on through the skid, finishing as it stops (a whole turn, so no snap).
  const spinFrom = fall * SPIN_START;
  const spin = (t: number) => dir * 2 * Math.PI * smoothstep(clamp((t - spinFrom) / (fall + SLIDE - spinFrom), 0, 1));

  const frame = (now: number) => {
    const t = (now - start) / 1000;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    let x: number;
    let y: number;
    let angle: number;
    if (t < fall) {
      x = sample(xs, t / stretch);
      y = sample(ys, t / stretch);
      angle = sample(angles, t / stretch);
      angle += spin(t);
    } else {
      if (!landed) {
        landed = true;
        touchdown({ x: com0.x + landX, y: groundY });
      }
      const q = Math.min(1, (t - fall) / SLIDE);
      const e = easeOutCubic(q);
      x = landX + skid * e;
      y = drop + 3 * Math.sin(Math.PI * Math.min(1, q * 2)); // the skids give a little
      angle = landAngle + (restTilt - landAngle) * e + spin(t);
      if (q >= 1 && !settled) {
        settled = true;
        onSettle?.(bob.getBoundingClientRect());
      }
    }

    // Engine smoke: a soft trail in the air, a thin plume from the wreck.
    smokeIn -= dt;
    if (smokeIn <= 0 && t < fall + SLIDE + 0.8) {
      const lx = (ENGINE.x - COM.x) * scale;
      const ly = (ENGINE.y - COM.y) * scale;
      puff(
        { x: com0.x + x + lx * Math.cos(angle) - ly * Math.sin(angle), y: com0.y + y + lx * Math.sin(angle) + ly * Math.cos(angle) },
        0.7 + 0.7 * Math.min(1, t / fall),
        landed ? 1.6 : 1.3,
        (Math.random() - 0.5) * 24 - dir * 10,
      );
      smokeIn = landed ? 0.12 : 0.02;
    }

    for (let i = debris.length - 1; i >= 0; i -= 1) {
      const d = debris[i];
      d.age += dt;
      d.vy += gravity * dt;
      d.vx *= Math.exp(-1.5 * dt);
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.rot += d.spin * dt;
      const floor = groundY - layerRect.top;
      if (d.y > floor) {
        d.y = floor;
        d.vy *= -0.25;
        d.vx *= 0.7;
      }
      d.el.style.transform = `translate(${d.x}px, ${d.y}px) rotate(${d.rot}deg)`;
      d.el.style.opacity = String(Math.max(0, 1 - d.age / 0.9));
      if (d.age > 0.9) {
        d.el.remove();
        debris.splice(i, 1);
      }
    }

    render(x, y, angle);
    // The rotors wind down over the fall, then stop within a fraction of a second on the ground.
    const rpm = landed ? RPM0 * Math.exp(-fall / (0.9 + tailHit)) * Math.exp(-(t - fall) / 0.15) : RPM0 * Math.exp(-t / (0.9 + tailHit));
    rotorPhase += rpm * Math.PI * 2 * dt;
    if (mainRotor) mainRotor.style.transform = `scaleX(${0.59 + 0.41 * Math.cos(rotorPhase)})`;
    if (tailRotor) tailRotor.style.transform = `rotate(${(rotorPhase * 180) / Math.PI * (tailHit > 0.3 ? 0.15 : 1.3)}deg)`;

    if (!settled || debris.length > 0) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return cleanup;

  function cleanup() {
    cancelAnimationFrame(raf);
    fx.remove();
    for (const el of [flight, bob, mainRotor, tailRotor]) {
      if (!el) continue;
      el.style.animation = "";
      el.style.transform = "";
    }
    flight.style.willChange = bob.style.willChange = "";
    flight.style.transition = bob.style.transition = "";
    bob.style.transformOrigin = "";
  }
}
