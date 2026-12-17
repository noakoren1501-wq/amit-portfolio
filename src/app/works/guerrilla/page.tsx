import FadeIn from "@/components/FadeIn";
import Carousel from "@/components/Carousel";
import ClickableImage from "@/components/ClickableImage";
import BackButton from "@/components/BackButton";

export default function GuerrillaPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-32">

      {/* ── HEADER ── */}
      <div className="pt-20 pb-16 border-b border-[#E6E6E4]">
        <FadeIn>
          <span
            className="text-xs tracking-[0.22em] uppercase font-semibold"
            style={{ color: "#D7B94B" }}
          >
            עבודות / גרילה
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
            גרילה.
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
          PROJECT 1 — פנגו
          Desktop RTL: text (32%) visual-right | carousel (68%) visual-left
          Mobile: title → desc → carousel
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20 border-b border-[#E6E6E4]">

          {/* Mobile header */}
          <div className="md:hidden mb-7">
            <span
              className="block text-xs tracking-[0.3em] uppercase font-semibold mb-5"
              style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
            >
              01
            </span>
            <h2
              className="font-black text-[#1A1A1A]"
              style={{ fontSize: "clamp(1.8rem, 5vw, 2.4rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
            >
              פנגו
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)" }}
            >
              ברגע שמסיימים לחנות, אנשים שוכחים להפעיל פנגו. המהלך מזכיר להם — ברגע האחרון.
            </p>
          </div>

          {/* Desktop: RTL flex — text right (first), carousel left (second) */}
          <div className="flex flex-col md:flex-row md:gap-10 md:items-center">

            {/* Text — visual right on desktop */}
            <div className="hidden md:flex md:flex-col md:w-[32%] md:justify-center">
              <span
                className="block text-xs tracking-[0.3em] uppercase font-semibold mb-6"
                style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
              >
                01
              </span>
              <h2
                className="font-black text-[#1A1A1A]"
                style={{ fontSize: "clamp(1.8rem, 2.8vw, 2.6rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
              >
                פנגו
              </h2>
              <p
                className="mt-5 text-base leading-relaxed"
                style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)", maxWidth: "28ch" }}
              >
                ברגע שמסיימים לחנות, אנשים שוכחים להפעיל פנגו. המהלך מזכיר להם — ברגע האחרון.
              </p>
            </div>

            {/* Carousel — visual left on desktop, full width on mobile */}
            <div className="md:w-[68%]">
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
          Desktop RTL REVERSED: image (50%) visual-right | text (50%) visual-left
          Mobile: title → desc → image
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20 border-b border-[#E6E6E4]">

          {/* Mobile header */}
          <div className="md:hidden mb-7">
            <span
              className="block text-xs tracking-[0.3em] uppercase font-semibold mb-5"
              style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
            >
              02
            </span>
            <h2
              className="font-black text-[#1A1A1A]"
              style={{ fontSize: "clamp(1.8rem, 5vw, 2.4rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
            >
              הלפרין
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)" }}
            >
              מתישהו כולנו נצטרך משקפיים. הזמן מתקתק — ושעוני התחנה נראים כמו עדשות.
            </p>
          </div>
          <div className="md:hidden">
            <ClickableImage
              src="/images/guerrilla/halperin.jpg"
              alt="הלפרין – משקפיים ענק בתחנת רכבת"
              width={900}
              height={1200}
              sizes="(max-width: 768px) 100vw, 576px"
              className="w-full h-auto object-contain max-h-[80vh]"
            />
          </div>

          {/* Desktop: RTL flex — image first (visual right), text second (visual left) */}
          <div className="hidden md:flex md:flex-row md:gap-14 md:items-center">

            {/* Image — visual RIGHT (first child in RTL) */}
            <div className="md:w-[50%]">
              <ClickableImage
                src="/images/guerrilla/halperin.jpg"
                alt="הלפרין – משקפיים ענק בתחנת רכבת"
                width={900}
                height={1200}
                sizes="(max-width: 768px) 100vw, 580px"
                className="w-full h-auto object-contain max-h-[72vh]"
              />
            </div>

            {/* Text — visual LEFT (second child in RTL) */}
            <div className="md:w-[50%]">
              <span
                className="block text-xs tracking-[0.3em] uppercase font-semibold mb-6"
                style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
              >
                02
              </span>
              <h2
                className="font-black text-[#1A1A1A]"
                style={{ fontSize: "clamp(1.8rem, 2.8vw, 2.6rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
              >
                הלפרין
              </h2>
              <p
                className="mt-5 text-base leading-relaxed"
                style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)", maxWidth: "32ch" }}
              >
                מתישהו כולנו נצטרך משקפיים. הזמן מתקתק — ושעוני התחנה נראים כמו עדשות.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* ══════════════════════════════════════════════
          PROJECT 3 — Tinder
          Desktop RTL: text (42%) visual-right | carousel (58%) visual-left
          Different proportions from פנגו (32/68)
          Mobile: title → desc → carousel
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20">

          {/* Mobile header */}
          <div className="md:hidden mb-7">
            <span
              className="block text-xs tracking-[0.3em] uppercase font-semibold mb-5"
              style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
            >
              03
            </span>
            <h2
              className="font-black text-[#1A1A1A]"
              style={{ fontSize: "clamp(1.8rem, 5vw, 2.4rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
            >
              Tinder
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)" }}
            >
              כולם פותחים קרטון ביצים לפני שקונים. מתוך ההומור הרווקי של am:pm — Tinder על אריזות הביצים.
            </p>
          </div>

          {/* Desktop: RTL flex — text right (first), carousel left (second) */}
          <div className="flex flex-col md:flex-row md:gap-12 md:items-center">

            {/* Text — visual right (42%) */}
            <div className="hidden md:flex md:flex-col md:w-[42%] md:justify-center">
              <span
                className="block text-xs tracking-[0.3em] uppercase font-semibold mb-6"
                style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
              >
                03
              </span>
              <h2
                className="font-black text-[#1A1A1A]"
                style={{ fontSize: "clamp(1.8rem, 2.8vw, 2.6rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
              >
                Tinder
              </h2>
              <p
                className="mt-5 text-base leading-relaxed"
                style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)", maxWidth: "34ch" }}
              >
                כולם פותחים קרטון ביצים לפני שקונים. מתוך ההומור הרווקי של am:pm — Tinder על אריזות הביצים.
              </p>
            </div>

            {/* Carousel — visual left (58%) */}
            <div className="md:w-[58%]">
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
      <div className="mt-8">
        <BackButton href="/works" label="חזרה לעבודות" />
      </div>

    </div>
  );
}
