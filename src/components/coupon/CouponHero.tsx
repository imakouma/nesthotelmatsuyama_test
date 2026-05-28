import Image from "next/image";
import Link from "next/link";
import { couponConfig, siteConfig } from "@/lib/static-data";

export function CouponHero() {
  return (
    <section className="mb-6 -mx-4 sm:-mx-6 relative">
      <div className="relative w-full overflow-hidden aspect-[4/3] max-h-[380px] bg-[#f9f2d4] sm:max-h-[420px]">
        <div className="relative mx-auto h-full max-w-full aspect-4/3 flex items-center justify-center bg-gradient-to-br from-[#5c2d2d] via-[#304E84] to-[#90846c]">
          <Image
            src={couponConfig.heroImage}
            alt="飲食店クーポン"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
          />
        </div>
        <Link
          href="/"
          className="hidden sm:flex absolute left-4 top-4 z-10 flex-col items-center gap-2 transition-opacity hover:opacity-90"
        >
          <Image
            src={siteConfig.logoSrc}
            alt=""
            width={112}
            height={112}
            className="h-24 w-auto max-w-[140px] shrink-0 object-contain drop-shadow-md"
          />
          <span className="text-center text-sm font-semibold leading-tight text-white drop-shadow-md">
            ← 館内案内に戻る
          </span>
        </Link>
      </div>
    </section>
  );
}
