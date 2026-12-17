import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const F = "var(--font-heebo)";
const ACCENT = "#D7B94B";
const MUTED = "#EDE9E3";
const DIM   = "rgba(237,233,227,0.20)";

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

export default function FilmsPage() {
  return (
    <div style={BG}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-40">

        {/* ── HEADER ── */}
        <div className="pt-20 pb-20 border-b border-white/[0.07]">
          <FadeIn>
            <span className="text-[11px] tracking-[0.35em] uppercase font-semibold" style={{ color: ACCENT, fontFamily: F }}>
              עבודות / וידאו
            </span>
          </FadeIn>
          <FadeIn delay={80}>
            <h1
              className="font-black leading-[1.0] tracking-tight mt-5"
              style={{ fontSize: "clamp(5rem, 11vw, 10rem)", color: ACCENT, fontFamily: F }}
            >
              וידאו.
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p className="mt-6 text-[11px] tracking-[0.35em] uppercase font-semibold" style={{ color: DIM, fontFamily: F }}>
              2 פרויקטים
            </p>
          </FadeIn>
        </div>

        {/* ══════════════════════════════════════════════
            PROJECT 1 — עגלה של קפה
            Pattern A: text visual-right (38%) | image visual-left (62%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28 border-b border-white/[0.07]">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4" style={{ color: ACCENT, fontFamily: F }}>01</span>
              <h2 className="font-black" style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: ACCENT, fontFamily: F, lineHeight: 1.1 }}>
                עגלה של קפה
              </h2>
              <p className="mt-4 text-lg leading-[1.75]" style={{ color: MUTED, fontFamily: F }}>
                עגלת קפה בעמק חפר. המקום המושלם לזוגות – אבל לא רק.
              </p>
            </div>
            <Link href="/works/films/main-film" className="md:hidden block group">
              <div className="relative h-[60vw] rounded-2xl overflow-hidden">
                <Image
                  src="/images/films/cover.jpg"
                  alt="עגלה של קפה – תמונת כיסוי"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
              </div>
            </Link>

            {/* Desktop RTL — text first (visual right), image second (visual left) */}
            <div className="hidden md:flex md:flex-row md:gap-14 md:items-center">
              <div className="md:w-[38%] md:pe-4">
                <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6" style={{ color: ACCENT, fontFamily: F }}>01</span>
                <h2 className="font-black" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: ACCENT, fontFamily: F, lineHeight: 1.08 }}>
                  עגלה של קפה
                </h2>
                <p className="mt-6 text-lg leading-[1.8]" style={{ color: MUTED, fontFamily: F, maxWidth: "26ch" }}>
                  עגלת קפה בעמק חפר. המקום המושלם לזוגות – אבל לא רק.
                </p>
              </div>
              <Link href="/works/films/main-film" className="md:w-[62%] group">
                <div className="relative h-[400px] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/films/cover.jpg"
                    alt="עגלה של קפה – תמונת כיסוי"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
                </div>
              </Link>
            </div>
          </div>
        </FadeIn>

        {/* ══════════════════════════════════════════════
            PROJECT 2 — המשביר לצרכן
            Pattern B: image visual-right (62%) | text visual-left (38%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4" style={{ color: ACCENT, fontFamily: F }}>02</span>
              <h2 className="font-black" style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: ACCENT, fontFamily: F, lineHeight: 1.1 }}>
                המשביר לצרכן
              </h2>
              <p className="mt-4 text-lg leading-[1.75]" style={{ color: MUTED, fontFamily: F }}>
                גיפט קארד שמאבד ערך בכל תחנה שמנסים לממש אותו.
              </p>
            </div>
            <Link href="/works/films/film-2" className="md:hidden block group">
              <div className="relative h-[60vw] rounded-2xl overflow-hidden">
                <Image
                  src="/images/films/cover-2.jpg"
                  alt="המשביר לצרכן – תמונת כיסוי"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
              </div>
            </Link>

            {/* Desktop RTL — image first (visual right), text second (visual left) */}
            <div className="hidden md:flex md:flex-row md:gap-14 md:items-center">
              <Link href="/works/films/film-2" className="md:w-[62%] group">
                <div className="relative h-[400px] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/films/cover-2.jpg"
                    alt="המשביר לצרכן – תמונת כיסוי"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
                </div>
              </Link>
              <div className="md:w-[38%] md:ps-4">
                <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6" style={{ color: ACCENT, fontFamily: F }}>02</span>
                <h2 className="font-black" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: ACCENT, fontFamily: F, lineHeight: 1.08 }}>
                  המשביר לצרכן
                </h2>
                <p className="mt-6 text-lg leading-[1.8]" style={{ color: MUTED, fontFamily: F, maxWidth: "26ch" }}>
                  גיפט קארד שמאבד ערך בכל תחנה שמנסים לממש אותו.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ── BACK ── */}
        <div className="border-t border-white/[0.07] pt-10">
          <Link
            href="/works"
            className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{ color: MUTED, fontFamily: F }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-[-2px]">
              <path d="M10 3l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            חזרה לעבודות
          </Link>
        </div>

      </div>
    </div>
  );
}
