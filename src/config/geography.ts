import type { City, ListingType } from "@/types";

export const DISTRICTS: Record<City, string[]> = {
  berlin: ["Mitte", "Kreuzberg", "Neukölln", "Prenzlauer Berg", "Friedrichshain", "Charlottenburg", "Schöneberg", "Wedding", "Tempelhof", "Steglitz"],
  hamburg: ["Altona", "Eimsbüttel", "Hamburg-Mitte", "Hamburg-Nord", "Wandsbek", "Bergedorf", "Harburg", "St. Pauli", "Ottensen", "Barmbek"],
  munich: ["Schwabing", "Maxvorstadt", "Haidhausen", "Sendling", "Bogenhausen", "Lehel", "Neuhausen", "Giesing", "Pasing", "Trudering"],
};

export const CITIES: { value: City; label: string }[] = [
  { value: "berlin", label: "Berlin" },
  { value: "hamburg", label: "Hamburg" },
  { value: "munich", label: "Munich" },
];

export const CITIES_WITH_ALL: { value: City | ""; label: string }[] = [
  { value: "", label: "All Cities" },
  ...CITIES,
];

export const LISTING_TYPES: { value: ListingType; label: string }[] = [
  { value: "apartment", label: "Apartment" },
  { value: "wg_room", label: "WG Room" },
  { value: "studio", label: "Studio" },
];

export const LISTING_TYPES_WITH_ALL: { value: ListingType | ""; label: string }[] = [
  { value: "", label: "All Types" },
  ...LISTING_TYPES,
];
