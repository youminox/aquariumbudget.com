"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AmazonStoreRegion,
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import { OPEN_CHAT_EVENT } from "@/lib/site";

interface TankPreset {
  gallons: number;
  label: string;
  dimensions: string;
  tankAndStandCost: number;
  filterCost: number;
  filterWatts: number;
  heaterCost: number;
  heaterWatts: number;
  ledCost: number;
  ledWatts: number;
  substrateDecorCost: number;
  waterKitAndChemInitial: number;
  monthlyFoodCost: number;
  monthlyWaterTreatCost: number;
  monthlyFilterMediaCost: number;
  recommendedFilterQuery: string;
  recommendedHeaterQuery: string;
}

const TANK_PRESETS: TankPreset[] = [
  {
    gallons: 5,
    label: "5 Gal Nano",
    dimensions: '16" × 8" × 10"',
    tankAndStandCost: 45,
    filterCost: 22,
    filterWatts: 3,
    heaterCost: 22,
    heaterWatts: 25,
    ledCost: 24,
    ledWatts: 7,
    substrateDecorCost: 25,
    waterKitAndChemInitial: 38,
    monthlyFoodCost: 2.5,
    monthlyWaterTreatCost: 1.5,
    monthlyFilterMediaCost: 1.5,
    recommendedFilterQuery: "5 gallon aquarium sponge filter kit",
    recommendedHeaterQuery: "25W betta aquarium heater",
  },
  {
    gallons: 10,
    label: "10 Gal Starter",
    dimensions: '20" × 10" × 12"',
    tankAndStandCost: 75,
    filterCost: 34,
    filterWatts: 5,
    heaterCost: 26,
    heaterWatts: 50,
    ledCost: 30,
    ledWatts: 12,
    substrateDecorCost: 38,
    waterKitAndChemInitial: 42,
    monthlyFoodCost: 3.5,
    monthlyWaterTreatCost: 2.2,
    monthlyFilterMediaCost: 2.0,
    recommendedFilterQuery: "AquaClear 20 power filter",
    recommendedHeaterQuery: "EHEIM Jager 50W aquarium heater",
  },
  {
    gallons: 20,
    label: "20 Gal Long",
    dimensions: '30" × 12" × 12"',
    tankAndStandCost: 125,
    filterCost: 42,
    filterWatts: 6,
    heaterCost: 32,
    heaterWatts: 100,
    ledCost: 38,
    ledWatts: 18,
    substrateDecorCost: 55,
    waterKitAndChemInitial: 45,
    monthlyFoodCost: 5.0,
    monthlyWaterTreatCost: 3.0,
    monthlyFilterMediaCost: 2.5,
    recommendedFilterQuery: "AquaClear 50 power filter",
    recommendedHeaterQuery: "EHEIM Jager 100W aquarium heater",
  },
  {
    gallons: 29,
    label: "29 Gal Tall",
    dimensions: '30" × 12" × 18"',
    tankAndStandCost: 165,
    filterCost: 48,
    filterWatts: 8,
    heaterCost: 35,
    heaterWatts: 150,
    ledCost: 45,
    ledWatts: 22,
    substrateDecorCost: 68,
    waterKitAndChemInitial: 48,
    monthlyFoodCost: 6.5,
    monthlyWaterTreatCost: 3.8,
    monthlyFilterMediaCost: 3.0,
    recommendedFilterQuery: "AquaClear 50 aquarium filter",
    recommendedHeaterQuery: "EHEIM Jager 150W aquarium heater",
  },
  {
    gallons: 40,
    label: "40 Gal Breeder",
    dimensions: '36" × 18" × 16"',
    tankAndStandCost: 240,
    filterCost: 68,
    filterWatts: 12,
    heaterCost: 38,
    heaterWatts: 200,
    ledCost: 58,
    ledWatts: 28,
    substrateDecorCost: 95,
    waterKitAndChemInitial: 52,
    monthlyFoodCost: 8.5,
    monthlyWaterTreatCost: 4.8,
    monthlyFilterMediaCost: 4.0,
    recommendedFilterQuery: "Fluval 207 canister filter",
    recommendedHeaterQuery: "EHEIM Jager 200W aquarium heater",
  },
  {
    gallons: 55,
    label: "55 Gal Standard",
    dimensions: '48" × 13" × 21"',
    tankAndStandCost: 320,
    filterCost: 155,
    filterWatts: 16,
    heaterCost: 44,
    heaterWatts: 250,
    ledCost: 75,
    ledWatts: 36,
    substrateDecorCost: 125,
    waterKitAndChemInitial: 58,
    monthlyFoodCost: 11.0,
    monthlyWaterTreatCost: 6.2,
    monthlyFilterMediaCost: 5.5,
    recommendedFilterQuery: "Fluval 307 canister filter",
    recommendedHeaterQuery: "EHEIM Jager 250W aquarium heater",
  },
  {
    gallons: 75,
    label: "75 Gal Showcase",
    dimensions: '48" × 18" × 21"',
    tankAndStandCost: 460,
    filterCost: 195,
    filterWatts: 20,
    heaterCost: 65,
    heaterWatts: 300,
    ledCost: 95,
    ledWatts: 45,
    substrateDecorCost: 165,
    waterKitAndChemInitial: 64,
    monthlyFoodCost: 14.5,
    monthlyWaterTreatCost: 8.0,
    monthlyFilterMediaCost: 7.0,
    recommendedFilterQuery: "Fluval 407 canister filter",
    recommendedHeaterQuery: "EHEIM Jager 300W aquarium heater",
  },
  {
    gallons: 125,
    label: "125 Gal Monster",
    dimensions: '72" × 18" × 22"',
    tankAndStandCost: 820,
    filterCost: 340,
    filterWatts: 42,
    heaterCost: 95,
    heaterWatts: 500,
    ledCost: 165,
    ledWatts: 72,
    substrateDecorCost: 260,
    waterKitAndChemInitial: 78,
    monthlyFoodCost: 22.0,
    monthlyWaterTreatCost: 12.5,
    monthlyFilterMediaCost: 11.0,
    recommendedFilterQuery: "Fluval FX4 canister filter",
    recommendedHeaterQuery: "500W titanium aquarium heater controller",
  },
];

