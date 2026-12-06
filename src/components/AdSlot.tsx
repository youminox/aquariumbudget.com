"use client";

import { useEffect } from "react";
import { ADSENSE_CLIENT } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot({
  slot = "auto",
  label = "Advertisement",
  minHeightClass = "min-h-[100px]",
}: {
  slot?: string;
  label?: string;
  minHeightClass?: string;
}) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore if AdSense hasn't loaded yet
    }
  }, []);

  return (
    <div
      className={`my-8 flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-center ${minHeightClass}`}
    >
      <span className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
