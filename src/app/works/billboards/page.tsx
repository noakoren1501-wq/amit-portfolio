import FadeIn from "@/components/FadeIn";
import Carousel from "@/components/Carousel";
import ClickableImage from "@/components/ClickableImage";
import BackButton from "@/components/BackButton";

const ketchupImages = [
  { src: "/images/billboards/ketchup-1.jpg", alt: "אסם קטשופ – שלט חוצות 1" },
  { src: "/images/billboards/ketchup-2.jpg", alt: "אסם קטשופ – שלט חוצות 2" },
  { src: "/images/billboards/ketchup-3.jpg", alt: "אסם קטשופ – שלט חוצות 3" },
];

export default function BillboardsPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-16 pb-32">

      {/* ── HEADER ── */}
      <div className="pt-20 pb-16 border-b border-[#E6E6E4]">
        <FadeIn>
          <span
            className="text-xs tracking-[0.22em] uppercase font-semibold"
            style={{ color: "#D7B94B" }}
          >
            עבודות / שלטי חוצות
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
            שלטי חוצות.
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

      {/* ── PROJECT 1: אסם קטשופ — Carousel dominant ── */}
      <FadeIn>
        <div className="py-20 border-b border-[#E6E6E4]">

          {/* Carousel — wide, leads the section */}
          <div className="w-full md:w-[90%]">
            <Carousel images={ketchupImages} />
          </div>

          {/* Text below the carousel */}
          <div className="mt-10 md:mt-12 md:w-[70%]">
            <h2
              className="font-black text-[#1A1A1A]"
              style={{
                fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
                fontFamily: "var(--font-heebo)",
                lineHeight: 1.1,
              }}
            >
              קטשופ &quot;אסם&quot;
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{
                color: "rgba(26,26,26,0.55)",
                fontFamily: "var(--font-heebo)",
                maxWidth: "52ch",
              }}
            >
              יש אנשים שלא מתחילים ארוחה בלי קטשופ. אחרים בוחרים מאכלים רק כדי לשים עליהם קטשופ.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* ── PROJECT 2: תחתונים מחטבים — text + image side by side ── */}
      <FadeIn>
        <div className="py-20">

          {/* Desktop: RTL flex — text on right (40%), image on left (60%) */}
          {/* Mobile: stacked — image first, text below */}
          <div className="flex flex-col-reverse md:flex-row md:gap-16 md:items-center">

            {/* Image — 60% on desktop, full width on mobile */}
            <div className="mt-8 md:mt-0 md:w-[58%]">
              <ClickableImage
                src="/images/billboards/shapewear.jpg"
                alt="המחטב – שלט חוצות"
                width={900}
                height={1200}
                sizes="(max-width: 768px) 100vw, 640px"
                className="w-full h-auto object-contain max-h-[80vh]"
              />
            </div>

            {/* Text — 40% on desktop */}
            <div className="md:w-[42%]">
              <h2
                className="font-black text-[#1A1A1A]"
                style={{
                  fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
                  fontFamily: "var(--font-heebo)",
                  lineHeight: 1.1,
                }}
              >
                תחתונים מחטבים
              </h2>
              <p
                className="mt-4 text-base leading-relaxed"
                style={{
                  color: "rgba(26,26,26,0.55)",
                  fontFamily: "var(--font-heebo)",
                  maxWidth: "38ch",
                }}
              >
                המחטב &quot;מוריד מידה&quot; — אז האות XL הופכת ל־L.
              </p>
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
