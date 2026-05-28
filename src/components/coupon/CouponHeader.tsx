import Link from "next/link";
import { LanguageSwitcher } from "../LanguageSwitcher";

export function CouponHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 shrink items-center gap-2 px-1 transition-opacity hover:opacity-90 hover:underline"
          style={{ color: "#304E84" }}
        >
          <span className="text-sm font-semibold leading-tight">
            ← 館内案内に戻る
          </span>
        </Link>
        <div className="flex-1 min-w-0" aria-hidden="true" />
        <LanguageSwitcher compact />
      </div>
    </header>
  );
}
