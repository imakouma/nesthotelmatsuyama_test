"use client";

import Image from "next/image";

export type CouponRestaurant = {
  name: string;
  imageUrl: string;
  offerHtml: string;
  address: string;
  phone: string;
  hours: string;
  closed?: string;
  notes?: string;
  secondaryVenue?: {
    name: string;
    address: string;
    phone: string;
    hours: string;
    closed?: string;
  };
  mapQuery: string;
};

function MapIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

export function CouponRestaurantCard({ restaurant }: { restaurant: CouponRestaurant }) {
  const openMap = () => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.mapQuery)}`,
      "_blank",
    );
  };

  const offerLines = restaurant.offerHtml.split("\n");

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div
        className="flex items-center justify-center px-4 py-3 text-center text-white font-semibold"
        style={{ backgroundColor: "#315286" }}
      >
        <span className="text-sm sm:text-base">{restaurant.name}</span>
      </div>
      <div className="relative w-full bg-gray-100 min-h-[160px]">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          width={1200}
          height={900}
          className="w-full h-auto object-contain"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent && !parent.querySelector("[data-placeholder]")) {
              const ph = document.createElement("div");
              ph.dataset.placeholder = "true";
              ph.className =
                "flex min-h-[160px] items-center justify-center bg-gray-200 text-gray-400 text-sm";
              ph.textContent = "店舗画像（後で追加）";
              parent.appendChild(ph);
            }
          }}
        />
      </div>
      <div
        className="flex min-h-22 flex-col items-center justify-center px-4 py-4 text-center text-base font-bold leading-snug sm:min-h-24 sm:text-sm"
        style={{ backgroundColor: "#90846c", color: "#EEE3C4" }}
      >
        <span className="block leading-snug">
          <span>{offerLines[0]}</span>
          {offerLines.slice(1).map((line, i) => (
            <span key={i}>
              <br />
              <span className={line.includes("無料") ? "text-white" : ""}>
                {line}
              </span>
            </span>
          ))}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col bg-white px-4 pt-3 pb-3 text-sm text-gray-900">
        <div className="min-h-0 flex-1">
          <div>
            <p className="font-semibold text-gray-900">{restaurant.name}</p>
            <p className="mt-0.5">{restaurant.address}</p>
            <p className="mt-0.5">
              TEL {restaurant.phone}
            </p>
          </div>
          <p className="mt-2 text-xs whitespace-pre-line">{restaurant.hours}</p>
          {restaurant.closed && (
            <p className="mt-0.5 text-xs whitespace-pre-line">
              {restaurant.closed}
            </p>
          )}
          {restaurant.secondaryVenue && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="font-semibold text-gray-900">
                {restaurant.secondaryVenue.name}
              </p>
              <p className="mt-0.5">{restaurant.secondaryVenue.address}</p>
              <p className="mt-0.5">TEL {restaurant.secondaryVenue.phone}</p>
              <p className="mt-1 text-xs whitespace-pre-line">
                {restaurant.secondaryVenue.hours}
              </p>
              {restaurant.secondaryVenue.closed && (
                <p className="mt-0.5 text-xs whitespace-pre-line">
                  {restaurant.secondaryVenue.closed}
                </p>
              )}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={openMap}
          className="mt-4 flex w-full shrink-0 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#F5A623" }}
        >
          <MapIcon />
          MAP
        </button>
      </div>
    </article>
  );
}
