import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Carousel from "@/components/Carousel";
import styles from "./dark.module.css";

const F = "var(--font-heebo)";
const ACCENT = "#D7B94B";
const TEXT = "#EDE9E3";
const MUTED = "rgba(237,233,227,0.52)";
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

const shokoImages = [
  { src: "/images/print/lemon-waffle-1.jpg", alt: "שוקו בשקית – מודעה 1" },
];

const stainImages = [
  { src: "/images/print/stain-remover-1.jpg", alt: "מסיר כתמים – מודעה 1" },
  { src: "/images/print/stain-remover-2.jpg", alt: "מסיר כתמים – מודעה 2" },
  { src: "/images/print/stain-remover-3.jpg", alt: "מסיר כתמים – מודעה 3" },
  { src: "/images/print/stain-remover-4.jpg", alt: "מסיר כתמים – מודעה 4" },
];

const shampooImages = [
  { src: "/images/print/shampoo-1.jpg", alt: "שמפו – מודעה 1" },
  { src: "/images/print/shampoo-2.jpg", alt: "שמפו – מודעה 2" },
  { src: "/images/print/shampoo-3.jpg", alt: "שמפו – מודעה 3" },
];

export default function PrintPage() {
  return (
    <div style={BG}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-40">

        {/* ── HEADER ── */}
        <div className="pt-20 pb-20 border-b border-white/[0.07]">
          <FadeIn>
            <span className="text-[11px] tracking-[0.35em] uppercase font-semibold" style={{ color: ACCENT, fontFamily: F }}>
              עבודות / מודעות
            </span>
          </FadeIn>
          <FadeIn delay={80}>
            <h1
              className="font-black leading-[1.0] tracking-tight mt-5"
              style={{ fontSize: "clamp(5rem, 11vw, 10rem)", color: TEXT, fontFamily: F }}
            >
              מודעות.
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p className="mt-6 text-[11px] tracking-[0.35em] uppercase font-semibold" style={{ color: DIM, fontFamily: F }}>
              3 פרויקטים
            </p>
          </FadeIn>
        </div>

        {/* ══════════════════════════════════════════════
            PROJECT 1 — שוקו בשקית
            Pattern A: text visual-right (38%) | carousel visual-left (62%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28 border-b border-white/[0.07]">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4" style={{ color: ACCENT, fontFamily: F }}>01</span>
              <h2 className="font-black" style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: TEXT, fontFamily: F, lineHeight: 1.1 }}>
                שוקו בשקית
              </h2>
              <p className="mt-4 text-lg leading-[1.75]" style={{ color: MUTED, fontFamily: F }}>
                אי אפשר להניח את השקית כי היא תישפך.
              </p>
            </div>

            {/* Desktop RTL — text first (visual right), carousel second (visual left) */}
            <div className="flex flex-col md:flex-row md:gap-14 md:items-center">
              <div className="hidden md:flex md:flex-col md:w-[38%] md:justify-center md:pe-4">
                <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6" style={{ color: ACCENT, fontFamily: F }}>01</span>
                <h2 className="font-black" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: TEXT, fontFamily: F, lineHeight: 1.08 }}>
                  שוקו בשקית
                </h2>
                <p className="mt-6 text-lg leading-[1.8]" style={{ color: MUTED, fontFamily: F, maxWidth: "26ch" }}>
                  אי אפשר להניח את השקית כי היא תישפך.
                </p>
              </div>
              <div className={`md:w-[62%] ${styles.carousel}`}>
                <Carousel images={shokoImages} />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ══════════════════════════════════════════════
            PROJECT 2 — מסיר כתמים
            Pattern B: carousel visual-right (62%) | text visual-left (38%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28 border-b border-white/[0.07]">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4" style={{ color: ACCENT, fontFamily: F }}>02</span>
              <h2 className="font-black" style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: TEXT, fontFamily: F, lineHeight: 1.1 }}>
                מסיר כתמים
              </h2>
              <p className="mt-4 text-lg leading-[1.75]" style={{ color: MUTED, fontFamily: F }}>
                סדרת מודעות פרינט טיפוגרפית על הרגע שהבגד אוכל איתך.
              </p>
            </div>
            <div className={`md:hidden ${styles.carousel}`}>
              <Carousel images={stainImages} />
            </div>

            {/* Desktop RTL — carousel first (visual right), text second (visual left) */}
            <div className="hidden md:flex md:flex-row md:gap-14 md:items-center">
              <div className={`md:w-[62%] ${styles.carousel}`}>
                <Carousel images={stainImages} />
              </div>
              <div className="md:w-[38%] md:ps-4">
                <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6" style={{ color: ACCENT, fontFamily: F }}>02</span>
                <h2 className="font-black" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: TEXT, fontFamily: F, lineHeight: 1.08 }}>
                  מסיר כתמים
                </h2>
                <p className="mt-6 text-lg leading-[1.8]" style={{ color: MUTED, fontFamily: F, maxWidth: "26ch" }}>
                  סדרת מודעות פרינט טיפוגרפית על הרגע שהבגד אוכל איתך.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* ══════════════════════════════════════════════
            PROJECT 3 — שמפו 2 ב-1
            Pattern A: text visual-right (38%) | carousel visual-left (62%)
            ══════════════════════════════════════════════ */}
        <FadeIn>
          <div className="py-24 md:py-28">

            {/* Mobile */}
            <div className="md:hidden mb-8">
              <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-4" style={{ color: ACCENT, fontFamily: F }}>03</span>
              <h2 className="font-black" style={{ fontSize: "clamp(2.2rem, 7vw, 3rem)", color: TEXT, fontFamily: F, lineHeight: 1.1 }}>
                שמפו 2 ב־1
              </h2>
              <p className="mt-4 text-lg leading-[1.75]" style={{ color: MUTED, fontFamily: F }}>
                לגברים קשה לבצע שתי פעולות במקביל. מזל שיש שמפו 2 ב־1.
              </p>
            </div>

            {/* Desktop RTL — text first (visual right), carousel second (visual left) */}
            <div className="flex flex-col md:flex-row md:gap-14 md:items-center">
              <div className="hidden md:flex md:flex-col md:w-[38%] md:justify-center md:pe-4">
                <span className="block text-[11px] tracking-[0.35em] uppercase font-bold mb-6" style={{ color: ACCENT, fontFamily: F }}>03</span>
                <h2 className="font-black" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: TEXT, fontFamily: F, lineHeight: 1.08 }}>
                  שמפו 2 ב־1
                </h2>
                <p className="mt-6 text-lg leading-[1.8]" style={{ color: MUTED, fontFamily: F, maxWidth: "26ch" }}>
                  לגברים קשה לבצע שתי פעולות במקביל. מזל שיש שמפו 2 ב־1.
                </p>
              </div>
              <div className={`md:w-[62%] ${styles.carousel}`}>
                <Carousel images={shampooImages} />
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
