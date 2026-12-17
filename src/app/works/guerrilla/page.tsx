import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Carousel from "@/components/Carousel";
import ClickableImage from "@/components/ClickableImage";
import styles from "./dark.module.css";

const F = "var(--font-heebo)";
const ACCENT = "#D7B94B";           // existing brand gold
const TEXT = "#EDE9E3";             // warm near-white
const MUTED = "rgba(237,233,227,0.52)";
const DIM   = "rgba(237,233,227,0.20)";

// Layered background: grain + organic warm-yellow pigment spread + charcoal base
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.14'/%3E%3C/svg%3E")`;

const NR = "no-repeat";
const BG: React.CSSProperties = {
  backgroundColor: "#161410",
  backgroundImage: [
    GRAIN,
    // ── TOP zone ──────────────────────────────────────────────────────
    // Main warm pigment smear — broad, flat, top-right
    `radial-gradient(ellipse 820px 320px at 93% 1%,  rgba(215,185,75,0.20) 0%, rgba(195,160,55,0.08) 45%, transparent 70%)`,
    // Deep ochre bloom behind it
    `radial-gradient(ellipse 480px 420px at 82% 7%,  rgba(200,160,55,0.11) 0%, transparent 55%)`,
    // Top-left hint — small anchor of warmth
    `radial-gradient(ellipse 300px 220px at 3%  9%,  rgba(215,185,75,0.09) 0%, transparent 60%)`,

    // ── UPPER-MID zone (between header and project 1) ─────────────────
    // Long diagonal streak across the middle-right
    `radial-gradient(ellipse 880px 130px at 68% 26%, rgba(195,160,50,0.09) 0%, transparent 68%)`,
    // Right edge — vertical warm band
    `radial-gradient(ellipse 340px 500px at 100% 34%,rgba(210,180,65,0.12) 0%, transparent 65%)`,

    // ── MID zone (between project 1 and 2) ────────────────────────────
    // Left side — mustard-gold seeping in
    `radial-gradient(ellipse 440px 580px at 1%  52%, rgba(200,158,52,0.11) 0%, transparent 60%)`,
    // Broad low-opacity smear mid-right
    `radial-gradient(ellipse 560px 260px at 76% 58%, rgba(215,185,75,0.08) 0%, transparent 62%)`,
    // Centre subtle warmth — links the zones
    `radial-gradient(ellipse 650px 180px at 48% 64%, rgba(195,155,48,0.07) 0%, transparent 65%)`,

    // ── BOTTOM zone ───────────────────────────────────────────────────
    // Right bottom — richer, anchors the footer
    `radial-gradient(ellipse 460px 380px at 87% 88%, rgba(215,185,75,0.14) 0%, rgba(185,145,45,0.06) 50%, transparent 70%)`,
    // Left bottom — soft counterpoint
    `radial-gradient(ellipse 270px 210px at 12% 91%, rgba(200,160,55,0.09) 0%, transparent 55%)`,

    // ── Base ──────────────────────────────────────────────────────────
    `linear-gradient(160deg, #1E1B14 0%, #161410 25%, #100F0D 60%, #141210 100%)`,
  ].join(", "),
  backgroundRepeat: `repeat, ${Array(11).fill(NR).join(", ")}`,
  backgroundSize:   `300px 300px, ${Array(11).fill("cover").join(", ")}`,
};

