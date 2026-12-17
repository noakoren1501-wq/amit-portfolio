import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const ACCENT = "#D7B94B";
const F = "var(--font-heebo)";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.14'/%3E%3C/svg%3E")`;
const NR = "no-repeat";
const BG: React.CSSProperties = {
  backgroundColor: "#161410",
  backgroundImage: [
    GRAIN,
    `radial-gradient(ellipse 820px 320px at 93% 1%,  rgba(215,185,75,0.20) 0%, rgba(195,160,55,0.08) 45%, transparent 70%)`,
    `radial-gradient(ellipse 480px 420px at 82% 7%,  rgba(200,160,55,0.11) 0%, transparent 55%)`,
    `radial-gradient(ellipse 300px 220px at 3%  9%,  rgba(215,185,75,0.09) 0%, transparent 60%)`,
    `radial-gradient(ellipse 880px 130px at 68% 26%, rgba(195,160,50,0.09) 0%, transparent 68%)`,
    `radial-gradient(ellipse 340px 500px at 100% 34%,rgba(210,180,65,0.12) 0%, transparent 65%)`,
    `radial-gradient(ellipse 440px 580px at 1%  52%, rgba(200,158,52,0.11) 0%, transparent 60%)`,
    `radial-gradient(ellipse 560px 260px at 76% 58%, rgba(215,185,75,0.08) 0%, transparent 62%)`,
    `radial-gradient(ellipse 650px 180px at 48% 64%, rgba(195,155,48,0.07) 0%, transparent 65%)`,
    `radial-gradient(ellipse 460px 380px at 87% 88%, rgba(215,185,75,0.14) 0%, rgba(185,145,45,0.06) 50%, transparent 70%)`,
    `radial-gradient(ellipse 270px 210px at 12% 91%, rgba(200,160,55,0.09) 0%, transparent 55%)`,
    `linear-gradient(160deg, #1E1B14 0%, #161410 25%, #100F0D 60%, #141210 100%)`,
  ].join(", "),
  backgroundRepeat: `repeat, ${Array(11).fill(NR).join(", ")}`,
  backgroundSize:   `300px 300px, ${Array(11).fill("cover").join(", ")}`,
};

function WorkCard({
  href,
  name,
  coverImage,
  sizes = "(max-width: 768px) 100vw, 50vw",
  labelPosition = "bottom",
}: {
  href: string;
  name: string;
  coverImage: string;
  sizes?: string;
  labelPosition?: "bottom" | "top";
}) {
  const isTop = labelPosition === "top";
  return (
    <Link href={href} className="group relative block h-full overflow-hidden rounded-2xl">
      <Image
        src={coverImage}
        alt={name}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        sizes={sizes}
      />
      {/* Gradient anchored to label side */}
      <div
        className="absolute inset-0"
        style={{
          background: isTop
            ? "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.08) 45%, transparent 100%)"
            : "linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.12) 50%, transparent 100%)",
        }}
      />
      {/* Subtle hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/12 transition-colors duration-500" />
      {/* Category name */}
      <div
        className={`absolute inset-x-0 p-5 md:p-6 ${isTop ? "top-0" : "bottom-0"}`}
      >
        <h2
          className="text-white font-black leading-tight tracking-tight"
          style={{
            fontSize: "clamp(1.5rem, 2.4vw, 2.2rem)",
            fontFamily: "var(--font-heebo)",
          }}
        >
          {name}
        </h2>
      </div>
    </Link>
  );
}

export default function WorksPage() {
  return (
    <div style={BG}>
    <div className="max-w-[1280px] mx-auto px-6 md:px-12 pb-24">
      <div className="pt-20 pb-12">
        <FadeIn>
          <h1
            className="font-bold leading-tight"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", color: ACCENT, fontFamily: F }}
          >
            העבודות שלי.
          </h1>
        </FadeIn>
      </div>

      <div className="flex flex-col gap-4 md:gap-5">

        {/* ── ROW 1: מודעות (wider hero) + וידאו ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <div className="md:col-span-7">
            <FadeIn delay={0}>
              <div className="h-[300px] sm:h-[380px] md:h-[480px]">
                <WorkCard
                  href="/works/print"
                  name="מודעות."
                  coverImage="/images/print/stain-remover-1.jpg"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
              </div>
            </FadeIn>
          </div>
          <div className="md:col-span-5">
            <FadeIn delay={90}>
              <div className="h-[300px] sm:h-[380px] md:h-[480px]">
                <WorkCard
                  href="/works/films"
                  name="וידאו."
                  coverImage="/images/films/cover.jpg"
                  sizes="(max-width: 768px) 100vw, 42vw"
                  labelPosition="top"
                />
              </div>
            </FadeIn>
          </div>
        </div>

        {/* ── ROW 2: סושיאל + שלטי חוצות + גרילה (full-width on mobile) ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          <div>
            <FadeIn delay={150}>
              <div className="h-[200px] sm:h-[250px] md:h-[320px]">
                <WorkCard
                  href="/works/social"
                  name="סושיאל."
                  coverImage="/images/social/ai-carousel-1.jpg"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            </FadeIn>
          </div>
          <div>
            <FadeIn delay={190}>
              <div className="h-[200px] sm:h-[250px] md:h-[320px]">
                <WorkCard
                  href="/works/billboards"
                  name="שלטי חוצות."
                  coverImage="/images/billboards/ketchup-1.jpg"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            </FadeIn>
          </div>
          {/* גרילה: spans 2 cols on mobile, 1 on md+ */}
          <div className="col-span-2 md:col-span-1">
            <FadeIn delay={230}>
              <div className="h-[200px] sm:h-[250px] md:h-[320px]">
                <WorkCard
                  href="/works/guerrilla"
                  name="גרילה."
                  coverImage="/images/guerrilla/tinder.jpg"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>

        {/* ── ROW 3: קמפיינים — full width, panoramic, special treatment ── */}
        <FadeIn delay={300}>
          <div className="relative h-[180px] sm:h-[230px] md:h-[300px] rounded-2xl overflow-hidden">
            <Link href="/works/marketing" className="group block h-full">
              <Image
                src="/images/planet/welcome.jpg"
                alt="קמפיינים"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 1280px"
              />
              {/* Gradient darkens the visual-right side where text lives */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 35%, rgba(0,0,0,0.1) 65%, transparent 90%)",
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              {/* Text — visual right (logical start in RTL) */}
              <div className="absolute inset-0 flex flex-col justify-end items-start text-start p-6 md:p-10">
                <span
                  className="text-[9px] md:text-[10px] tracking-[0.28em] uppercase font-semibold mb-2 md:mb-3"
                  style={{ color: "#D7B94B" }}
                >
                  360° Campaigns
                </span>
                <h2
                  className="text-white font-black leading-tight tracking-tight"
                  style={{
                    fontSize: "clamp(2rem, 3.8vw, 3.4rem)",
                    fontFamily: "var(--font-heebo)",
                  }}
                >
                  קמפיינים.
                </h2>
              </div>
            </Link>
          </div>
        </FadeIn>

      </div>
    </div>
    </div>
  );
}
