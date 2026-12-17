import FadeIn from "@/components/FadeIn";
import Carousel from "@/components/Carousel";
import ClickableImage from "@/components/ClickableImage";
import BackButton from "@/components/BackButton";

const aiImages = [
  { src: "/images/social/ai-carousel-1.png", alt: "לפעמים גם AI מפספס – שקופית 1" },
  { src: "/images/social/ai-carousel-2.png", alt: "לפעמים גם AI מפספס – שקופית 2" },
  { src: "/images/social/ai-carousel-3.png", alt: "לפעמים גם AI מפספס – שקופית 3" },
  { src: "/images/social/ai-carousel-4.png", alt: "לפעמים גם AI מפפפס – שקופית 4" },
  { src: "/images/social/ai-carousel-5.png", alt: "לפעמים גם AI מפספס – שקופית 5" },
  { src: "/images/social/ai-carousel-6.png", alt: "לפעמים גם AI מפספס – שקופית 6" },
  { src: "/images/social/ai-carousel-7.png", alt: "לפעמים גם AI מפספס – שקופית 7" },
  { src: "/images/social/ai-carousel-8.png", alt: "לפעמים גם AI מפספס – שקופית 8" },
];

export default function SocialPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-32">

      {/* ── HEADER ── */}
      <div className="pt-20 pb-16 border-b border-[#E6E6E4]">
        <FadeIn>
          <span
            className="text-xs tracking-[0.22em] uppercase font-semibold"
            style={{ color: "#D7B94B" }}
          >
            עבודות / סושיאל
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
            סושיאל.
          </h1>
        </FadeIn>
        <FadeIn delay={160}>
          <p
            className="mt-5 text-xs tracking-[0.28em] uppercase font-semibold"
            style={{ color: "rgba(26,26,26,0.35)", fontFamily: "var(--font-heebo)" }}
          >
            2 פרויקטים
          </p>
        </FadeIn>
      </div>

      {/* ══════════════════════════════════════════════
          PROJECT 1 — קול החתולים
          Desktop RTL: text (50%) visual-right | image (50%) visual-left
          Mobile: index → title → desc → image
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
              פוסט לעמותת &quot;קול החתולים&quot;
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)" }}
            >
              פוסט שמעודד לסרס ולעקר חתולים עד גיל חמישה חודשים — כדי &quot;להאריך להם את התוקף&quot;.
            </p>
          </div>
          <div className="md:hidden">
            <ClickableImage
              src="/images/social/cat-voice-cover.jpg"
              alt="יש להם מה להגיד – קול החתולים"
              width={900}
              height={1200}
              sizes="(max-width: 768px) 100vw, 576px"
              className="w-full h-auto object-contain max-h-[80vh]"
            />
          </div>

          {/* Desktop: RTL flex — text first (visual right), image second (visual left) */}
          <div className="hidden md:flex md:flex-row md:gap-16 md:items-center">

            {/* Text — visual right (50%) */}
            <div className="md:w-[50%]">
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
                פוסט לעמותת &quot;קול החתולים&quot;
              </h2>
              <p
                className="mt-5 text-base leading-relaxed"
                style={{ color: "rgba(26,26,26,0.55)", fontFamily: "var(--font-heebo)", maxWidth: "36ch" }}
              >
                פוסט שמעודד לסרס ולעקר חתולים עד גיל חמישה חודשים — כדי &quot;להאריך להם את התוקף&quot;.
              </p>
            </div>

            {/* Image — visual left (50%), constrained height to preserve natural aspect ratio */}
            <div className="md:w-[50%] flex justify-center">
              <div className="w-full max-w-sm">
                <ClickableImage
                  src="/images/social/cat-voice-cover.jpg"
                  alt="יש להם מה להגיד – קול החתולים"
                  width={900}
                  height={1200}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="w-full h-auto object-contain max-h-[72vh]"
                />
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* ══════════════════════════════════════════════
          PROJECT 2 — לפעמים גם AI מפספס
          Title + desc above, wide linear carousel below
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <div className="py-20">

          {/* Header — full width, generous spacing */}
          <div className="mb-12 md:mb-14">
            <span
              className="block text-xs tracking-[0.3em] uppercase font-semibold mb-5"
              style={{ color: "rgba(26,26,26,0.25)", fontFamily: "var(--font-heebo)" }}
            >
              02
            </span>
            <h2
              className="font-black text-[#1A1A1A]"
              style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)", fontFamily: "var(--font-heebo)", lineHeight: 1.1 }}
            >
              לפעמים גם AI מפספס
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{
                color: "rgba(26,26,26,0.55)",
                fontFamily: "var(--font-heebo)",
                maxWidth: "52ch",
              }}
            >
              קרוסלת סושיאל שממחישה בהומור שגם בינה מלאכותית לא תמיד מבינה למה באמת התכוונו.
            </p>
          </div>

          {/* Linear carousel — wide, dominant */}
          <div className="w-full md:w-[92%]">
            <Carousel
              linear
              images={aiImages}
            />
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
