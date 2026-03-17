export interface DemoStep {
  id: number;
  route: string;
  /** CSS selector for the element to spotlight. null = no spotlight (splash/finale) */
  spotlightSelector: string | null;
  title: string;
  description: string;
  /** If true, user must interact with the target (not just click Next) */
  gated?: boolean;
  /** Position of tooltip relative to spotlight */
  tooltipPosition?: "top" | "bottom" | "left" | "right";
}

export const DEMO_STEPS: DemoStep[] = [
  {
    id: 0,
    route: "/demo/",
    spotlightSelector: null,
    title: "",
    description: "",
  },
  {
    id: 1,
    route: "/demo/dashboard/",
    spotlightSelector: "[data-demo='dashboard-stats']",
    title: "Your Dashboard",
    description: "Track your matches, applications, and saved listings — all in one place.",
    tooltipPosition: "bottom",
  },
  {
    id: 2,
    route: "/demo/listings/",
    spotlightSelector: "[data-demo='listing-filters']",
    title: "Browse Listings",
    description: "100+ apartments across Berlin, Hamburg & Munich. Filter by city, type, price, and more.",
    tooltipPosition: "bottom",
  },
  {
    id: 3,
    route: "/demo/listings/",
    spotlightSelector: "[data-demo='map-toggle']",
    title: "Map View",
    description: "Switch to map view to see listings by location. Click any pin for details.",
    tooltipPosition: "bottom",
  },
  {
    id: 4,
    route: "/demo/listings/seed-1/",
    spotlightSelector: "[data-demo='listing-stats']",
    title: "Listing Details",
    description: "Rent, size, rooms, deposit — all key facts at a glance. Scroll down for description, AI summary, and scam score.",
    tooltipPosition: "bottom",
  },
  {
    id: 5,
    route: "/demo/applications/generate/?listing=seed-1",
    spotlightSelector: "[data-demo='generate-btn']",
    title: "AI Application Generator",
    description: "HomeDash writes a personalized German-language application for each listing — powered by AI.",
    tooltipPosition: "top",
  },
  {
    id: 6,
    route: "/demo/matches/",
    spotlightSelector: "[data-demo='match-summary']",
    title: "Smart Matches",
    description: "HomeDash scores every listing against your profile — 8 matches found, ranked by relevance.",
    tooltipPosition: "bottom",
  },
  {
    id: 7,
    route: "/demo/profile/",
    spotlightSelector: "[data-demo='profile-header']",
    title: "Your Profile",
    description: "A complete profile means better AI applications and more accurate matches. Add documents, preferences, and budget.",
    tooltipPosition: "bottom",
  },
  {
    id: 8,
    route: "",
    spotlightSelector: null,
    title: "That's HomeDash",
    description: "AI-powered apartment hunting for expats in Germany. Browse freely or restart the demo.",
  },
];

export const TOTAL_STEPS = DEMO_STEPS.length - 1; // exclude step 0 (splash)
