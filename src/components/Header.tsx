import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { siteConfig } from "@/lib/static-data";

export function Header() {
  return (
    <header className="bg-white/98 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-1 sm:gap-2">
          <Link
            href="/"
            className="flex items-center shrink-0 min-w-0 flex-1 sm:flex-none hover:opacity-90 transition-opacity"
            aria-label="館内案内トップへ"
          >
            <Image
              src={siteConfig.logoSrc}
              alt={`${siteConfig.brandName} ${siteConfig.hotelName}`}
              width={271}
              height={53}
              priority
              className="h-9 sm:h-11 md:h-12 w-auto max-w-[min(100%,240px)] sm:max-w-none object-contain object-left"
            />
          </Link>
          <div className="flex items-center shrink-0 space-x-0.5 sm:space-x-1 md:space-x-2 lg:space-x-3 flex-nowrap">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
