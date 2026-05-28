"use client";

import type { ServiceId } from "@/lib/static-data";
import { serviceContents } from "@/lib/static-data";

type Props = {
  serviceId: ServiceId | null;
  onClose: () => void;
};

export function ServiceModal({ serviceId, onClose }: Props) {
  if (!serviceId) return null;

  const content = serviceContents[serviceId];
  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="閉じる"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-white shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 rounded-t-xl">
          <h2
            id="service-modal-title"
            className="text-lg font-bold text-[#304E84]"
          >
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
            aria-label="閉じる"
          >
            ×
          </button>
        </div>
        <div className="px-5 py-6">
          <p className="text-sm sm:text-base text-gray-800 leading-relaxed whitespace-pre-line">
            {content.body}
          </p>
        </div>
      </div>
    </div>
  );
}
