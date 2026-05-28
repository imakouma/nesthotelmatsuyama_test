"use client";

import { languages } from "@/lib/static-data";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Locale } from "@/lib/static-data";

type Props = {
  compact?: boolean;
};

export function LanguageSwitcher({ compact }: Props) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={`flex shrink-0 items-center flex-nowrap ${
        compact
          ? "space-x-0.5 sm:space-x-1"
          : "space-x-0 sm:space-x-0.5 md:space-x-1"
      } relative`}
    >
      {languages.map((lang) => {
        const isActive =
          lang.id !== "other" && lang.id === locale;
        const isJa = lang.id === "ja" && locale === "ja";

        return (
          <button
            key={lang.label}
            type="button"
            className={`flex flex-col items-center rounded transition-colors ${
              compact
                ? "p-0.5 sm:p-1"
                : "p-0.5 sm:p-1 md:p-1.5"
            } ${isActive || isJa ? "bg-blue-50" : "hover:bg-gray-50"}`}
            title={lang.label}
            onClick={() => {
              if (lang.id !== "other") {
                setLocale(lang.id as Locale);
              }
            }}
          >
            <span
              className={`flex items-center justify-center leading-none ${
                compact
                  ? "h-5 w-5 text-base sm:h-6 sm:w-6 sm:text-lg"
                  : "h-5 w-5 text-base sm:h-6 sm:w-6 md:h-8 md:w-8 sm:text-lg md:text-2xl"
              }`}
            >
              {lang.flag}
            </span>
            <span
              className={`text-gray-700 leading-tight mt-0.5 ${
                compact
                  ? "text-[8px] sm:text-[10px]"
                  : "text-[8px] sm:text-[10px] md:text-xs"
              }`}
            >
              {lang.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
