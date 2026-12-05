"use client";

import { useSettings } from "@/lib/settings";

/** A drawn stand-in for the photographed paper. Synthetic: no real document is shown. */
export function SampleScan({ hand = "৩০/৬/২৭ ?" }: { hand?: string }) {
  const { t } = useSettings();
  return (
    <figure className="mt-4">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-[#fbf8f1] p-4 shadow-inner">
        <div className="absolute inset-2 rounded-xl border-4 border-double border-[#cfc6b4]" aria-hidden />
        <div className="relative space-y-2.5 px-3 py-2">
          <div className="mx-auto h-3 w-1/2 rounded bg-[#3b3a36]/70" />
          <div className="mx-auto h-2.5 w-1/3 rounded bg-[#3b3a36]/40" />
          {[70, 55, 80, 62].map((w, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-2 w-20 rounded bg-[#3b3a36]/35" />
              <div className="h-2 rounded bg-[#3b3a36]/60" style={{ width: `${w}%` }} />
            </div>
          ))}
          <div className="flex items-center gap-3">
            <div className="h-2 w-20 rounded bg-[#3b3a36]/35" />
            <div className="rounded-md border-2 border-brand px-2 py-0.5 font-[cursive] text-sm text-[#2b3a8a]">
              {hand}
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <div className="h-10 w-10 rounded-full border-2 border-[#7a5ea8]/50" />
          </div>
        </div>
      </div>
      <figcaption className="mt-1 text-xs text-muted">{t("docs.cropNote")}</figcaption>
    </figure>
  );
}

/**
 * The cropped part of the photo where a value was read (synthetic).
 * With `hand`, it shows handwriting the contractor must type in.
 */
export function Crop({ hand }: { hand?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex h-11 shrink-0 items-center overflow-hidden rounded-md border border-[#cfc6b4] bg-[#fbf8f1] px-2 ${hand ? "w-28" : "w-24"}`}
    >
      {hand ? (
        <span className="line-clamp-2 font-[cursive] text-[13px] leading-tight text-[#2b3a8a]">{hand}</span>
      ) : (
        <>
          <span className="absolute left-2 top-2.5 h-1.5 w-14 rounded bg-[#3b3a36]/50" />
          <span className="absolute left-2 top-6 h-1.5 w-9 rounded bg-[#3b3a36]/35" />
        </>
      )}
      <span className="absolute inset-0 rounded-md ring-2 ring-inset ring-brand/50" />
    </span>
  );
}
