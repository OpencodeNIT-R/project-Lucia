import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { AboutCoconut } from "./AboutCoconut";
import { AboutMotion } from "./AboutMotion";
import { AboutOverlay } from "./AboutOverlay";
import { AboutParallax } from "./AboutParallax";
import { aboutBody } from "./fonts";
import styles from "./about.module.css";

/* EDIT ME when announced: event facts shown in the hero "Event intel" card. */
const eventIntel = [
  { label: "Dates", value: "[dates TBA]", pending: true },
  { label: "Venue", value: "NIT Rourkela, Odisha", pending: false },
  { label: "Duration", value: "[duration TBA]", pending: true },
  { label: "Team size", value: "4 members", pending: false },
] as const;

/* The radio bar under the hero, like the station banner in GTA. Each track shows for 4s, then the next tunes in. */
const radio = {
  station: "HACKNITR FM",
  frequency: "88.0",
  tracks: ["Build · Hack · Level Up", "The City Is Your Playground", "Welcome to the New World"],
} as const;

const values = [
  {
    title: "Break the default",
    body: "Question the obvious. Build beyond the brief. The interesting ideas live off the main road.",
  },
  {
    title: "Find your people",
    body: "Different skills. Shared ambition. Bring your perspective and make room for someone else’s.",
  },
  {
    title: "Ship something real",
    body: "Make it tangible. Test it, learn from it, and show the world what your crew can do.",
  },
] as const;

/**
 * The About page: mission briefing hero, the story, how we build, the venue and the closing call to action.
 * On /about it is the page itself; the home menu opens it in an overlay by passing onClose (like Sponsors).
 */
