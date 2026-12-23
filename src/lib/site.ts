export const SITE_URL = "https://aquariumbudget.com";
export const SITE_NAME = "AquariumBudget";
export const SITE_TAGLINE = "US Freshwater Aquarium Setup & Running Cost Guide";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/aquariumbudget-chat";
export const OPEN_CHAT_EVENT = "ab:open-chat";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "tank-sizes-setup-budgets",
    name: "Tank Sizes & Full Setup Budgets",
    shortName: "Tank Sizes",
    description:
      "Complete startup, monthly, and first-year budgets from 5-gallon nano tanks to 125-gallon freshwater systems.",
    icon: "🐠",
  },
  {
    slug: "filters-filtration-media",
    name: "Filters & Filtration Media",
    shortName: "Filters",
    description:
      "HOB, canister, sponge, and internal filter comparisons, media replacement costs, and wattage breakdowns.",
    icon: "💧",
  },
  {
    slug: "heaters-electricity-costs",
    name: "Heaters & Electricity Costs",
    shortName: "Heaters & Power",
    description:
      "Aquarium heater wattage sizing, kWh electricity math at US utility rates, and temperature controller guides.",
    icon: "🌡️",
  },
  {
    slug: "led-lighting-planted-tanks",
    name: "LED Lighting & Planted Tanks",
    shortName: "LED Lighting",
    description:
      "Full-spectrum LED bars, PAR vs wattage efficiency, timers, and planted aquarium lighting budgets.",
    icon: "💡",
  },
  {
    slug: "water-test-kits-chemistry",
    name: "Water Test Kits & Chemistry",
    shortName: "Water Testing",
    description:
      "Liquid reagent kits vs test strips, nitrogen cycle math, dechlorinators, and tap water treatment costs.",
    icon: "🧪",
  },
  {
    slug: "substrates-aquascaping-hardscape",
    name: "Substrates & Aquascaping",
    shortName: "Substrates",
    description:
      "Gravel, sand, aquasoil, driftwood, and stone cost-per-gallon calculations and hardscape comparisons.",
    icon: "🪨",
  },
  {
    slug: "fish-invertebrate-stocking",
    name: "Fish & Invertebrate Stocking",
    shortName: "Fish Stocking",
    description:
      "Realistic stocking budgets for bettas, community tetras, goldfish, cichlids, and freshwater shrimp.",
    icon: "🐟",
  },
  {
    slug: "fish-food-medications-care",
    name: "Fish Food, Meds & Care",
    shortName: "Food & Care",
    description:
      "Monthly feeding costs, quarantine medication kits, and routine freshwater health maintenance budgets.",
    icon: "🥣",
  },
  {
    slug: "stands-siphons-maintenance-gear",
    name: "Stands, Siphons & Maintenance",
    shortName: "Maintenance Gear",
    description:
      "Water changers, gravel vacuums, aquarium stands, glass lids, and time-saving maintenance equipment.",
    icon: "🧰",
  },
  {
    slug: "cost-saving-troubleshooting",
    name: "Cost-Saving & Troubleshooting",
    shortName: "Cost-Saving",
    description:
      "Proven strategies to lower freshwater aquarium utility bills, prevent costly mistakes, and buy smart.",
    icon: "💰",
  },
];

export function getClusterBySlug(slug: string): ClusterMeta {
  return (
    CLUSTERS.find((c) => c.slug === slug) ?? {
      slug,
      name: slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
      shortName: slug,
      description: "Freshwater aquarium budget guides and equipment comparisons.",
      icon: "🐠",
    }
  );
}

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: OWNER_EMAIL,
    founder: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      url: `${SITE_URL}/carlos-eden-lingan-borja`,
    },
  };
}
