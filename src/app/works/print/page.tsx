import FadeIn from "@/components/FadeIn";
import Carousel from "@/components/Carousel";
import BackButton from "@/components/BackButton";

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
    <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-32">

      {/* ── HEADER ── */}
      <div className="pt-20 pb-16 border-b border-[#E6E6E4]">
        <FadeIn>
          <span
            className="text-xs tracking-[0.22em] uppercase font-semibold"
            style={{ color: "#D7B94B" }}
          >
            עבודות / מודעות
          </span>
        </FadeIn>
        <FadeIn delay={80}>
          <h1
            className="font-black leading-[1.04] tracking-tight mt-3"
            style={{
              fontSize: "clamp(4rem, 9vw, 8rem)",
              color: "#1A1A1A",
              fontFamily: "var(--font-heebo)",
            }}
          >
            מודעות.
          </h1>
        </FadeIn>
        <FadeIn delay={160}>
          <p
            className="mt-5 text-xs tracking-[0.28em] uppercase font-semibold"
            style={{ color: "rgba(26,26,26,0.35)", fontFamily: "var(--font-heebo)" }}
          >
            3 פרויקטים
          </p>
        </FadeIn>
      </div>

      {/* ══════════════════════════════════════════════
          PROJECT 1 — שוקו בשקית
          Image leads — wide and dominant, text below
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20 border-b border-[#E6E6E4]">

          {/* Project index */}
          <span
            className="block text-xs tracking-[0.3em] uppercase font-semibold mb-8"
            style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
          >
            01
          </span>

          {/* Full-width image */}
          <div className="w-full md:w-[82%]">
            <Carousel images={shokoImages} />
          </div>

          {/* Text below, slightly inset on desktop */}
          <div className="mt-10 md:mt-12 md:w-[55%]">
            <h2
              className="font-black text-[#1A1A1A]"
              style={{
                fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)",
                fontFamily: "var(--font-heebo)",
                lineHeight: 1.1,
              }}
            >
              שוקו בשקית
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{
                color: "rgba(26,26,26,0.55)",
                fontFamily: "var(--font-heebo)",
                maxWidth: "44ch",
              }}
            >
              אי אפשר להניח את השקית כי היא תישפך.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* ══════════════════════════════════════════════
          PROJECT 2 — מסיר כתמים
          Desktop: text right (40%) | carousel left (60%)
          Mobile: title → description → carousel
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20 border-b border-[#E6E6E4]">

          {/* Mobile: index + title + description first */}
          <div className="md:hidden mb-8">
            <span
              className="block text-xs tracking-[0.3em] uppercase font-semibold mb-6"
              style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
            >
              02
            </span>
            <h2
              className="font-black text-[#1A1A1A]"
              style={{
                fontSize: "clamp(1.8rem, 5vw, 2.4rem)",
                fontFamily: "var(--font-heebo)",
                lineHeight: 1.1,
              }}
            >
              מסיר כתמים
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)" }}
            >
              סדרת מודעות פרינט טיפוגרפית על הרגע שהבגד אוכל איתך.
            </p>
          </div>

          {/* Desktop: side-by-side RTL layout */}
          {/* In RTL flex-row: first child → visual right, second → visual left */}
          <div className="flex flex-col md:flex-row md:gap-14 md:items-start">

            {/* Text — right side on desktop (hidden on mobile, shown above) */}
            <div className="hidden md:block md:w-[36%] pt-2">
              <span
                className="block text-xs tracking-[0.3em] uppercase font-semibold mb-8"
                style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
              >
                02
              </span>
              <h2
                className="font-black text-[#1A1A1A]"
                style={{
                  fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)",
                  fontFamily: "var(--font-heebo)",
                  lineHeight: 1.1,
                }}
              >
                מסיר כתמים
              </h2>
              <p
                className="mt-5 text-base leading-relaxed"
                style={{
                  color: "rgba(26,26,26,0.55)",
                  fontFamily: "var(--font-heebo)",
                  maxWidth: "30ch",
                }}
              >
                סדרת מודעות פרינט טיפוגרפית על הרגע שהבגד אוכל איתך.
              </p>
            </div>

            {/* Carousel — left side on desktop, full width on mobile */}
            <div className="md:w-[64%]">
              <Carousel images={stainImages} />
            </div>

          </div>
        </div>
      </FadeIn>

      {/* ══════════════════════════════════════════════
          PROJECT 3 — שמפו
          Carousel wide with decorative number, text below offset
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20">

          {/* Large decorative "03" — barely visible */}
          <div className="flex items-baseline gap-6 mb-8">
            <span
              className="text-xs tracking-[0.3em] uppercase font-semibold"
              style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
            >
              03
            </span>
            {/* Title inline with the number on desktop */}
            <h2
              className="hidden md:block font-black text-[#1A1A1A]"
              style={{
                fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)",
                fontFamily: "var(--font-heebo)",
                lineHeight: 1.1,
              }}
            >
              שמפו 2 ב־1
            </h2>
          </div>

          {/* Mobile: title */}
          <h2
            className="md:hidden font-black text-[#1A1A1A] mb-6"
            style={{
              fontSize: "clamp(1.8rem, 5vw, 2.4rem)",
              fontFamily: "var(--font-heebo)",
              lineHeight: 1.1,
            }}
          >
            שמפו 2 ב־1
          </h2>

          {/* Carousel — dominant, shifted to fill the space */}
          <div className="w-full md:w-[88%] md:me-auto">
            <Carousel images={shampooImages} />
          </div>

          {/* Description below, inset from start */}
          <div className="mt-10 md:mt-12 md:me-auto md:w-[50%] md:ms-[12%]">
            <p
              className="text-base leading-relaxed"
              style={{
                color: "rgba(26,26,26,0.55)",
                fontFamily: "var(--font-heebo)",
                maxWidth: "44ch",
              }}
            >
              לגברים קשה לבצע שתי פעולות במקביל. מזל שיש שמפו 2 ב־1.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* ── BACK ── */}
      <div className="mt-8">
        <BackButton href="/works" label="חזרה לעבודות" />
      </div>

    </div>
  );
}