export function About({ onClose }: { onClose?: () => void }) {
  // Inside the menu the page sits within the menu's own <main>, so it renders as a plain section there.
  const Root = onClose ? "div" : "main";
  const page = (
    <Root className={`${styles.page} ${aboutBody.variable}`}>
      <AboutParallax className={styles.hero} labelledBy="about-heading">
        <div className={styles.heroArt} aria-hidden="true">
          <span className={styles.heroSky} />
          <span className={styles.cloud} />
          <span className={styles.cloud} />
          <span className={styles.bird} />
          <span className={styles.bird} />
          <span className={styles.heroPalm} />
          <span className={styles.heroSkyline} />
        </div>

        <div className={styles.hud} aria-hidden="true">
          <p className={styles.wanted}>★★★★☆</p>
          <p className={styles.money}>₹ 08,00,000</p>
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>
              <span>Mission briefing&nbsp;&nbsp;/&nbsp;&nbsp;Eighth edition</span>
              <span className={styles.levelBadge}>
                <span aria-hidden="true">★</span> Level up · LVL 8
              </span>
            </p>
            <h1 id="about-heading" className={styles.title}>
              Welcome to
              <br />
              the new world.
            </h1>
            <p className={styles.lead}>
              Where bold ideas meet a city that never logs off.
              <br />
              Enter HACKNITR 8.0: a new playground for fearless builders.
            </p>
            <Link href={routes.tracks.href} className={styles.missionButton}>
              Choose your mission <span aria-hidden="true">→</span>
            </Link>
          </div>

          <aside className={styles.intel} aria-labelledby="intel-heading">
            <p className={styles.intelKicker}>[ Event intel ]</p>
            <h2 id="intel-heading" className={styles.intelTitle}>
              HACKNITR 8.0 at a glance
            </h2>
            <dl className={styles.intelList}>
              {eventIntel.map((row) => (
                <div key={row.label} className={styles.intelRow}>
                  <dt>{row.label}</dt>
                  <dd data-pending={row.pending || undefined}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </AboutParallax>

      <div className={styles.radioBar}>
        <div className={styles.radioInner}>
          <span className={styles.equalizer} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <p className={styles.radioStation}>
            <span className={styles.radioLabel}>Now playing</span>
            {radio.station}
          </p>
          <p className={styles.radioTracks} aria-label={`Now playing: ${radio.tracks.join(", ")}`}>
            {radio.tracks.map((track, index) => (
              <span key={track} style={{ "--track": index } as CSSProperties} aria-hidden="true">
                {track}
              </span>
            ))}
          </p>
          <p className={styles.radioDial} aria-hidden="true">
            <span>◀</span> {radio.frequency} FM <span>▶</span>
          </p>
        </div>
      </div>

      <AboutMotion className={styles.field}>
        <section className={styles.story} aria-labelledby="story-heading" data-about-motion>
          <figure className={styles.storyArt}>
            <Image
              src="/tracks/campus-street.webp"
              alt="A palm-lined campus street leading into the city at sunset"
              fill
              sizes="(max-width: 64rem) 100vw, 40vw"
              className={styles.cover}
            />
            <figcaption className={styles.caption}>World-building&nbsp;&nbsp;/&nbsp;&nbsp;Rourkela reimagined</figcaption>
            <div className={styles.minimap} aria-hidden="true">
              <div className={styles.map}>
                <span className={styles.northLabel}>N</span>
                <span className={styles.marker} />
              </div>
              <div className={styles.healthBar}>
                <span />
                <span />
                <span />
              </div>
            </div>
          </figure>

          <div className={styles.storyCopy}>
            <p className={styles.sectionKicker}>{"// The story"}</p>
            <h2 id="story-heading" className={styles.sectionTitle}>
              Not just an event.
              <br />
              A culture of building.
            </h2>
            <p className={styles.body}>
              HACKNITR brings curious minds into the same room to question what exists and prototype what comes
              next. Code, design and bold experimentation share the same streets here.
            </p>
            <p className={styles.body}>
              You bring the idea. Find your crew, follow a new direction, and turn a rough concept into something
              people can experience.
            </p>
          </div>
        </section>

        <section className={styles.values} aria-labelledby="values-heading">
          <h2 id="values-heading" className={styles.sectionKicker}>
            {"// How we build"}
          </h2>
          <Image
            src="/intro/layers/temple.webp"
            alt=""
            width={1570}
            height={1440}
            sizes="13rem"
            className={styles.temple}
            aria-hidden="true"
          />
          <ol className={styles.valueGrid}>
            {values.map((value, index) => (
              <li
                key={value.title}
                className={styles.valueCard}
                data-about-motion
                style={{ "--stagger": index } as CSSProperties}
              >
                <h3>
                  <span className={styles.valueNumber}>0{index + 1}</span>
                  {value.title}
                </h3>
                <p className={styles.body}>{value.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.venue} aria-labelledby="venue-heading" data-about-motion>
          <div className={styles.venueArt}>
            <Image
              src="/tracks/web3-and-decentralization-sunset.webp"
              alt="The Rourkela steel plant glowing at sunset"
              fill
              sizes="(max-width: 48rem) 100vw, 32vw"
              className={styles.cover}
            />
            <p className={styles.venueTag}>[&nbsp;&nbsp;Spawn point&nbsp;&nbsp;/&nbsp;&nbsp;Rourkela&nbsp;&nbsp;]</p>
          </div>
          <div className={styles.venueCopy}>
            <p className={styles.sectionKicker}>{"// Where it all comes together"}</p>
            <h2 id="venue-heading" className={styles.venueTitle}>
              NIT Rourkela
            </h2>
            <p className={styles.body}>
              A campus of makers, a city of possibilities. The next chapter of HACKNITR begins here in Odisha.
            </p>
            <p className={styles.note}>Event dates &amp; on-ground details&nbsp;&nbsp;/&nbsp;&nbsp;Announcing soon</p>
          </div>
        </section>
      </AboutMotion>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div className={styles.closingArt} aria-hidden="true">
          <span className={styles.closingRiver} />
          <span className={styles.closingBridge} />
          <span className={styles.closingPalace} />
          <span className={styles.closingArch} />
          <span className={styles.closingTrain} />
        </div>
        <div className={styles.closingInner}>
          <h2 id="closing-heading" className={styles.closingTitle}>
            Your next big idea
            <br />
            starts here.
          </h2>
          <p className={styles.closingLead}>Bring your crew to NIT Rourkela and build something the city remembers.</p>
          <div className={styles.closingActions}>
            <Link href={routes.register.href} className={styles.registerButton}>
              Register now <span aria-hidden="true">→</span>
            </Link>
            <Link href={routes.schedule.href} className={styles.timelineLink}>
              See the mission timeline <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <AboutCoconut />
      </section>
    </Root>
  );

  return onClose ? <AboutOverlay onClose={onClose}>{page}</AboutOverlay> : page;
}
