import { CouponHeader } from "@/components/coupon/CouponHeader";
import { CouponHero } from "@/components/coupon/CouponHero";
import { CouponRestaurantCard } from "@/components/coupon/CouponRestaurantCard";
import { couponConfig, couponRestaurants } from "@/lib/static-data";

export default function CouponPage() {
  return (
    <div className="min-h-screen bg-[#f9f2d4]">
      <CouponHeader />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <CouponHero />

        <section className="mb-8">
          <p
            className="text-center text-[15px] font-medium leading-relaxed sm:text-base"
            style={{ color: "#c26c36" }}
          >
            {couponConfig.usageNotice}
          </p>
          <p className="mt-1 text-center text-xs text-gray-600">
            {couponConfig.usageFootnote}
          </p>
        </section>

        <section className="-mx-4 grid grid-cols-1 gap-6 sm:-mx-6 md:grid-cols-3 md:items-stretch">
          {couponRestaurants.map((restaurant) => (
            <CouponRestaurantCard key={restaurant.name} restaurant={restaurant} />
          ))}
        </section>
      </main>
    </div>
  );
}
