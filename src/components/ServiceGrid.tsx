"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { serviceItems, type ServiceId } from "@/lib/static-data";
import { CouponBanner } from "./CouponBanner";
import { ServiceModal } from "./ServiceModal";

export function ServiceGrid() {
  const [visible, setVisible] = useState(false);
  const [activeService, setActiveService] = useState<ServiceId | null>(null);

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <>
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {serviceItems.map((item, index) => {
              const baseClass = `p-3 sm:p-4 md:p-6 rounded-lg transition-all duration-700 ease-out flex flex-col items-center justify-center min-h-[100px] sm:min-h-[120px] md:min-h-[140px] ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`;
              const delay = { transitionDelay: `${index * 50}ms` };

              return (
                <button
                  key={item.id}
                  type="button"
                  data-service-id={item.id}
                  className={`${baseClass} bg-white shadow-lg hover:shadow-xl`}
                  style={delay}
                  onClick={() => setActiveService(item.id)}
                >
                  <div className="flex justify-center items-center shrink-0 mb-3 sm:mb-4">
                    <div className="relative flex items-center justify-center shrink-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28">
                      <Image
                        src={item.icon}
                        alt={item.label}
                        width={112}
                        height={112}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-center leading-tight wrap-break-word px-1 text-blue-800">
                    {item.label}
                  </div>
                </button>
              );
            })}

            <Link
              href="/coupon"
              data-service-id="dinner"
              className={`p-3 sm:p-4 md:p-6 rounded-lg transition-all duration-700 ease-out flex flex-col items-center justify-center min-h-[100px] sm:min-h-[120px] md:min-h-[140px] ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              } bg-[#304E84] shadow-lg hover:shadow-xl hover:brightness-105`}
              style={{ transitionDelay: `${serviceItems.length * 50}ms` }}
            >
              <div className="flex justify-center items-center shrink-0 mb-3 sm:mb-4">
                <div className="relative flex items-center justify-center shrink-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28">
                  <Image
                    src="/icon-matome/icon-beer.png"
                    alt="夕食・お得なクーポン"
                    width={112}
                    height={112}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-center leading-tight wrap-break-word px-1 text-white">
                夕食・お得なクーポン
              </div>
            </Link>
          </div>

          <CouponBanner />
        </div>
      </section>

      <ServiceModal
        serviceId={activeService}
        onClose={() => setActiveService(null)}
      />
    </>
  );
}
