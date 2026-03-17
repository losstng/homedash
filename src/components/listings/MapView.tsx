"use client";

import { useState, useEffect } from "react";
import type { Listing } from "@/types";
import ListingCard from "./ListingCard";

interface MapViewProps {
  listings: Listing[];
}

// Lazy-load Leaflet to avoid SSR issues
function LeafletMap({
  listings,
  selectedId,
  onSelect,
}: {
  listings: Listing[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const [mapReady, setMapReady] = useState(false);
  const [L, setL] = useState<typeof import("leaflet") | null>(null);
  const [RL, setRL] = useState<typeof import("react-leaflet") | null>(null);

  useEffect(() => {
    // Dynamic import to avoid SSR
    Promise.all([import("leaflet"), import("react-leaflet")]).then(
      ([leaflet, reactLeaflet]) => {
        // Fix default marker icons (Leaflet CDN)
        leaflet.default.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
          iconUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
          shadowUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
        });
        setL(leaflet);
        setRL(reactLeaflet);
        setMapReady(true);
      }
    );
  }, []);

  if (!mapReady || !L || !RL) {
    return (
      <div className="w-full h-full bg-primary-50 flex items-center justify-center">
        <div className="flex items-center gap-2 text-primary-400">
          <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Loading map...
        </div>
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = RL;

  // Center on the first listing or default to Berlin
  const center: [number, number] = listings.length > 0
    ? [listings[0].lat, listings[0].lng]
    : [52.52, 13.405];

  return (
    <MapContainer
      center={center}
      zoom={12}
      className="w-full h-full rounded-card"
      style={{ zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {listings.map((listing) => (
        <Marker
          key={listing.id}
          position={[listing.lat, listing.lng]}
          eventHandlers={{ click: () => onSelect(listing.id) }}
        >
          <Popup>
            <div className="text-sm min-w-[160px]">
              <p className="font-semibold">{listing.title}</p>
              <p className="text-gray-600">
                €{listing.rent_warm}/mo &middot; {listing.sqm}m² &middot; {listing.rooms} rm
              </p>
              <p className="text-gray-400 text-xs mt-1">{listing.district}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default function MapView({ listings }: MapViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = listings.find((l) => l.id === selectedId);

  return (
    <>
      {/* Leaflet CSS */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map */}
        <div className="lg:col-span-2 rounded-card h-[300px] md:h-[500px] overflow-hidden">
          <LeafletMap
            listings={listings}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        {/* Side panel */}
        <div className="space-y-3 max-h-[300px] md:max-h-[500px] overflow-y-auto">
          {selected ? (
            <div>
              <button
                onClick={() => setSelectedId(null)}
                className="text-xs text-primary-500 hover:text-primary-700 mb-2 flex items-center gap-1"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                All listings
              </button>
              <ListingCard listing={selected} />
            </div>
          ) : (
            listings.map((l) => (
              <div
                key={l.id}
                onClick={() => setSelectedId(l.id)}
                className={`bg-white rounded-card shadow-card p-3 cursor-pointer hover:shadow-md transition-shadow ${
                  selectedId === l.id ? "ring-2 ring-primary-500" : ""
                }`}
              >
                <p className="font-medium text-primary-900 text-sm">{l.title}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {l.district} &middot; €{l.rent_warm} &middot; {l.sqm}m²
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