export default function GuerrillaPage() {
  return (
    <div style={BG}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-40">

        {/* ── HEADER ── */}
        <div className="pt-20 pb-20 border-b border-white/[0.07]">
          <FadeIn>
            <span
              className="text-[11px] tracking-[0.35em] uppercase font-semibold"
              style={{ color: ACCENT, fontFamily: F }}
            >
              עבודות / גרילה
            </span>
          </FadeIn>
          <FadeIn delay={80}>
            <h1
              className="font-black leading-[1.0] tracking-tight mt-5"
              style={{ fontSize: "clamp(5rem, 11vw, 10rem)", color: TEXT, fontFamily: F }}
            >
              גרילה.
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p
              className="mt-6 text-[11px] tracking-[0.35em] uppercase font-semibold"
              style={{ color: DIM, fontFamily: F }}
            >
              3 פרויקטים
            </p>
          </FadeIn>
        </div>

        {/* ══════════════════════════════════════════════
            PROJECT 1 — פנגו
            Pattern A: text visual-right (38%) | carousel visual-left (62%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28 border-b border-white/[0.07]">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span
                className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4"
                style={{ color: ACCENT, fontFamily: F }}
              >
                01
              </span>
              <h2
                className="font-black"
                style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: TEXT, fontFamily: F, lineHeight: 1.1 }}
              >
                פנגו
              </h2>
              <p
                className="mt-4 text-lg leading-[1.75]"
                style={{ color: MUTED, fontFamily: F }}
              >
                ברגע שמסיימים לחנות, אנשים שוכחים להפעיל פנגו. המהלך מזכיר להם — ברגע האחרון.
              </p>
            </div>

            {/* Desktop RTL — text first (visual right), carousel second (visual left) */}
            <div className="flex flex-col md:flex-row md:gap-14 md:items-center">
              <div className="hidden md:flex md:flex-col md:w-[38%] md:justify-center md:pe-4">
                <span
                  className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6"
                  style={{ color: ACCENT, fontFamily: F }}
                >
                  01
                </span>
                <h2
                  className="font-black"
                  style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: TEXT, fontFamily: F, lineHeight: 1.08 }}
                >
                  פנגו
                </h2>
                <p
                  className="mt-6 text-lg leading-[1.8]"
                  style={{ color: MUTED, fontFamily: F, maxWidth: "26ch" }}
                >
                  ברגע שמסיימים לחנות, אנשים שוכחים להפעיל פנגו. המהלך מזכיר להם — ברגע האחרון.
                </p>
              </div>
              <div className={`md:w-[62%] ${styles.carousel}`}>
                <Carousel
                  images={[
                    { src: "/images/guerrilla/pango-floor.jpg", alt: "Pango – כתובת על רצפת החניה" },
                    { src: "/images/guerrilla/pango-screen-1.jpg", alt: "Pango – מסך ניווט ברכב" },
                    { src: "/images/guerrilla/pango-screen-2.jpg", alt: "Pango – מסך ניווט ברכב, גרסה שנייה" },
                  ]}
                />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ══════════════════════════════════════════════
            PROJECT 2 — הלפרין
            Pattern B: image visual-right (50%) | text visual-left (50%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28 border-b border-white/[0.07]">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span
                className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4"
                style={{ color: ACCENT, fontFamily: F }}
              >
                02
              </span>
              <h2
                className="font-black"
                style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: TEXT, fontFamily: F, lineHeight: 1.1 }}
              >
                הלפרין
              </h2>
              <p
                className="mt-4 text-lg leading-[1.75]"
                style={{ color: MUTED, fontFamily: F }}
              >
                מתישהו כולנו נצטרך משקפיים. הזמן מתקתק — ושעוני התחנה נראים כמו עדשות.
              </p>
            </div>
            <div className={`md:hidden ${styles.clickable}`}>
              <ClickableImage
                src="/images/guerrilla/halperin.jpg"
                alt="הלפרין – משקפיים ענק בתחנת רכבת"
                width={900}
                height={1200}
                sizes="(max-width: 768px) 100vw, 576px"
                className="w-full h-auto object-contain max-h-[80vh]"
              />
            </div>

            {/* Desktop RTL — image first (visual right), text second (visual left) */}
            <div className="hidden md:flex md:flex-row md:gap-14 md:items-center">
              <div className={`md:w-[50%] ${styles.clickable}`}>
                <ClickableImage
                  src="/images/guerrilla/halperin.jpg"
                  alt="הלפרין – משקפיים ענק בתחנת רכבת"
                  width={900}
                  height={1200}
                  sizes="(max-width: 768px) 100vw, 580px"
                  className="w-full h-auto object-contain max-h-[72vh]"
                />
              </div>
              <div className="md:w-[50%] md:ps-4">
                <span
                  className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6"
                  style={{ color: ACCENT, fontFamily: F }}
                >
                  02
                </span>
                <h2
                  className="font-black"
                  style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: TEXT, fontFamily: F, lineHeight: 1.08 }}
                >
                  הלפרין
                </h2>
                <p
                  className="mt-6 text-lg leading-[1.8]"
                  style={{ color: MUTED, fontFamily: F, maxWidth: "28ch" }}
                >
                  מתישהו כולנו נצטרך משקפיים. הזמן מתקתק — ושעוני התחנה נראים כמו עדשות.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ══════════════════════════════════════════════
            PROJECT 3 — Tinder
            Pattern A: text visual-right (40%) | carousel visual-left (60%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span
                className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4"
                style={{ color: ACCENT, fontFamily: F }}
              >
                03
              </span>
              <h2
                className="font-black"
                style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: TEXT, fontFamily: F, lineHeight: 1.1 }}
              >
                Tinder
              </h2>
              <p
                className="mt-4 text-lg leading-[1.75]"
                style={{ color: MUTED, fontFamily: F }}
              >
                כולם פותחים קרטון ביצים לפני שקונים. מתוך ההומור הרווקי של am:pm — Tinder על אריזות הביצים.
              </p>
            </div>

            {/* Desktop RTL — text first (visual right), carousel second (visual left) */}
            <div className="flex flex-col md:flex-row md:gap-14 md:items-center">
              <div className="hidden md:flex md:flex-col md:w-[40%] md:justify-center md:pe-4">
                <span
                  className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6"
                  style={{ color: ACCENT, fontFamily: F }}
                >
                  03
                </span>
                <h2
                  className="font-black"
                  style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: TEXT, fontFamily: F, lineHeight: 1.08 }}
                >
                  Tinder
                </h2>
                <p
                  className="mt-6 text-lg leading-[1.8]"
                  style={{ color: MUTED, fontFamily: F, maxWidth: "28ch" }}
                >
                  כולם פותחים קרטון ביצים לפני שקונים. מתוך ההומור הרווקי של am:pm — Tinder על אריזות הביצים.
                </p>
              </div>
              <div className={`md:w-[60%] ${styles.carousel}`}>
                <Carousel
                  images={[
                    { src: "/images/guerrilla/tinder.jpg", alt: "Tinder – פרסומת על קרטון ביצים בסופרמרקט" },
                    { src: "/images/guerrilla/tinder-2.jpg", alt: "Tinder – עיצוב קרטון הביצים" },
                  ]}
                />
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
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-200 group-hover:translate-x-[-2px]"
            >
              <path d="M10 3l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            חזרה לעבודות
          </Link>
        </div>

      </div>
    </div>
  );
}
