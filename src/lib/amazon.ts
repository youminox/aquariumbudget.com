export const AMAZON_TAG_US = "aquariumbudget-20";
export const AMAZON_TAG_ES = "aquariumbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export type AquariumGearCategory =
  | "filter"
  | "heater"
  | "light"
  | "testkit"
  | "conditioner"
  | "substrate"
  | "food"
  | "maintenance"
  | "tank";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  priceRangeUS: string;
  features: string[];
  categoryType: AquariumGearCategory;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Global (US): amazon.com with tag=aquariumbudget-20
 * - Spain (ES): amazon.es with tag=aquariumbudget-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(
  query: string,
  region: AmazonStoreRegion
): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or USA/Americas.
 * Defaults to US since aquariumbudget.com primarily serves US freshwater hobbyists.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const AQUARIUM_CATALOG: Record<string, AmazonProductRecommendation> = {
  AQUACLEAR_HOB: {
    id: "aquaclear-hob",
    badge: "Best Overall HOB Filter",
    title: "AquaClear Power Filter (20 to 110 Gallon Models)",
    subtitle:
      "Customizable 3-stage media basket eliminates expensive proprietary cartridge replacements.",
    priceRangeUS: "$34 – $95",
    features: [
      "Reusable sponge, carbon, and BioMax ceramic rings lower annual media cost",
      "Adjustable flow rate for bettas, planted tanks, or heavy-bioload community fish",
      "Low 6W–14W motor draw keeps monthly electricity under $1.25",
    ],
    categoryType: "filter",
    queryUS: "AquaClear Power Filter aquarium",
    queryES: "AquaClear filtro cascada acuario",
    ctaLabel: "Check Price on Amazon",
  },
  FLUVAL_CANISTER: {
    id: "fluval-canister",
    badge: "Best Canister Filter",
    title: "Fluval 07 Series Canister Filter (207 / 307 / 407)",
    subtitle:
      "Whisper-quiet external canister filtration built for 40 to 100+ gallon freshwater setups.",
    priceRangeUS: "$135 – $235",
    features: [
      "eTEC motor uses up to 25% less electricity than older canister generations",
      "Quick-release AquaStop valves make monthly maintenance mess-free",
      "Massive biological media capacity for crystal-clear water",
    ],
    categoryType: "filter",
    queryUS: "Fluval 07 series canister filter",
    queryES: "Fluval 07 filtro exterior acuario",
    ctaLabel: "View on Amazon",
  },
  SPONGE_FILTER_KIT: {
    id: "sponge-filter-kit",
    badge: "Best Budget Filtration",
    title: "Hygger Double Sponge Filter + Quiet Air Pump Kit",
    subtitle:
      "Ultra-low-cost biological filtration ideal for 5 to 20 gallon betta, shrimp, and fry tanks.",
    priceRangeUS: "$16 – $28",
    features: [
      "Zero replacement cartridges needed—simply rinse sponges in tank water",
      "Draws only 2W–3W of electricity (~$0.30/month)",
      "100% shrimp-safe and gentle flow for long-finned fish",
    ],
    categoryType: "filter",
    queryUS: "aquarium double sponge filter quiet air pump",
    queryES: "filtro esponja doble acuario bomba aire",
    ctaLabel: "Check Price on Amazon",
  },
  EHEIM_JAGER_HEATER: {
    id: "eheim-jager-heater",
    badge: "Most Reliable Heater",
    title: "EHEIM Jager TruTemp Submersible Aquarium Heater",
    subtitle:
      "Precision German thermostatic control with shatterproof laboratory glass (50W–300W).",
    priceRangeUS: "$29 – $44",
    features: [
      "Accurate 65°F–93°F dial calibration with dry-run shutoff safety",
      "Extra-thick 2mm shock-resistant glass built to last 5+ years",
      "Available in 50W, 100W, 150W, 200W, 250W, and 300W sizes",
    ],
    categoryType: "heater",
    queryUS: "EHEIM Jager TruTemp aquarium heater",
    queryES: "EHEIM Jager calentador acuario",
    ctaLabel: "Check Price on Amazon",
  },
  INKBIRD_CONTROLLER: {
    id: "inkbird-controller",
    badge: "Best Safety Upgrade",
    title: "Inkbird ITC-306A Dual-Probe Aquarium Heater Controller",
    subtitle:
      "Prevents overheating disasters by cutting power if your heater thermostat ever sticks.",
    priceRangeUS: "$32 – $39",
    features: [
      "Dual waterproof temperature probes with high/low audible alarms",
      "Controls up to 1,200W of heating capacity across two outlets",
      "Extends heater lifespan and stabilizes water temperature within ±0.5°F",
    ],
    categoryType: "heater",
    queryUS: "Inkbird ITC-306A aquarium temperature controller",
    queryES: "Inkbird ITC-306A controlador temperatura acuario",
    ctaLabel: "View on Amazon",
  },
  HYGGER_LED_247: {
    id: "hygger-led-247",
    badge: "Best Value LED Light",
    title: "Hygger Full Spectrum 24/7 Aquarium LED Light",
    subtitle:
      "Built-in programmable sunrise, daylight, and moonlight timer for low-to-medium light plants.",
    priceRangeUS: "$28 – $65",
    features: [
      "No separate outlet timer required—automated 24/7 lighting cycle",
      "High-efficiency LEDs draw just 14W–36W depending on tank length",
      "Extendable brackets fit rimmed and rimless tanks from 12 to 55 inches",
    ],
    categoryType: "light",
    queryUS: "Hygger 24/7 full spectrum aquarium LED light",
    queryES: "Hygger pantalla LED acuario 24/7",
    ctaLabel: "Check Price on Amazon",
  },
  FLUVAL_PLANT_LED: {
    id: "fluval-plant-led",
    badge: "Best Pro Planted LED",
    title: "Fluval Plant 3.0 Bluetooth Aquarium LED",
    subtitle:
      "App-controlled spectrum tuning and high PAR output for demanding aquascapes.",
    priceRangeUS: "$119 – $219",
    features: [
      "6-band spectrum customization via FluvalSmart mobile app",
      "IP67 waterproof rating with aluminum heat-dissipating frame",
      "3-year warranty and 50,000-hour LED rating",
    ],
    categoryType: "light",
    queryUS: "Fluval Plant 3.0 LED aquarium light",
    queryES: "Fluval Plant 3.0 LED acuario",
    ctaLabel: "View on Amazon",
  },
  API_MASTER_TEST_KIT: {
    id: "api-master-test-kit",
    badge: "Essential Water Test Kit",
    title: "API Freshwater Master Test Kit (800+ Tests)",
    subtitle:
      "Liquid drop reagents for pH, High Range pH, Ammonia, Nitrite, and Nitrate.",
    priceRangeUS: "$26 – $36",
    features: [
      "Costs roughly $0.04 per test vs $0.40+ for paper test strips",
      "Far more accurate during fishless cycling and ammonia spikes",
      "Includes 4 glass test tubes, holding tray, and color charts",
    ],
    categoryType: "testkit",
    queryUS: "API Freshwater Master Test Kit",
    queryES: "API Freshwater Master Test Kit acuario",
    ctaLabel: "Check Price on Amazon",
  },
  SEACHEM_PRIME: {
    id: "seachem-prime",
    badge: "Lowest Cost Per Gallon",
    title: "Seachem Prime Concentrated Water Conditioner (500 mL)",
    subtitle:
      "Ultra-concentrated dechlorinator: just 1 mL treats 10 gallons (5,000 gallons per bottle).",
    priceRangeUS: "$14 – $19",
    features: [
      "Removes chlorine, chloramine, and detoxifies ammonia & nitrite for 48 hours",
      "Costs less than half a cent per gallon treated",
      "Safe for freshwater fish, shrimp, snails, and live plants",
    ],
    categoryType: "conditioner",
    queryUS: "Seachem Prime 500ml water conditioner",
    queryES: "Seachem Prime 500ml acondicionador",
    ctaLabel: "Check Price on Amazon",
  },
  PYTHON_WATER_CHANGER: {
    id: "python-water-changer",
    badge: "Best Time-Saver (29+ Gal)",
    title: "Python No Spill Clean and Fill Aquarium Maintenance System",
    subtitle:
      "Drains and refills medium-to-large aquariums directly from your sink with zero buckets.",
    priceRangeUS: "$45 – $79",
    features: [
      "Available in 25 ft, 50 ft, 75 ft, and 100 ft hose lengths",
      "Cuts weekly 55-gallon water change time from 45 minutes to 12 minutes",
      "Protects floors and backs during routine gravel vacuuming",
    ],
    categoryType: "maintenance",
    queryUS: "Python No Spill Clean and Fill aquarium",
    queryES: "Python sistema cambio agua acuario",
    ctaLabel: "View on Amazon",
  },
  FLUVAL_STRATUM: {
    id: "fluval-stratum",
    badge: "Top Planted Substrate",
    title: "Fluval Plant & Shrimp Stratum Volcanic Aquasoil",
    subtitle:
      "Nutrient-rich porous volcanic soil that buffers pH slightly acidic for lush plant roots.",
    priceRangeUS: "$25 – $48",
    features: [
      "Supports strong root growth without clouding water long-term",
      "Ideal for dwarf shrimp, stem plants, and carpeting species",
      "Available in 4.4 lb, 8.8 lb, and 17.6 lb bags",
    ],
    categoryType: "substrate",
    queryUS: "Fluval Plant and Shrimp Stratum substrate",
    queryES: "Fluval Stratum sustrato acuario",
    ctaLabel: "Check Price on Amazon",
  },
  HIKARI_TROPICAL_FOOD: {
    id: "hikari-tropical-food",
    badge: "Best Daily Fish Food",
    title: "Hikari Tropical Micro Pellets & Algae Wafers Value Pack",
    subtitle:
      "High-digestibility nutrition that reduces aquarium waste and keeps monthly food cost low.",
    priceRangeUS: "$8 – $18",
    features: [
      "Color-enhancing marine & vegetable proteins without cheap fillers",
      "Slow-sinking micro pellets minimize uneaten food in substrate",
      "One pouch lasts 4–6 months for a typical 20-gallon community tank",
    ],
    categoryType: "food",
    queryUS: "Hikari Tropical Micro Pellets fish food",
    queryES: "Hikari Tropical Micro Pellets comida peces",
    ctaLabel: "View on Amazon",
  },
};

