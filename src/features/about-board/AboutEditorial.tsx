import { RouteLink } from "@/components/layout/RouteLink";
import { routes } from "@/config/routes";

const pillars = [
  {
    num: "01",
    title: "BREAK THE DEFAULT",
    accent: "border-t-[var(--pink)] text-[var(--pink)]",
    copy: "Question the obvious. Build beyond the brief. The interesting ideas live off the main road.",
  },
  {
    num: "02",
    title: "FIND YOUR PEOPLE",
    accent: "border-t-[var(--sky)] text-[var(--sky)]",
    copy: "Different skills. Shared ambition. Bring your perspective and make room for someone else's.",
  },
  {
    num: "03",
    title: "SHIP SOMETHING REAL",
    accent: "border-t-[var(--yellow)] text-[var(--yellow)]",
    copy: "Make it tangible. Test it, learn from it, and show the world what your crew can do.",
  },
] as const;

export function AboutEditorial() {
  return (
    <div className="flex flex-col gap-12 pt-4">
      <section className="grid gap-6 border-t border-white/15 pt-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-var(--yellow) uppercase">
            {"// THE STORY"}
          </p>
          <h2
            className="mt-2 text-3xl! leading-[1.02] font-normal tracking-wide text-white uppercase sm:text-4xl!"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            NOT JUST AN EVENT.{" "}
            <span className="text-var(--pink)">A CULTURE OF BUILDING.</span>
          </h2>
        </div>
        <p className="text-base font-normal leading-relaxed text-white/80">
          HACKNITR brings curious minds into the same room to question what
          exists and prototype what comes next. Code, design and bold
          experimentation share the same streets here. You bring the idea. Find
          your crew, follow a new direction, and turn a rough concept into
          something people can experience.
        </p>
      </section>

      <section className="space-y-4">
        <p className="text-xs font-medium tracking-[0.2em] text-var(--sky) uppercase">
          {"// HOW WE BUILD"}
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <article
              key={p.num}
              className={`flex h-full flex-col justify-between gap-4 border border-white/15 border-t-2 bg-[#0b0917] p-5 ${p.accent.split(" ")[0]}`}
            >
              <div>
                <span
                  className={`block text-2xl leading-none font-normal ${p.accent.split(" ")[1]}`}
                  style={{ fontFamily: "var(--font-anton)" }}
                >
                  {p.num}
                </span>
                <h3
                  className="mt-3 text-xl leading-tight font-normal tracking-wide text-white uppercase"
                  style={{ fontFamily: "var(--font-anton)" }}
                >
                  {p.title}
                </h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-white/75">
                  {p.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <p className="text-xs font-medium tracking-[0.2em] text-var(--pink) uppercase">
          {"// WHERE IT ALL COMES TOGETHER"}
        </p>
        <div className="grid gap-6 border border-white/15 bg-linear-to-r from-[#130a29] via-[#0c081a] to-[#080712] p-6 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex flex-col items-start justify-center border border-(--sky)/40 bg-black/45 px-5 py-4">
            <span className="text-[11px] font-medium tracking-[0.18em] text-(--sky) uppercase">
              [ SPAWN POINT / ROURKELA ]
            </span>
            <span className="mt-1 text-xs font-normal tracking-[0.14em] text-white/60 uppercase">
              22.2537° N · 84.9012° E
            </span>
          </div>
          <div className="space-y-1.5">
            <h3
              className="text-2xl leading-none font-normal tracking-wide text-white uppercase sm:text-3xl"
              style={{ fontFamily: "var(--font-anton)" }}
            >
              NIT ROURKELA
            </h3>
            <p className="text-sm font-normal leading-relaxed text-white/80">
              A campus of makers, a city of possibilities. The next chapter of
              HACKNITR begins here in Odisha.
            </p>
            <p className="pt-1 text-xs font-medium tracking-[0.16em] text-(--yellow) uppercase">
              {"EVENT DATES & ON-GROUND DETAILS // ANNOUNCING SOON"}
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-5 border border-white/15 border-l-4 border-l-(--yellow) bg-linear-to-r from-[#240d54] via-[#15092f] to-[#0a0714] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <h2
            className="text-3xl! leading-none font-normal tracking-wide text-white uppercase sm:text-4xl!"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            YOUR NEXT BIG IDEA{" "}
            <span className="text-(--yellow)">STARTS HERE.</span>
          </h2>
          <p className="text-sm font-normal text-white/80">
            Bring your crew to NIT Rourkela and build something the city
            remembers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <RouteLink
            route={routes.register}
            label="REGISTER NOW →"
            className="inline-flex items-center border border-(--pink) bg-(--pink) px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-black uppercase transition-colors hover:bg-(--yellow) hover:border-(--yellow)"
          />
          <RouteLink
            route={routes.schedule}
            label="SEE THE MISSION TIMELINE →"
            className="inline-flex items-center border border-white/30 bg-black/40 px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:border-(--sky) hover:text-(--sky)"
          />
        </div>
      </section>
    </div>
  );
}
