"use client";

import { useMemo, useState } from "react";
import { MapPin, Plus, X } from "lucide-react";
import { DISTRICTS, DIVISIONS, UPAZILAS, type Place } from "@/data/geo";
import { useSettings } from "@/lib/settings";

/**
 * Division → district → upazila picker for "where do you work".
 * Saved values: "d12" = the whole district, "d12/u45" = one upazila in it.
 */
export function PlacePicker() {
  const { lang, t, districts: picked, setProfile } = useSettings();
  const [div, setDiv] = useState("");
  const [dist, setDist] = useState("");
  const [ups, setUps] = useState<string[]>([]); // empty = whole district

  const name = (p: Place) => (lang === "bn" ? p[1] : p[2]);
  const byId = useMemo(() => new Map([...DISTRICTS, ...UPAZILAS].map((p) => [p[0], p])), []);
  const distList = DISTRICTS.filter((d) => d[3] === div);
  const upList = UPAZILAS.filter((u) => u[3] === dist);

  const label = (v: string) => {
    const [d, u] = v.split("/");
    const dp = byId.get(d);
    if (!dp) return null;
    const up = u ? byId.get(u) : undefined;
    return up ? `${name(up)}, ${name(dp)}` : `${name(dp)} · ${t("place.allUpazilas")}`;
  };

  const add = () => {
    if (!dist) return;
    const vals = ups.length ? ups.map((u) => `${dist}/${u}`) : [dist];
    // Choosing the whole district replaces its single upazilas; and vice versa.
    const rest = picked.filter((v) => (ups.length ? v !== dist : v.split("/")[0] !== dist));
    setProfile({ districts: [...rest, ...vals.filter((v) => !rest.includes(v))] });
    setUps([]);
    setDist("");
  };

  const sel =
    "min-h-13 w-full rounded-xl border border-line bg-bg px-3.5 py-3 text-[16px] outline-none focus:border-brand disabled:opacity-50";

  return (
    <div>
      {picked.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {picked.map((v) => {
            const l = label(v);
            if (!l) return null;
            return (
              <span
                key={v}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand px-3 text-[15px] font-semibold text-white"
              >
                <MapPin size={15} /> {l}
                <button
                  type="button"
                  onClick={() => setProfile({ districts: picked.filter((x) => x !== v) })}
                  aria-label={`${t("place.remove")}: ${l}`}
                  className="ml-1 flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/20"
                >
                  <X size={16} />
                </button>
              </span>
            );
          })}
        </div>
      )}

      <div className="grid gap-2 rounded-2xl border border-line p-3">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-muted">① {t("place.division")}</span>
          <select
            value={div}
            onChange={(e) => {
              setDiv(e.target.value);
              setDist("");
              setUps([]);
            }}
            className={sel}
          >
            <option value="">{t("place.chooseDivision")}</option>
            {DIVISIONS.map((d) => (
              <option key={d[0]} value={d[0]}>
                {name(d)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-muted">② {t("place.district")}</span>
          <select
            value={dist}
            disabled={!div}
            onChange={(e) => {
              setDist(e.target.value);
              setUps([]);
            }}
            className={sel}
          >
            <option value="">{t("place.chooseDistrict")}</option>
            {distList.map((d) => (
              <option key={d[0]} value={d[0]}>
                {name(d)}
              </option>
            ))}
          </select>
        </label>

        {dist && (
          <fieldset>
            <legend className="mb-1 text-sm font-semibold text-muted">③ {t("place.upazila")}</legend>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setUps([])}
                aria-pressed={ups.length === 0}
                className={`min-h-10 rounded-full border-2 px-3 text-[15px] font-semibold ${
                  ups.length === 0 ? "border-brand bg-brand-soft text-brand" : "border-line"
                }`}
              >
                {t("place.allUpazilas")}
              </button>
              {upList.map((u) => {
                const on = ups.includes(u[0]);
                return (
                  <button
                    key={u[0]}
                    type="button"
                    onClick={() => setUps(on ? ups.filter((x) => x !== u[0]) : [...ups, u[0]])}
                    aria-pressed={on}
                    className={`min-h-10 rounded-full border-2 px-3 text-[15px] font-semibold ${
                      on ? "border-brand bg-brand-soft text-brand" : "border-line"
                    }`}
                  >
                    {name(u)}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        <button
          type="button"
          disabled={!dist}
          onClick={add}
          className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand font-bold text-white disabled:opacity-40"
        >
          <Plus size={18} /> {t("place.add")}
        </button>
      </div>
      <p className="mt-1 text-xs text-muted">{t("place.note")}</p>
    </div>
  );
}
