import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import PageHeader from "@/components/PageHeader";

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
    <div className="max-w-[1280px] mx-auto px-6 md:px-12 pb-24">
      <PageHeader label="" headline="העבודות שלי." />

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
  );
}
