import Image from "next/image";
import Link from "next/link";
import { couponConfig } from "@/lib/static-data";

const stripFallbacks = [
  "from-amber-900/90 to-orange-950",
  "from-stone-700/90 to-stone-900",
  "from-red-900/80 to-amber-950",
];

export function CouponBanner() {
  return (
    <Link
      href="/coupon"
      className="relative mt-6 sm:mt-8 block w-full overflow-hidden rounded-xl border border-gray-200 min-h-[100px] sm:min-h-[120px] md:min-h-[140px] shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="absolute inset-0 grid grid-cols-3">
        {couponConfig.stripImages.map((src, index) => (
          <div
            key={src}
            className={`relative bg-gradient-to-br ${stripFallbacks[index % stripFallbacks.length]} ${
              index < 2 ? "border-r border-white/30" : ""
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 33vw, 400px"
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <span className="text-white font-bold text-sm sm:text-base md:text-lg drop-shadow-md">
          {couponConfig.bannerTitleLine1}
        </span>
        <span className="text-white font-bold text-base sm:text-lg md:text-xl mt-1 drop-shadow-md">
          {couponConfig.bannerTitleLine2}
        </span>
      </div>
    </Link>
  );
}
