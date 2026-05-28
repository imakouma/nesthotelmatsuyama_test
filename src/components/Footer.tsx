import Image from "next/image";
import { siteConfig } from "@/lib/static-data";

export function Footer() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed&hl=ja&z=17`;

  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2 flex flex-col items-center text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              {siteConfig.hotelName}
              <br />
              <span className="text-base sm:text-lg font-semibold text-gray-700">
                {siteConfig.brandName}
              </span>
            </h3>
            <div className="space-y-2 text-sm text-gray-700 mb-6">
              <p>
                {siteConfig.postalCode}
                <br />
                {siteConfig.address}
              </p>
              <p>{siteConfig.phone}</p>
            </div>
            <div className="mt-6 inline-flex flex-col items-center space-y-2">
              <a
                href={siteConfig.officialLogoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="ネストホテル松山 公式サイト（新しいタブ）"
              >
                <Image
                  src={siteConfig.logoSrc}
                  alt={siteConfig.brandName}
                  width={271}
                  height={53}
                  className="h-10 w-auto object-contain"
                />
              </a>
              <a
                href={siteConfig.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-gray-900 hover:opacity-80 transition-opacity"
              >
                公式HPはこちら
              </a>
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="w-full h-64 sm:h-80 bg-gray-200 rounded-lg overflow-hidden border border-gray-300 shadow-sm">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                title={`${siteConfig.hotelName} ${siteConfig.brandName}`}
              />
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-xs text-gray-500">
            {siteConfig.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
