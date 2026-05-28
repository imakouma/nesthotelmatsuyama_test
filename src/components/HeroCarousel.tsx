"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/static-data";

function HeroSlide({
  src,
  index,
  active,
}: {
  src: string;
  index: number;
  active: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const gradients = [
    "from-slate-700 via-slate-600 to-slate-800",
    "from-blue-900 via-blue-800 to-slate-900",
    "from-indigo-900 via-slate-800 to-slate-900",
    "from-teal-900 via-slate-800 to-slate-900",
  ];

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {!failed && (
        <Image
          src={src}
              alt="nest HOTEL Matsuyama"
          fill
          className="object-cover"
          priority={index === 0}
          sizes="100vw"
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center`}
        >
          <span className="text-white/40 text-sm">ヒーロー画像 {index + 1}</span>
        </div>
      )}
    </div>
  );
}

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const images = siteConfig.heroImages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative bg-gray-900">
      <div className="relative h-96 sm:h-[500px] overflow-hidden">
        {images.map((src, index) => (
          <HeroSlide
            key={src}
            src={src}
            index={index}
            active={index === current}
          />
        ))}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
          <div className="text-center p-8 sm:p-12">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-2xl">
              ホテル館内のご案内
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
