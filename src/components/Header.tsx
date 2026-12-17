"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const worksCategories = [
  { label: "כל העבודות", href: "/works" },
  { label: "מודעות", href: "/works/print" },
  { label: "וידאו", href: "/works/films" },
  { label: "סושיאל", href: "/works/social" },
  { label: "שלטי חוצות", href: "/works/billboards" },
  { label: "גרילה", href: "/works/guerrilla" },
  { label: "קמפיינים", href: "/works/marketing" },
];

export default function Header() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHome = pathname === "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#F8F7F2]/85 backdrop-blur-md border-b border-[#E6E6E4] shadow-[0_1px_0_0_rgba(0,0,0,0.04)]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-18 flex items-center justify-between" style={{ height: "72px" }}>

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-[#1A1A1A] hover:text-[#D7B94B] transition-colors duration-250"
          >
            עמית אשתר
          </Link>

          {/* Desktop nav — always visible on md+ */}
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
            <Link
              href="/"
              className={`relative py-1 transition-colors duration-200 hover:text-[#D7B94B] ${
                isActive("/") ? "text-[#D7B94B]" : "text-[#1A1A1A]"
              }`}
            >
              בית
            </Link>

            {/* Works dropdown */}
            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
            >
              <button
                className={`flex items-center gap-1.5 py-1 transition-colors duration-200 hover:text-[#D7B94B] ${
                  isActive("/works") ? "text-[#D7B94B]" : "text-[#1A1A1A]"
                }`}
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
              >
                עבודות
                <svg
                  className={`w-3 h-3 transition-transform duration-250 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="absolute top-full left-0 w-full h-3" />

              <div
                className={`absolute top-[calc(100%+12px)] left-0 w-48 bg-[#F8F7F2] border border-[#E6E6E4] rounded-2xl shadow-lg overflow-hidden transition-all duration-200 origin-top ${
                  dropdownOpen
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
                }`}
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleClose}
              >
                {worksCategories.map((cat, i) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className={`block px-5 py-3 text-sm transition-colors duration-150 hover:bg-[#EEEEE8] hover:text-[#D7B94B] ${
                      i === 0 ? "border-b border-[#E6E6E4] font-semibold" : ""
                    } ${
                      isActive(cat.href) && cat.href !== "/works"
                        ? "text-[#D7B94B]"
                        : pathname === cat.href
                        ? "text-[#D7B94B]"
                        : "text-[#1A1A1A]"
                    }`}
                    onClick={() => setDropdownOpen(false)}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className={`py-1 transition-colors duration-200 hover:text-[#D7B94B] ${
                isActive("/contact") ? "text-[#D7B94B]" : "text-[#1A1A1A]"
              }`}
            >
              צרו קשר
            </Link>
          </nav>

          {/* Mobile: home page keeps full nav as-is; inner pages show hamburger */}
          {isHome ? (
            <nav className="flex md:hidden items-center gap-10 text-sm font-medium">
              <Link
                href="/"
                className={`py-1 transition-colors duration-200 hover:text-[#D7B94B] ${
                  isActive("/") ? "text-[#D7B94B]" : "text-[#1A1A1A]"
                }`}
              >
                בית
              </Link>
              <Link
                href="/works"
                className={`py-1 transition-colors duration-200 hover:text-[#D7B94B] ${
                  isActive("/works") ? "text-[#D7B94B]" : "text-[#1A1A1A]"
                }`}
              >
                עבודות
              </Link>
              <Link
                href="/contact"
                className={`py-1 transition-colors duration-200 hover:text-[#D7B94B] ${
                  isActive("/contact") ? "text-[#D7B94B]" : "text-[#1A1A1A]"
                }`}
              >
                צרו קשר
              </Link>
            </nav>
          ) : (
            <button
              className="flex md:hidden items-center justify-center w-10 h-10 rounded-xl text-[#1A1A1A] hover:bg-[#EEEEE8] transition-colors duration-200"
              onClick={() => setDrawerOpen(true)}
              aria-label="פתח תפריט"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          )}

        </div>
      </header>

      {/* Mobile Drawer — inner pages only */}
      {!isHome && (
        <>
          {/* Backdrop */}
          <div
            className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
              drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer panel — slides from right (RTL start side) */}
          <div
            className="fixed top-0 bottom-0 right-0 z-50 w-72 bg-[#F8F7F2] shadow-2xl flex flex-col transition-transform duration-300 ease-out"
            style={{ transform: drawerOpen ? "translateX(0)" : "translateX(100%)" }}
            role="dialog"
            aria-modal="true"
            aria-label="תפריט ניווט"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E6E6E4]">
              <span className="text-lg font-black text-[#1A1A1A]">עמית אשתר</span>
              <button
                className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#EEEEE8] transition-colors duration-200 text-[#1A1A1A]/60"
                onClick={() => setDrawerOpen(false)}
                aria-label="סגור תפריט"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Drawer nav */}
            <nav className="flex flex-col px-4 py-6 gap-1 flex-1 overflow-y-auto">
              <Link
                href="/"
                className={`px-3 py-3 rounded-xl text-base font-medium transition-colors duration-150 hover:bg-[#EEEEE8] hover:text-[#D7B94B] ${
                  pathname === "/" ? "text-[#D7B94B]" : "text-[#1A1A1A]"
                }`}
                onClick={() => setDrawerOpen(false)}
              >
                בית
              </Link>

              <div className="border-t border-[#E6E6E4] my-3" />

              <p className="text-[10px] tracking-[0.22em] uppercase font-semibold px-3 py-1 mb-1" style={{ color: "#D7B94B" }}>
                עבודות
              </p>

              {worksCategories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 hover:bg-[#EEEEE8] hover:text-[#D7B94B] ${
                    cat.href === "/works"
                      ? "font-semibold"
                      : ""
                  } ${
                    pathname === cat.href ? "text-[#D7B94B]" : "text-[#1A1A1A]/75"
                  }`}
                  onClick={() => setDrawerOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}

              <div className="border-t border-[#E6E6E4] my-3" />

              <Link
                href="/contact"
                className={`px-3 py-3 rounded-xl text-base font-medium transition-colors duration-150 hover:bg-[#EEEEE8] hover:text-[#D7B94B] ${
                  pathname === "/contact" ? "text-[#D7B94B]" : "text-[#1A1A1A]"
                }`}
                onClick={() => setDrawerOpen(false)}
              >
                צרו קשר
              </Link>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
