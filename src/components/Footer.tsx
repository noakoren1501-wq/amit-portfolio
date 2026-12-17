"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="border-t border-[#E6E6E4] py-8 mt-auto">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        {isHome ? (
          <p className="text-sm text-[#1A1A1A]/50 font-[family-name:var(--font-heebo)] text-center">
            © עמית אשתר
          </p>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#1A1A1A]/40 font-[family-name:var(--font-heebo)]">
              © עמית אשתר
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://wa.me/9720534301557"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#1A1A1A]/50 hover:text-[#D7B94B] transition-colors duration-200 font-[family-name:var(--font-heebo)]"
              >
                WhatsApp
              </a>
              <a
                href="mailto:amitashtar283@gmail.com"
                className="text-sm font-medium text-[#1A1A1A]/50 hover:text-[#D7B94B] transition-colors duration-200 font-[family-name:var(--font-heebo)]"
              >
                amitashtar283@gmail.com
              </a>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