function computeCosts(
  preset: TankPreset,
  kwhRate: number,
  heaterDutyCycle: number,
  ledHoursPerDay: number,
  plantedMode: boolean
) {
  const initialSetup =
    preset.tankAndStandCost +
    preset.filterCost +
    preset.heaterCost +
    preset.ledCost +
    preset.substrateDecorCost * (plantedMode ? 1.35 : 1) +
    preset.waterKitAndChemInitial;

  // Monthly kWh: Filter 24/7, Heater by duty cycle, LED by hours/day
  const filterKwh = (preset.filterWatts * 24 * 30) / 1000;
  const heaterKwh = (preset.heaterWatts * 24 * heaterDutyCycle * 30) / 1000;
  const ledKwh = (preset.ledWatts * ledHoursPerDay * 30) / 1000;
  const totalKwh = filterKwh + heaterKwh + ledKwh;
  const monthlyElectricity = totalKwh * kwhRate;

  const monthlyPlantFert = plantedMode ? Math.max(3, preset.gallons * 0.14) : 0;
  const monthlyTotal =
    monthlyElectricity +
    preset.monthlyFoodCost +
    preset.monthlyWaterTreatCost +
    preset.monthlyFilterMediaCost +
    monthlyPlantFert;

  const firstYearTotal = initialSetup + monthlyTotal * 12;

  return {
    initialSetup: Math.round(initialSetup),
    monthlyElectricity: Number(monthlyElectricity.toFixed(2)),
    monthlyTotal: Number(monthlyTotal.toFixed(2)),
    monthlyKwh: Math.round(totalKwh),
    firstYearTotal: Math.round(firstYearTotal),
    monthlyPlantFert: Number(monthlyPlantFert.toFixed(2)),
  };
}

