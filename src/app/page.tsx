import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/static-data";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f9f2d4]">
      <Header />
      <HeroCarousel />
      <ServiceGrid />
      <section className="bg-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            {siteConfig.thankYouMessage.split("。")[0]}。
            <br className="hidden sm:block" />
            {siteConfig.thankYouMessage.split("。").slice(1).join("。")}
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