export function getProductsForCluster(
  cluster: string,
  focus?: string
): [
  AmazonProductRecommendation,
  AmazonProductRecommendation,
  AmazonProductRecommendation,
] {
  const customProduct: AmazonProductRecommendation | null = focus
    ? {
        id: "custom-focus",
        badge: "Top Pick for This Guide",
        title: focus,
        subtitle:
          "Compare verified ratings, wattage specs, and current US pricing on Amazon.",
        priceRangeUS: "Compare Live Price",
        features: [
          "Sized for standard US freshwater gallon dimensions",
          "Low-maintenance operation with readily available replacement parts",
          "Eligible for fast Amazon Prime shipping across the United States",
        ],
        categoryType:
          cluster.includes("filter")
            ? "filter"
            : cluster.includes("heater")
              ? "heater"
              : cluster.includes("light")
                ? "light"
                : cluster.includes("test")
                  ? "testkit"
                  : cluster.includes("substrate")
                    ? "substrate"
                    : cluster.includes("food")
                      ? "food"
                      : "maintenance",
        queryUS: focus,
        queryES: focus,
        ctaLabel: "Check Price on Amazon",
      }
    : null;

  const byCluster: Record<string, AmazonProductRecommendation[]> = {
    "tank-sizes-setup-budgets": [
      AQUARIUM_CATALOG.AQUACLEAR_HOB,
      AQUARIUM_CATALOG.EHEIM_JAGER_HEATER,
      AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
    ],
    "filters-filtration-media": [
      AQUACLEAR_HOB_SAFE(),
      AQUARIUM_CATALOG.FLUVAL_CANISTER,
      AQUARIUM_CATALOG.SPONGE_FILTER_KIT,
    ],
    "heaters-electricity-costs": [
      AQUARIUM_CATALOG.EHEIM_JAGER_HEATER,
      AQUARIUM_CATALOG.INKBIRD_CONTROLLER,
      AQUARIUM_CATALOG.AQUACLEAR_HOB,
    ],
    "led-lighting-planted-tanks": [
      AQUARIUM_CATALOG.HYGGER_LED_247,
      AQUARIUM_CATALOG.FLUVAL_PLANT_LED,
      AQUARIUM_CATALOG.FLUVAL_STRATUM,
    ],
    "water-test-kits-chemistry": [
      AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
      AQUARIUM_CATALOG.SEACHEM_PRIME,
      AQUARIUM_CATALOG.PYTHON_WATER_CHANGER,
    ],
    "substrates-aquascaping-hardscape": [
      AQUARIUM_CATALOG.FLUVAL_STRATUM,
      AQUARIUM_CATALOG.HYGGER_LED_247,
      AQUARIUM_CATALOG.PYTHON_WATER_CHANGER,
    ],
    "fish-invertebrate-stocking": [
      AQUARIUM_CATALOG.SPONGE_FILTER_KIT,
      AQUARIUM_CATALOG.HIKARI_TROPICAL_FOOD,
      AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
    ],
    "fish-food-medications-care": [
      AQUARIUM_CATALOG.HIKARI_TROPICAL_FOOD,
      AQUARIUM_CATALOG.SEACHEM_PRIME,
      AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
    ],
    "stands-siphons-maintenance-gear": [
      AQUARIUM_CATALOG.PYTHON_WATER_CHANGER,
      AQUARIUM_CATALOG.SEACHEM_PRIME,
      AQUARIUM_CATALOG.AQUACLEAR_HOB,
    ],
    "cost-saving-troubleshooting": [
      AQUARIUM_CATALOG.SEACHEM_PRIME,
      AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
      AQUARIUM_CATALOG.INKBIRD_CONTROLLER,
    ],
  };

  const defaults = byCluster[cluster] ?? [
    AQUARIUM_CATALOG.AQUACLEAR_HOB,
    AQUARIUM_CATALOG.EHEIM_JAGER_HEATER,
    AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
  ];

  if (customProduct) {
    return [customProduct, defaults[0], defaults[1]];
  }
  return [defaults[0], defaults[1], defaults[2]];
}

function AQUACLEAR_HOB_SAFE() {
  return AQUARIUM_CATALOG.AQUACLEAR_HOB;
}