export default function AquariumCostCalculator() {
  const [primaryGallons, setPrimaryGallons] = useState(20);
  const [compareGallons, setCompareGallons] = useState(55);
  const [kwhRate, setKwhRate] = useState(0.16);
  const [roomTempMode, setRoomTempMode] = useState<"warm" | "average" | "cool">(
    "average"
  );
  const [ledHours, setLedHours] = useState(8);
  const [plantedMode, setPlantedMode] = useState(true);
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const dutyCycle =
    roomTempMode === "warm" ? 0.2 : roomTempMode === "cool" ? 0.45 : 0.3;

  const primaryPreset = useMemo(
    () =>
      TANK_PRESETS.find((t) => t.gallons === primaryGallons) ?? TANK_PRESETS[2],
    [primaryGallons]
  );
  const comparePreset = useMemo(
    () =>
      TANK_PRESETS.find((t) => t.gallons === compareGallons) ?? TANK_PRESETS[5],
    [compareGallons]
  );

  const primaryCalc = useMemo(
    () => computeCosts(primaryPreset, kwhRate, dutyCycle, ledHours, plantedMode),
    [primaryPreset, kwhRate, dutyCycle, ledHours, plantedMode]
  );
  const compareCalc = useMemo(
    () => computeCosts(comparePreset, kwhRate, dutyCycle, ledHours, plantedMode),
    [comparePreset, kwhRate, dutyCycle, ledHours, plantedMode]
  );

  const askAiAboutTank = () => {
    window.dispatchEvent(
      new CustomEvent(OPEN_CHAT_EVENT, {
        detail: {
          prompt: `Compare a ${primaryPreset.gallons}-gallon vs ${comparePreset.gallons}-gallon freshwater aquarium first-year budget at $${kwhRate.toFixed(2)}/kWh.`,
        },
      })
    );
  };

  return (
    <section
      id="calculator"
      aria-label="Freshwater Aquarium Cost Calculator"
      className="rounded-3xl border border-sky-200/80 bg-white p-5 sm:p-8 shadow-xl shadow-sky-900/5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-900">
            Interactive US Cost Estimator
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Freshwater Aquarium Setup &amp; First-Year Budget Calculator
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Compare two US tank sizes side-by-side. Adjust your local electricity rate ($/kWh), room temperature, and lighting hours to see exact initial, monthly, and 12-month totals.
          </p>
        </div>

        <button
          type="button"
          onClick={askAiAboutTank}
          className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-extrabold text-sky-900 hover:bg-sky-100 transition cursor-pointer"
        >
          💬 Ask AI Advisor About This Setup
        </button>
      </div>

      {/* Controls */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
            Tank A (Primary)
          </label>
          <select
            value={primaryGallons}
            onChange={(e) => setPrimaryGallons(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
          >
            {TANK_PRESETS.map((t) => (
              <option key={t.gallons} value={t.gallons}>
                {t.label} ({t.dimensions})
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
            Tank B (Compare With)
          </label>
          <select
            value={compareGallons}
            onChange={(e) => setCompareGallons(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
          >
            {TANK_PRESETS.map((t) => (
              <option key={t.gallons} value={t.gallons}>
                {t.label} ({t.dimensions})
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
            <span>US Electricity Rate</span>
            <span className="text-sky-700">${kwhRate.toFixed(2)}/kWh</span>
          </div>
          <input
            type="range"
            min={0.09}
            max={0.42}
            step={0.01}
            value={kwhRate}
            onChange={(e) => setKwhRate(Number(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[10px] text-slate-500">
            <span>$0.09 (WA/ID)</span>
            <span>$0.16 (US Avg)</span>
            <span>$0.42 (CA/HI)</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Home Climate:</span>
            <select
              value={roomTempMode}
              onChange={(e) =>
                setRoomTempMode(e.target.value as "warm" | "average" | "cool")
              }
              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold"
            >
              <option value="warm">Warm (74°F+)</option>
              <option value="average">Average (70°F)</option>
              <option value="cool">Cool (64°F)</option>
            </select>
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>LED Hours / Day: {ledHours}h</span>
            <input
              type="range"
              min={4}
              max={12}
              value={ledHours}
              onChange={(e) => setLedHours(Number(e.target.value))}
              className="w-24 accent-sky-600 cursor-pointer"
            />
          </div>
          <label className="flex items-center justify-between text-xs font-bold text-slate-700 cursor-pointer">
            <span>Live Plants &amp; Aquasoil</span>
            <input
              type="checkbox"
              checked={plantedMode}
              onChange={(e) => setPlantedMode(e.target.checked)}
              className="h-4 w-4 accent-sky-600 rounded"
            />
          </label>
        </div>
      </div>

      {/* Side-by-Side Results */}
      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        {[
          { preset: primaryPreset, calc: primaryCalc, tag: "Tank A" },
          { preset: comparePreset, calc: compareCalc, tag: "Tank B" },
        ].map(({ preset, calc, tag }) => (
          <div
            key={tag}
            className="rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50/40 to-white p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                  {tag} · {preset.dimensions}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {preset.label} Freshwater Setup
                </h3>
              </div>
              <span className="rounded-xl bg-slate-900 px-3 py-1.5 text-sm font-extrabold text-white">
                ${calc.firstYearTotal.toLocaleString()} / Yr 1
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <p className="text-[11px] font-semibold text-slate-500">Initial Setup</p>
                <p className="text-lg font-extrabold text-slate-900">
                  ${calc.initialSetup}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <p className="text-[11px] font-semibold text-slate-500">Monthly Cost</p>
                <p className="text-lg font-extrabold text-sky-700">
                  ${calc.monthlyTotal.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                <p className="text-[11px] font-semibold text-slate-500">Power / Mo</p>
                <p className="text-lg font-extrabold text-emerald-700">
                  ${calc.monthlyElectricity.toFixed(2)}
                </p>
                <p className="text-[10px] text-slate-400">{calc.monthlyKwh} kWh</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-700 border-t border-slate-200/80 pt-3.5">
              <div className="flex justify-between">
                <span>Tank, Lid &amp; Stand</span>
                <span className="font-bold">${preset.tankAndStandCost}</span>
              </div>
              <div className="flex justify-between">
                <span>Filter ({preset.filterWatts}W) + Heater ({preset.heaterWatts}W) + LED ({preset.ledWatts}W)</span>
                <span className="font-bold">
                  ${preset.filterCost + preset.heaterCost + preset.ledCost}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Substrate, Decor &amp; Test/Water Kit</span>
                <span className="font-bold">
                  $
                  {Math.round(
                    preset.substrateDecorCost * (plantedMode ? 1.35 : 1) +
                      preset.waterKitAndChemInitial
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Monthly Food, Water Treatment &amp; Media</span>
                <span className="font-bold">
                  $
                  {(
                    preset.monthlyFoodCost +
                    preset.monthlyWaterTreatCost +
                    preset.monthlyFilterMediaCost +
                    calc.monthlyPlantFert
                  ).toFixed(2)}
                  /mo
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={buildAmazonSearchUrl(preset.recommendedFilterQuery, region)}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="flex-1 text-center rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition"
              >
                Shop {preset.gallons}G Filter on Amazon →
              </a>
              <a
                href={buildAmazonSearchUrl(preset.recommendedHeaterQuery, region)}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="flex-1 text-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-50 transition"
              >
                Shop {preset.heaterWatts}W Heater →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
