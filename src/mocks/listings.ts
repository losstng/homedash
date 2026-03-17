import type { Listing, City, ListingType, SourcePlatform } from "@/types";

// Stock apartment photos via picsum.photos (stable, seeded URLs)
const APARTMENT_IMAGES = [
  "https://picsum.photos/seed/flat-living1/800/600",
  "https://picsum.photos/seed/flat-kitchen1/800/600",
  "https://picsum.photos/seed/flat-bedroom1/800/600",
  "https://picsum.photos/seed/flat-bath1/800/600",
  "https://picsum.photos/seed/flat-living2/800/600",
  "https://picsum.photos/seed/flat-kitchen2/800/600",
  "https://picsum.photos/seed/flat-bedroom2/800/600",
  "https://picsum.photos/seed/flat-balcony1/800/600",
  "https://picsum.photos/seed/flat-living3/800/600",
  "https://picsum.photos/seed/flat-exterior1/800/600",
  "https://picsum.photos/seed/flat-kitchen3/800/600",
  "https://picsum.photos/seed/flat-bedroom3/800/600",
  "https://picsum.photos/seed/flat-living4/800/600",
  "https://picsum.photos/seed/flat-bath2/800/600",
  "https://picsum.photos/seed/flat-exterior2/800/600",
  "https://picsum.photos/seed/flat-living5/800/600",
  "https://picsum.photos/seed/flat-kitchen4/800/600",
  "https://picsum.photos/seed/flat-bedroom4/800/600",
  "https://picsum.photos/seed/flat-balcony2/800/600",
  "https://picsum.photos/seed/flat-hallway1/800/600",
  "https://picsum.photos/seed/flat-living6/800/600",
  "https://picsum.photos/seed/flat-exterior3/800/600",
  "https://picsum.photos/seed/flat-kitchen5/800/600",
  "https://picsum.photos/seed/flat-bath3/800/600",
  "https://picsum.photos/seed/flat-bedroom5/800/600",
  "https://picsum.photos/seed/flat-view1/800/600",
  "https://picsum.photos/seed/flat-living7/800/600",
  "https://picsum.photos/seed/flat-exterior4/800/600",
  "https://picsum.photos/seed/flat-kitchen6/800/600",
  "https://picsum.photos/seed/flat-balcony3/800/600",
];

function getListingImages(index: number): string[] {
  const count = 2 + (index % 3); // 2-4 images per listing
  const start = (index * 3) % APARTMENT_IMAGES.length;
  const imgs: string[] = [];
  for (let j = 0; j < count; j++) {
    imgs.push(APARTMENT_IMAGES[(start + j) % APARTMENT_IMAGES.length]);
  }
  return imgs;
}

// District coordinate centers for realistic map clustering
const COORDS: Record<string, [number, number]> = {
  // Berlin
  "berlin-Mitte": [52.520, 13.400],
  "berlin-Kreuzberg": [52.495, 13.405],
  "berlin-Neukölln": [52.480, 13.435],
  "berlin-Prenzlauer Berg": [52.540, 13.420],
  "berlin-Friedrichshain": [52.515, 13.450],
  "berlin-Charlottenburg": [52.515, 13.305],
  "berlin-Schöneberg": [52.485, 13.350],
  "berlin-Wedding": [52.545, 13.365],
  "berlin-Tempelhof": [52.465, 13.385],
  "berlin-Steglitz": [52.455, 13.325],
  // Hamburg
  "hamburg-Altona": [53.550, 9.935],
  "hamburg-Eimsbüttel": [53.570, 9.960],
  "hamburg-Hamburg-Mitte": [53.550, 10.000],
  "hamburg-Hamburg-Nord": [53.580, 10.010],
  "hamburg-Wandsbek": [53.575, 10.070],
  "hamburg-St. Pauli": [53.550, 9.965],
  "hamburg-Ottensen": [53.555, 9.920],
  "hamburg-Barmbek": [53.585, 10.040],
  "hamburg-Bergedorf": [53.490, 10.210],
  "hamburg-Harburg": [53.460, 9.980],
  // Munich
  "munich-Schwabing": [48.160, 11.580],
  "munich-Maxvorstadt": [48.150, 11.570],
  "munich-Haidhausen": [48.130, 11.600],
  "munich-Sendling": [48.120, 11.550],
  "munich-Bogenhausen": [48.145, 11.610],
  "munich-Lehel": [48.140, 11.590],
  "munich-Neuhausen": [48.155, 11.540],
  "munich-Giesing": [48.110, 11.580],
  "munich-Pasing": [48.145, 11.460],
  "munich-Trudering": [48.130, 11.660],
};

interface Seed {
  t: string; // title
  d: string; // description_raw
  a: string; // address
  c: City;
  di: string; // district
  ty: ListingType;
  r: number; // rooms
  s: number; // sqm
  rc: number; // rent_cold
  rw: number; // rent_warm
  av: string; // available_from
  src: SourcePlatform;
}

const SEEDS: Seed[] = [
  // ═══════════════════════════════════════════════
  // BERLIN (40 listings)
  // ═══════════════════════════════════════════════

  // — Mitte (5) —
  { t: "Modern 2-Room Apartment near Hackescher Markt", d: "Bright south-facing apartment on the 4th floor with elevator. Open kitchen with Bosch appliances, hardwood oak floors throughout. 5 min walk to S-Bahn Hackescher Markt and Rosenthaler Platz.", a: "Rosenthaler Str. 42, Berlin", c: "berlin", di: "Mitte", ty: "apartment", r: 2, s: 55, rc: 780, rw: 890, av: "2026-03-01", src: "immoscout" },
  { t: "Bright Studio with Courtyard View — Mitte", d: "Quiet rear-facing studio in a renovated Altbau. Kitchenette with dishwasher, modern bathroom with rain shower. Shared bike storage in courtyard. Ideal for young professionals.", a: "Auguststraße 15, Berlin", c: "berlin", di: "Mitte", ty: "studio", r: 1, s: 32, rc: 620, rw: 710, av: "2026-04-01", src: "immoscout" },
  { t: "Spacious Altbau with Stucco Ceilings — Oranienburger Str.", d: "Stunning 3-room apartment with 3.5m ceilings and original stucco details. Two separate bedrooms, eat-in kitchen, and large living room. Basement storage included. Building has been fully restored.", a: "Oranienburger Str. 28, Berlin", c: "berlin", di: "Mitte", ty: "apartment", r: 3, s: 85, rc: 1350, rw: 1480, av: "2026-05-01", src: "immoscout" },
  { t: "Furnished Room in 3er-WG near Nordbahnhof", d: "We're a friendly mixed WG (26f, 29m, 28f) looking for a 4th. Room comes with bed, desk, and wardrobe. Shared kitchen is well-equipped. We cook together on Sundays. No smoking inside, pets negotiable.", a: "Chausseestraße 96, Berlin", c: "berlin", di: "Mitte", ty: "wg_room", r: 1, s: 16, rc: 480, rw: 540, av: "2026-03-15", src: "wg_gesucht" },
  { t: "Luxurious Penthouse with Roof Terrace — Friedrichstraße", d: "Exceptional 4-room penthouse on the top floor with 40sqm private roof terrace. Floor-to-ceiling windows, underfloor heating, two bathrooms. Open-plan kitchen with island. Concierge service and underground parking available.", a: "Friedrichstraße 112, Berlin", c: "berlin", di: "Mitte", ty: "apartment", r: 4, s: 110, rc: 1800, rw: 1960, av: "2026-06-01", src: "immoscout" },

  // — Kreuzberg (5) —
  { t: "Sunny Room in Artist WG — Oranienstraße", d: "Large room with two windows in a creative 4-person WG. We're artists, musicians, and a freelance developer. Shared living room doubles as studio space. Washing machine in apartment. Kottbusser Tor 3 min away.", a: "Oranienstraße 34, Berlin", c: "berlin", di: "Kreuzberg", ty: "wg_room", r: 1, s: 20, rc: 520, rw: 590, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Kreuzberg Altbau with Balcony on Bergmannstraße", d: "Charming 2-room apartment in a classic Kreuzberg Altbau. South-facing balcony overlooking Bergmannstraße, original Dielen floors, high ceilings. Separate kitchen with gas stove. Marheinekeplatz market around the corner.", a: "Bergmannstraße 87, Berlin", c: "berlin", di: "Kreuzberg", ty: "apartment", r: 2, s: 62, rc: 820, rw: 940, av: "2026-04-01", src: "immoscout" },
  { t: "Compact Studio near Görlitzer Park", d: "Recently renovated studio with new kitchen and bathroom. Laminate floors, built-in wardrobe niche. Ground floor, quiet backyard position. Görlitzer Park and U1 Görlitzer Bahnhof within 5 minutes.", a: "Wiener Straße 18, Berlin", c: "berlin", di: "Kreuzberg", ty: "studio", r: 1, s: 28, rc: 550, rw: 640, av: "2026-03-15", src: "idealista" },
  { t: "Renovated 3-Room near Viktoriapark", d: "Fully renovated apartment with modern bathroom, new kitchen with granite countertops, and three distinct rooms. Quiet street, 2nd floor. Great natural light from east and west windows. Viktoriapark and Kreuzberg hill just steps away.", a: "Kreuzbergstraße 45, Berlin", c: "berlin", di: "Kreuzberg", ty: "apartment", r: 3, s: 78, rc: 1100, rw: 1250, av: "2026-05-01", src: "immoscout" },
  { t: "Cozy Room in Quiet WG — Graefekiez", d: "Small but lovely room in a relaxed 3-person WG in the heart of Graefekiez. We're all in our late 20s, work full-time, and enjoy the occasional dinner together. Room is unfurnished. Beautiful shared kitchen with garden view.", a: "Graefestraße 62, Berlin", c: "berlin", di: "Kreuzberg", ty: "wg_room", r: 1, s: 14, rc: 420, rw: 480, av: "2026-04-15", src: "wg_gesucht" },

  // — Neukölln (4) —
  { t: "Charming Altbau near Weserstraße", d: "Lovely 2-room apartment in a well-maintained Gründerzeit building. Wooden Dielen floors, 3.2m ceilings, large windows. Separate bedroom and living room with open kitchen. Weserstraße bars and restaurants at your doorstep.", a: "Weserstraße 29, Berlin", c: "berlin", di: "Neukölln", ty: "apartment", r: 2, s: 58, rc: 650, rw: 760, av: "2026-03-01", src: "immoscout" },
  { t: "Room in International WG — Sonnenallee", d: "We're an international WG (Italian, Turkish, German) looking for a 4th flatmate. Room is 18sqm with balcony access. Shared kitchen and two bathrooms. We speak English at home. Close to U8 Hermannstraße.", a: "Sonnenallee 107, Berlin", c: "berlin", di: "Neukölln", ty: "wg_room", r: 1, s: 18, rc: 380, rw: 440, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Family-Friendly Apartment near Tempelhofer Feld", d: "Spacious 3-room apartment with direct access to Tempelhofer Feld park. Recently renovated kitchen and bathroom. Two bedrooms, bright living room. Quiet residential street, good schools nearby. S-Bahn Hermannstraße 8 min walk.", a: "Hermannstraße 156, Berlin", c: "berlin", di: "Neukölln", ty: "apartment", r: 3, s: 72, rc: 850, rw: 980, av: "2026-04-01", src: "immoscout" },
  { t: "Quiet Studio in Backyard Building — Rixdorf", d: "Peaceful studio apartment in a charming Rixdorf backyard building. High ceilings, new kitchen, tiled bathroom. Perfect for someone who values quiet. Weekly market on Richardplatz just around the corner.", a: "Richardstraße 43, Berlin", c: "berlin", di: "Neukölln", ty: "studio", r: 1, s: 30, rc: 480, rw: 560, av: "2026-05-01", src: "idealista" },

  // — Prenzlauer Berg (4) —
  { t: "Classic Prenzlauer Berg Altbau with Dielen", d: "Beautiful 3-room Altbau with original pine Dielen floors and Berliner Zimmer. Eat-in kitchen, separate bathroom with tub. Balcony facing quiet inner courtyard. Kastanienallee cafés and boutiques downstairs.", a: "Kastanienallee 12, Berlin", c: "berlin", di: "Prenzlauer Berg", ty: "apartment", r: 3, s: 90, rc: 1250, rw: 1380, av: "2026-06-01", src: "immoscout" },
  { t: "Bright Apartment near Kollwitzplatz", d: "Light-flooded 2-room apartment on the 3rd floor. Modern fitted kitchen, spacious bathroom. Kollwitzplatz farmers market on Saturdays, excellent restaurants, and Prater beer garden within walking distance.", a: "Kollwitzstraße 58, Berlin", c: "berlin", di: "Prenzlauer Berg", ty: "apartment", r: 2, s: 60, rc: 880, rw: 990, av: "2026-04-01", src: "immoscout" },
  { t: "Room in Family-Friendly WG — Helmholtzplatz", d: "Looking for a relaxed flatmate for our 3-person WG. We're all 30+, working professionals. Room faces the courtyard — very quiet. Shared modern kitchen, two bathrooms. Helmholtzplatz playground and cafés right outside.", a: "Lychener Straße 35, Berlin", c: "berlin", di: "Prenzlauer Berg", ty: "wg_room", r: 1, s: 15, rc: 490, rw: 550, av: "2026-03-15", src: "wg_gesucht" },
  { t: "Modern Studio near Mauerpark", d: "Newly built studio in a modern complex. Floor heating, large shower, fitted kitchen with induction hob. Mauerpark flea market on Sundays. U2 Eberswalder Straße 4 min walk.", a: "Schönhauser Allee 147, Berlin", c: "berlin", di: "Prenzlauer Berg", ty: "studio", r: 1, s: 34, rc: 640, rw: 730, av: "2026-03-01", src: "immoscout" },

  // — Friedrichshain (4) —
  { t: "Altbau Gem near Boxhagener Platz", d: "Authentic Friedrichshain Altbau with character. 2 rooms, wooden floors, tall windows. The kitchen is compact but functional. Boxhagener Platz Saturday market is a 2-minute walk. Vibrant nightlife and restaurants all around.", a: "Boxhagener Str. 76, Berlin", c: "berlin", di: "Friedrichshain", ty: "apartment", r: 2, s: 52, rc: 750, rw: 860, av: "2026-04-01", src: "immoscout" },
  { t: "Spacious Room in Creative WG — RAW Area", d: "22sqm room in a 3-person WG full of creative energy. One flatmate is a DJ, the other a graphic designer. Shared living room with record player. Room is unfurnished with beautiful old Dielen. RAW Gelände nightlife 5 min away.", a: "Revaler Straße 28, Berlin", c: "berlin", di: "Friedrichshain", ty: "wg_room", r: 1, s: 22, rc: 550, rw: 620, av: "2026-03-01", src: "wg_gesucht" },
  { t: "3-Room with East Side Gallery Views", d: "Unique apartment with living room windows facing the Spree river and East Side Gallery. Recently updated kitchen and bathroom. Two bedrooms, both with built-in storage. Heating costs very manageable thanks to recent insulation.", a: "Mühlenstraße 43, Berlin", c: "berlin", di: "Friedrichshain", ty: "apartment", r: 3, s: 75, rc: 980, rw: 1110, av: "2026-05-01", src: "immoscout" },
  { t: "Studio in Converted Factory — Warschauer", d: "Industrial-chic studio in a converted factory building. Exposed brick walls, high ceilings, large factory windows. Open-plan with sleeping niche. S+U Warschauer Straße 3 min walk. Perfect for creatives.", a: "Warschauer Straße 65, Berlin", c: "berlin", di: "Friedrichshain", ty: "studio", r: 1, s: 26, rc: 520, rw: 610, av: "2026-04-15", src: "idealista" },

  // — Charlottenburg (4) —
  { t: "Elegant Apartment near Kurfürstendamm", d: "Stately 3-room apartment in a grand Charlottenburg building. Parquet floors, ceiling moldings, French balcony. Separate fitted kitchen, two bathrooms. KaDeWe and Kurfürstendamm shopping within walking distance. U-Bahn Uhlandstraße 2 min.", a: "Kantstraße 31, Berlin", c: "berlin", di: "Charlottenburg", ty: "apartment", r: 3, s: 95, rc: 1400, rw: 1550, av: "2026-06-01", src: "immoscout" },
  { t: "Renovated 2-Room near Lietzensee", d: "Beautifully renovated apartment with modern kitchen and bathroom. Living room with balcony facing Lietzensee park. Bedroom fits a king-size bed comfortably. Quiet, tree-lined street. S-Bahn Charlottenburg 5 min.", a: "Neue Kantstraße 14, Berlin", c: "berlin", di: "Charlottenburg", ty: "apartment", r: 2, s: 68, rc: 950, rw: 1070, av: "2026-04-01", src: "immoscout" },
  { t: "Furnished Room near TU Berlin", d: "Fully furnished room in a tidy 3-person WG. Desk, bed, shelf, and lamp included. Fast WiFi. Shared kitchen with all appliances. TU Berlin campus is a 10-minute walk. We prefer students or researchers.", a: "Bismarckstraße 72, Berlin", c: "berlin", di: "Charlottenburg", ty: "wg_room", r: 1, s: 17, rc: 520, rw: 580, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Bright Studio near Savignyplatz", d: "Charming studio apartment in the heart of Charlottenburg. South-facing window floods the space with light. Small but well-designed kitchen area. Savignyplatz bookshops and restaurants right downstairs.", a: "Grolmanstraße 25, Berlin", c: "berlin", di: "Charlottenburg", ty: "studio", r: 1, s: 35, rc: 680, rw: 770, av: "2026-05-01", src: "immoscout" },

  // — Schöneberg (4) —
  { t: "Cozy Apartment near Winterfeldtplatz", d: "Warm and inviting 2-room apartment on a quiet side street off Winterfeldtplatz. New fitted kitchen, renovated bathroom with tub. Original wooden floors. The famous Winterfeldtplatz Saturday market is 2 minutes away.", a: "Goltzstraße 22, Berlin", c: "berlin", di: "Schöneberg", ty: "apartment", r: 2, s: 65, rc: 850, rw: 970, av: "2026-04-01", src: "immoscout" },
  { t: "Room in Chill WG — Akazienstraße", d: "Relaxed WG looking for a new flatmate. We're two women (27, 31) who enjoy cooking, Netflix, and the occasional board game night. Room is 16sqm, unfurnished. Shared bathroom and kitchen. Akazienstraße cafés downstairs.", a: "Akazienstraße 9, Berlin", c: "berlin", di: "Schöneberg", ty: "wg_room", r: 1, s: 16, rc: 450, rw: 510, av: "2026-03-15", src: "wg_gesucht" },
  { t: "Spacious Altbau near Nollendorfplatz", d: "Generous 3-room Altbau with bay window (Erker) in the living room. Two bedrooms, separate kitchen with dining area. Original Dielen and stucco ceilings throughout. Vibrant Nollendorfplatz neighborhood.", a: "Motzstraße 38, Berlin", c: "berlin", di: "Schöneberg", ty: "apartment", r: 3, s: 82, rc: 1100, rw: 1240, av: "2026-05-01", src: "immoscout" },
  { t: "Garden Studio in Quiet Side Street", d: "Ground-floor studio with direct access to a shared garden. Small but perfectly laid out — sleeping area, work niche, and kitchenette. Very quiet backyard position. Perfect for someone who works from home.", a: "Barbarossastraße 47, Berlin", c: "berlin", di: "Schöneberg", ty: "studio", r: 1, s: 29, rc: 540, rw: 620, av: "2026-03-01", src: "idealista" },

  // — Wedding (4) —
  { t: "Affordable Altbau near Leopoldplatz", d: "Solid 2-room apartment in a well-kept Wedding Altbau. Simple but functional kitchen, clean bathroom. Good natural light. Leopoldplatz U-Bahn is 3 minutes away. Weekly market on Wednesdays and Saturdays.", a: "Müllerstraße 83, Berlin", c: "berlin", di: "Wedding", ty: "apartment", r: 2, s: 55, rc: 580, rw: 680, av: "2026-03-01", src: "immoscout" },
  { t: "Budget Room in Student WG — Wedding", d: "Cheapest room in our 5-person student WG! We're loud, messy, and always up for a spontaneous Spätikauf run. Room is small but cozy. Shared kitchen is a work in progress. No couples. U6 Reinickendorfer Straße 2 min.", a: "Reinickendorfer Str. 66, Berlin", c: "berlin", di: "Wedding", ty: "wg_room", r: 1, s: 14, rc: 340, rw: 400, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Spacious 3-Room near Volkspark Rehberge", d: "Surprisingly spacious apartment in a quiet residential area. Three real rooms, not a converted living room situation. Kitchen with window, bathroom with tub. Volkspark Rehberge is perfect for jogging. Underrated neighborhood.", a: "Afrikanische Str. 19, Berlin", c: "berlin", di: "Wedding", ty: "apartment", r: 3, s: 70, rc: 720, rw: 840, av: "2026-04-01", src: "immoscout" },
  { t: "Compact Studio — Perfect for Students", d: "No-frills studio in a 1970s building. Clean, functional, and affordable. Kitchenette, shower bathroom, one main room. Seestraße U-Bahn 4 minutes. Beuth Hochschule campus nearby. All-in Nebenkosten — no surprises.", a: "Seestraße 105, Berlin", c: "berlin", di: "Wedding", ty: "studio", r: 1, s: 24, rc: 420, rw: 500, av: "2026-04-15", src: "idealista" },

  // — Tempelhof (3) —
  { t: "Family Apartment with Tempelhofer Feld Access", d: "Great family apartment just 200m from the Tempelhofer Feld entrance. Three proper rooms, modern bathroom, kitchen with dining space. South-facing balcony catches afternoon sun. Quiet residential block with courtyard playground.", a: "Tempelhofer Damm 52, Berlin", c: "berlin", di: "Tempelhof", ty: "apartment", r: 3, s: 80, rc: 870, rw: 990, av: "2026-05-01", src: "immoscout" },
  { t: "Quiet 2-Room near Alt-Tempelhof", d: "Calm 2-room apartment in a residential area. New windows keep noise out. Kitchen with all basics, bathroom recently tiled. Small balcony. Good bus connections, Alt-Tempelhof shops within walking distance.", a: "Manfred-von-Richthofen-Str. 14, Berlin", c: "berlin", di: "Tempelhof", ty: "apartment", r: 2, s: 58, rc: 640, rw: 740, av: "2026-03-15", src: "immoscout" },
  { t: "Room in Peaceful WG — Tempelhof", d: "Quiet WG in a residential Tempelhof street. Two current flatmates (both 30+, working full-time). Shared kitchen and bathroom. Room is 15sqm, bright, faces the street. We value tidiness and respect quiet hours.", a: "Boelckestraße 28, Berlin", c: "berlin", di: "Tempelhof", ty: "wg_room", r: 1, s: 15, rc: 380, rw: 440, av: "2026-04-01", src: "wg_gesucht" },

  // — Steglitz (3) —
  { t: "Green Oasis — Spacious Apartment near Botanical Garden", d: "Large 3-room apartment in a leafy Steglitz street. Just 5 minutes from the Botanical Garden. Parquet floors, two balconies, eat-in kitchen. Separate storage room. Perfect for nature-loving families or couples.", a: "Unter den Eichen 47, Berlin", c: "berlin", di: "Steglitz", ty: "apartment", r: 3, s: 88, rc: 950, rw: 1080, av: "2026-06-01", src: "immoscout" },
  { t: "Well-Connected 2-Room in Steglitz", d: "Practical 2-room apartment near Rathaus Steglitz. Kitchen with window, tiled bathroom. S1 and U9 both reachable in 5 minutes. Schlossstraße shopping center for daily needs. Solid apartment, fair price.", a: "Schlossstraße 120, Berlin", c: "berlin", di: "Steglitz", ty: "apartment", r: 2, s: 60, rc: 680, rw: 780, av: "2026-04-01", src: "immoscout" },
  { t: "Quiet Studio near Rathaus Steglitz", d: "Peaceful studio on the 2nd floor of a small residential building. New kitchen, shower bathroom. Big window with garden view. Steglitz is underrated — green, quiet, and only 20 minutes to Mitte by S-Bahn.", a: "Albrechtstraße 31, Berlin", c: "berlin", di: "Steglitz", ty: "studio", r: 1, s: 32, rc: 500, rw: 580, av: "2026-03-01", src: "idealista" },

  // ═══════════════════════════════════════════════
  // HAMBURG (30 listings)
  // ═══════════════════════════════════════════════

  // — Altona (4) —
  { t: "Altona Altbau with Elbe River Proximity", d: "Classic Hamburg Altbau in Altona with beautiful Stuck ceilings and herringbone parquet. Two bright rooms, balcony toward the courtyard. Walk to the Elbe riverside in 10 minutes. Altona station 5 min.", a: "Große Bergstraße 22, Hamburg", c: "hamburg", di: "Altona", ty: "apartment", r: 2, s: 58, rc: 750, rw: 870, av: "2026-03-01", src: "immoscout" },
  { t: "Room in Creative WG near Altona Station", d: "Vibrant WG in the heart of Altona! We're a filmmaker, a nurse, and a UX designer. Shared living room with projector. Room comes unfurnished, 16sqm with two windows. Street market on Tuesdays and Fridays.", a: "Max-Brauer-Allee 105, Hamburg", c: "hamburg", di: "Altona", ty: "wg_room", r: 1, s: 16, rc: 480, rw: 540, av: "2026-03-15", src: "wg_gesucht" },
  { t: "Family Apartment with Park View — Altona", d: "Spacious 3-room apartment overlooking a small neighborhood park. Renovated kitchen with Siemens appliances, two bedrooms, large living room. Building has elevator and basement storage. Schools and daycare within walking distance.", a: "Bahrenfelder Str. 67, Hamburg", c: "hamburg", di: "Altona", ty: "apartment", r: 3, s: 80, rc: 1050, rw: 1190, av: "2026-05-01", src: "immoscout" },
  { t: "Studio near Altona Fish Market", d: "Compact studio apartment in a lively Altona neighborhood. Kitchenette, shower room, and one open-plan space. Sunday fish market is a highlight. Great connections via S1/S3 from Altona station.", a: "Große Elbstraße 39, Hamburg", c: "hamburg", di: "Altona", ty: "studio", r: 1, s: 30, rc: 560, rw: 650, av: "2026-04-01", src: "idealista" },

  // — Eimsbüttel (4) —
  { t: "Beautiful Jugendstil Apartment — Eimsbüttel", d: "Stunning Jugendstil apartment with bay window, ornate tile stove (decorative), and original built-in bookshelf. Three rooms, eat-in kitchen, bathroom with tub. One of the most beautiful streets in Eimsbüttel. Eppendorfer Weg shops 2 min.", a: "Eppendorfer Weg 131, Hamburg", c: "hamburg", di: "Eimsbüttel", ty: "apartment", r: 3, s: 85, rc: 1150, rw: 1290, av: "2026-06-01", src: "immoscout" },
  { t: "Quiet 2-Room near Eimsbütteler Park", d: "Peaceful apartment facing a leafy courtyard. Two rooms, kitchen with dining space, clean bathroom. Walking distance to Eimsbütteler Stadtpark. Very popular residential area — won't last long.", a: "Bismarckstraße 88, Hamburg", c: "hamburg", di: "Eimsbüttel", ty: "apartment", r: 2, s: 62, rc: 830, rw: 950, av: "2026-04-01", src: "immoscout" },
  { t: "Furnished Room in Professional WG — Eimsbüttel", d: "Fully furnished room in a clean, organized WG of three professionals. Room includes bed, desk, and wardrobe. Fast internet, washing machine, dishwasher. We work normal hours and keep a tidy home. Minimum 6-month stay.", a: "Fruchtallee 42, Hamburg", c: "hamburg", di: "Eimsbüttel", ty: "wg_room", r: 1, s: 18, rc: 490, rw: 550, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Newly Renovated Studio — Eimsbüttel", d: "Just renovated from top to bottom. New kitchen, new bathroom, new floors. The studio is compact but smart — sliding partition separates sleeping area. Energy-efficient windows. Quiet backyard building.", a: "Weidenallee 15, Hamburg", c: "hamburg", di: "Eimsbüttel", ty: "studio", r: 1, s: 28, rc: 540, rw: 630, av: "2026-04-15", src: "immoscout" },

  // — Hamburg-Mitte (3) —
  { t: "Central Apartment near Hauptbahnhof", d: "Convenient city-center apartment. Two rooms, modern kitchen, clean bathroom. Everything is within walking distance — shopping, restaurants, Alster lake. S-Bahn and U-Bahn at Hauptbahnhof 5 min. Ideal for professionals.", a: "Lange Reihe 48, Hamburg", c: "hamburg", di: "Hamburg-Mitte", ty: "apartment", r: 2, s: 55, rc: 780, rw: 890, av: "2026-03-01", src: "immoscout" },
  { t: "Premium HafenCity Apartment with Harbor View", d: "Spectacular 4-room apartment in HafenCity with panoramic harbor views. Floor-to-ceiling windows, open kitchen with Miele appliances, two bathrooms, guest WC. Building has gym and underground parking. Elbphilharmonie 10 min walk.", a: "Am Sandtorkai 17, Hamburg", c: "hamburg", di: "Hamburg-Mitte", ty: "apartment", r: 4, s: 105, rc: 1600, rw: 1780, av: "2026-07-01", src: "immoscout" },
  { t: "Modern Studio in Hamburg-Mitte", d: "Well-designed studio in a recent development. Good insulation keeps heating costs low. Kitchenette with ceramic hob, modern shower room. Bike storage in basement. Central location for work and nightlife.", a: "Spadenteich 8, Hamburg", c: "hamburg", di: "Hamburg-Mitte", ty: "studio", r: 1, s: 34, rc: 650, rw: 740, av: "2026-05-01", src: "idealista" },

  // — Hamburg-Nord (3) —
  { t: "Bright 3-Room near Stadtpark", d: "Light-filled apartment near Hamburg Stadtpark. Three rooms, balcony, fitted kitchen with breakfast bar. The Stadtpark open-air pool and planetarium are a short walk away. U3 Borgweg 4 min.", a: "Barmbeker Straße 42, Hamburg", c: "hamburg", di: "Hamburg-Nord", ty: "apartment", r: 3, s: 78, rc: 980, rw: 1110, av: "2026-04-01", src: "immoscout" },
  { t: "Student-Friendly Room near UKE Hospital", d: "Affordable room in a 4-person student WG close to UKE university hospital. Perfect for medical students. Room is 15sqm, unfurnished. Shared kitchen is basic but functional. We clean on a rotation schedule.", a: "Martinistraße 60, Hamburg", c: "hamburg", di: "Hamburg-Nord", ty: "wg_room", r: 1, s: 15, rc: 420, rw: 480, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Well-Maintained Altbau — Hamburg-Nord", d: "Solid 2-room Altbau apartment in a quiet residential block. Original wood floors recently sanded and sealed. Kitchen with window, bathroom with tub. Basement storage and shared laundry room.", a: "Gertigstraße 19, Hamburg", c: "hamburg", di: "Hamburg-Nord", ty: "apartment", r: 2, s: 60, rc: 770, rw: 880, av: "2026-05-01", src: "immoscout" },

  // — Wandsbek (3) —
  { t: "Spacious Family Apartment — Wandsbek", d: "Generous 3-room apartment perfect for a family or couple. Large living room, two bedrooms, kitchen with dining area. Wandsbek Quarree shopping center is across the street. Good school district.", a: "Wandsbeker Chaussee 164, Hamburg", c: "hamburg", di: "Wandsbek", ty: "apartment", r: 3, s: 82, rc: 850, rw: 970, av: "2026-04-01", src: "immoscout" },
  { t: "Affordable 2-Room near Wandsbek Markt", d: "Clean, affordable 2-room apartment with small balcony. Kitchen has been updated recently. Bathroom is simple but clean. Wandsbek Markt U-Bahn directly outside. Good value for the area.", a: "Schloßstraße 32, Hamburg", c: "hamburg", di: "Wandsbek", ty: "apartment", r: 2, s: 54, rc: 620, rw: 720, av: "2026-03-15", src: "immoscout" },
  { t: "Budget-Friendly Room in Wandsbek WG", d: "Cheap and cheerful room in a relaxed 4-person WG. We're a mix of students and young workers. Kitchen is well-stocked, bathroom shared between two. Quiet neighborhood, good supermarkets nearby.", a: "Walddörferstraße 78, Hamburg", c: "hamburg", di: "Wandsbek", ty: "wg_room", r: 1, s: 14, rc: 370, rw: 430, av: "2026-03-01", src: "wg_gesucht" },

  // — St. Pauli (4) —
  { t: "Room in Lively WG on Schulterblatt", d: "Join our legendary Schanze WG! We throw dinner parties, go to Rote Flora events, and know every bartender on Schulterblatt. Room is 20sqm with a small balcony. Looking for someone outgoing and fun. Age 22-30 preferred.", a: "Schulterblatt 58, Hamburg", c: "hamburg", di: "St. Pauli", ty: "wg_room", r: 1, s: 20, rc: 540, rw: 610, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Vibrant St. Pauli Flat with Character", d: "Quirky 2-room apartment in a classic St. Pauli building. The living room has exposed brick and a huge old window. Kitchen is small but has everything. Reeperbahn nightlife at your feet, but the apartment is surprisingly quiet.", a: "Hein-Hoyer-Straße 22, Hamburg", c: "hamburg", di: "St. Pauli", ty: "apartment", r: 2, s: 50, rc: 780, rw: 890, av: "2026-04-15", src: "immoscout" },
  { t: "Compact Studio near Reeperbahn", d: "Tiny but efficient studio in the heart of St. Pauli. Everything you need in 25sqm. Good soundproofing despite the neighborhood. U3 St. Pauli 2 min walk. Not for light sleepers on Friday nights.", a: "Bernhard-Nocht-Straße 7, Hamburg", c: "hamburg", di: "St. Pauli", ty: "studio", r: 1, s: 25, rc: 520, rw: 600, av: "2026-03-01", src: "idealista" },
  { t: "Renovated Corner Apartment — St. Pauli", d: "Bright corner apartment with windows on two sides. Three rooms, recently renovated kitchen with stone countertop. Bathroom with walk-in shower. The Schanzenviertel energy is incredible — restaurants, bars, vintage shops everywhere.", a: "Detlev-Bremer-Straße 15, Hamburg", c: "hamburg", di: "St. Pauli", ty: "apartment", r: 3, s: 70, rc: 990, rw: 1120, av: "2026-05-01", src: "immoscout" },

  // — Ottensen (3) —
  { t: "Trendy Ottensen Apartment near Spritzenplatz", d: "Lovely apartment in one of Hamburg's most desirable neighborhoods. Two rooms, balcony with morning sun, open kitchen. Spritzenplatz cafés and Ottensen's boutique shopping scene at your doorstep. Altona station 8 min walk.", a: "Ottenser Hauptstraße 53, Hamburg", c: "hamburg", di: "Ottensen", ty: "apartment", r: 2, s: 64, rc: 870, rw: 990, av: "2026-04-01", src: "immoscout" },
  { t: "Creative WG Room in Ottensen", d: "Our WG is looking for a creative soul to join us! We're three freelancers who work from home and share a studio space in the apartment. Room is 17sqm, bright, with built-in shelving. We have a cat named Kafka.", a: "Friedensallee 28, Hamburg", c: "hamburg", di: "Ottensen", ty: "wg_room", r: 1, s: 17, rc: 500, rw: 560, av: "2026-03-15", src: "wg_gesucht" },
  { t: "Stylish 3-Room in Ottensen's Heart", d: "Beautifully designed 3-room apartment in a converted industrial building. Open brick, modern kitchen, two proper bedrooms. The neighborhood has everything — cinema, organic supermarket, weekly market. Very popular listing.", a: "Bahrenfelder Str. 120, Hamburg", c: "hamburg", di: "Ottensen", ty: "apartment", r: 3, s: 76, rc: 1080, rw: 1210, av: "2026-06-01", src: "immoscout" },

  // — Barmbek (3) —
  { t: "Canal-Side Apartment — Barmbek", d: "Charming 2-room apartment near the Barmbek canals. Watch ducks from your kitchen window. Renovated bathroom, original wooden floors. The neighborhood has transformed — hip cafés and old-school Kneipen side by side.", a: "Stückenstraße 14, Hamburg", c: "hamburg", di: "Barmbek", ty: "apartment", r: 2, s: 56, rc: 670, rw: 770, av: "2026-04-01", src: "immoscout" },
  { t: "Bright Studio near Barmbek-Nord", d: "Sun-drenched studio on the top floor. Sloped ceilings add charm. Kitchen area with everything you need. Bathroom with skylight. Barmbek-Nord area is quiet and green, with easy U3 access downtown.", a: "Hufnerstraße 42, Hamburg", c: "hamburg", di: "Barmbek", ty: "studio", r: 1, s: 27, rc: 470, rw: 550, av: "2026-03-01", src: "idealista" },
  { t: "Quiet Room in Barmbek WG", d: "Calm, tidy WG looking for a third flatmate. We're both in our early 30s and work regular hours. Room is 16sqm, courtyard-facing (very quiet). Shared kitchen with balcony access. Weekly cleaning schedule works well.", a: "Fuhlsbüttler Straße 198, Hamburg", c: "hamburg", di: "Barmbek", ty: "wg_room", r: 1, s: 16, rc: 390, rw: 450, av: "2026-04-15", src: "wg_gesucht" },

  // — Bergedorf (2) —
  { t: "Spacious Apartment near Bergedorf Castle", d: "Generous 3-room apartment in Hamburg's historic Bergedorf district. Near the charming castle and old town. Kitchen with pantry, bathroom with tub, balcony. Perfect for families seeking space at a reasonable price.", a: "Bergedorfer Str. 68, Hamburg", c: "hamburg", di: "Bergedorf", ty: "apartment", r: 3, s: 85, rc: 780, rw: 900, av: "2026-05-01", src: "immoscout" },
  { t: "Affordable Family Flat — Bergedorf", d: "Practical 2-room apartment in a quiet residential area. Good schools nearby, supermarkets within walking distance. Kitchen and bathroom are functional. S2 to Hamburg city center in 25 minutes.", a: "Vierlandenstraße 23, Hamburg", c: "hamburg", di: "Bergedorf", ty: "apartment", r: 2, s: 60, rc: 580, rw: 680, av: "2026-03-01", src: "immoscout" },

  // — Harburg (1) —
  { t: "Well-Connected Flat near Harburg Station", d: "Clean 2-room apartment near Harburg S-Bahn station. Recently painted, functional kitchen, shower bathroom. S3/S31 to Hauptbahnhof in 20 min. Harburg shopping center nearby. Great value for money.", a: "Lüneburger Str. 17, Hamburg", c: "hamburg", di: "Harburg", ty: "apartment", r: 2, s: 55, rc: 520, rw: 620, av: "2026-03-15", src: "immoscout" },

  // ═══════════════════════════════════════════════
  // MUNICH (30 listings)
  // ═══════════════════════════════════════════════

  // — Schwabing (4) —
  { t: "Classic Schwabing Altbau near Münchner Freiheit", d: "Quintessential Schwabing apartment with Altbau charm. Two rooms, high ceilings, original parquet, balcony to the street. Kitchen with space for a small table. U3/U6 Münchner Freiheit directly around the corner.", a: "Leopoldstraße 82, München", c: "munich", di: "Schwabing", ty: "apartment", r: 2, s: 60, rc: 1050, rw: 1180, av: "2026-04-01", src: "immoscout" },
  { t: "Room in Academic WG near LMU", d: "Room in a 3-person WG of PhD students and researchers. We're international (German, Spanish, Korean) and speak English at home. Shared living room is great for studying. LMU campus and Englischer Garten both 5 min walk.", a: "Ainmillerstraße 24, München", c: "munich", di: "Schwabing", ty: "wg_room", r: 1, s: 18, rc: 620, rw: 690, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Elegant 3-Room near Englischer Garten", d: "Refined apartment on a quiet Schwabing street, just steps from Englischer Garten. Three rooms with herringbone parquet, two with balconies. Recently modernized kitchen and bathroom. Elevator in the building.", a: "Hohenzollernstraße 56, München", c: "munich", di: "Schwabing", ty: "apartment", r: 3, s: 88, rc: 1500, rw: 1660, av: "2026-06-01", src: "immoscout" },
  { t: "Modern Studio in Schwabing-West", d: "Contemporary studio in a 2019 building. High-quality kitchen, rain shower, oak floors. Floor-to-ceiling windows bring in plenty of light. Building has communal rooftop terrace. Bike-friendly area.", a: "Belgradstraße 33, München", c: "munich", di: "Schwabing", ty: "studio", r: 1, s: 30, rc: 720, rw: 810, av: "2026-04-15", src: "immoscout" },

  // — Maxvorstadt (4) —
  { t: "Bright Apartment near Pinakotheken", d: "Art lovers' dream location — three Pinakothek museums within walking distance. Bright 2-room apartment with white walls, wood floors, and large windows. Kitchen with dishwasher. Perfect for culture enthusiasts.", a: "Türkenstraße 47, München", c: "munich", di: "Maxvorstadt", ty: "apartment", r: 2, s: 55, rc: 920, rw: 1040, av: "2026-03-15", src: "immoscout" },
  { t: "Student Room near TU München", d: "Small but well-priced room in a 4-person student WG. Two minutes from TU campus. Room is unfurnished, 15sqm. Shared kitchen with dishwasher. We're all engineering students who respect quiet study time.", a: "Arcisstraße 19, München", c: "munich", di: "Maxvorstadt", ty: "wg_room", r: 1, s: 15, rc: 550, rw: 610, av: "2026-04-01", src: "wg_gesucht" },
  { t: "Cozy Studio near Königsplatz", d: "Charming studio apartment in the museum quarter. Small but perfectly organized — sleeping area, desk niche, and separate kitchen corner. Beautiful classic building with courtyard. Königsplatz U-Bahn 3 min.", a: "Brienner Straße 15, München", c: "munich", di: "Maxvorstadt", ty: "studio", r: 1, s: 28, rc: 680, rw: 770, av: "2026-03-01", src: "idealista" },
  { t: "Renovated Altbau — Maxvorstadt", d: "Recently renovated 3-room Altbau with preserved ceiling stucco and new oak floors. Modern kitchen with stone countertop, rain shower in bathroom. Central yet quiet courtyard position. Walking distance to everything.", a: "Theresienstraße 72, München", c: "munich", di: "Maxvorstadt", ty: "apartment", r: 3, s: 75, rc: 1280, rw: 1410, av: "2026-05-01", src: "immoscout" },

  // — Haidhausen (4) —
  { t: "Charming Flat near Wiener Platz", d: "Haidhausen at its best — 2-room apartment near the daily Wiener Platz market. Pick up fresh bread and vegetables downstairs. Apartment has wooden floors, white kitchen, and a small balcony. S-Bahn Rosenheimer Platz 5 min.", a: "Wörthstraße 14, München", c: "munich", di: "Haidhausen", ty: "apartment", r: 2, s: 58, rc: 950, rw: 1070, av: "2026-04-01", src: "immoscout" },
  { t: "Family Apartment with Isar Proximity", d: "Excellent family apartment in Haidhausen. Three rooms, modern kitchen, bathroom with tub and separate shower. The Isar river and its gravel beaches are a 10-minute walk. Great schools in the area.", a: "Steinstraße 38, München", c: "munich", di: "Haidhausen", ty: "apartment", r: 3, s: 82, rc: 1350, rw: 1490, av: "2026-06-01", src: "immoscout" },
  { t: "Spacious Room in Haidhausen WG", d: "Big room (20sqm) in a friendly 3-person WG. Shared modern kitchen and living room. Two bathrooms in the apartment. Room has its own small balcony. We enjoy Isar barbecues in summer and board games in winter.", a: "Preysingstraße 42, München", c: "munich", di: "Haidhausen", ty: "wg_room", r: 1, s: 20, rc: 580, rw: 650, av: "2026-03-01", src: "wg_gesucht" },
  { t: "Studio near Ostbahnhof", d: "Practical studio in the Haidhausen/Ostbahnhof area. Recently updated with new kitchen and bathroom. Open-plan layout with sleeping alcove. S-Bahn Ostbahnhof 3 min — fast connections across Munich.", a: "Rosenheimer Str. 95, München", c: "munich", di: "Haidhausen", ty: "studio", r: 1, s: 32, rc: 720, rw: 810, av: "2026-04-15", src: "immoscout" },

  // — Sendling (3) —
  { t: "Quiet 2-Room near Harras", d: "Calm residential apartment in Sendling. Two rooms, kitchen with dining nook, clean bathroom. Harras U-Bahn hub (U3/U6) is 5 minutes away. Großmarkthalle nearby for bulk shopping. Quiet, family-oriented street.", a: "Daiserstraße 27, München", c: "munich", di: "Sendling", ty: "apartment", r: 2, s: 62, rc: 880, rw: 1000, av: "2026-04-01", src: "immoscout" },
  { t: "Sunny Apartment near Flaucher", d: "Lovely 3-room apartment in Sendling, close to the Flaucher Isar beach. South-facing living room, two bedrooms, eat-in kitchen. Balcony catches afternoon sun. Perfect for Isar swimmers and joggers.", a: "Thalkirchner Str. 54, München", c: "munich", di: "Sendling", ty: "apartment", r: 3, s: 78, rc: 1150, rw: 1290, av: "2026-05-01", src: "immoscout" },
  { t: "Affordable Room in Sendling WG", d: "Budget-friendly room in a 4-person WG. Sendling is a quiet, residential neighborhood with easy U-Bahn access. Room is small (14sqm) but has a nice window. Shared kitchen and one bathroom. We're easygoing.", a: "Plinganserstraße 63, München", c: "munich", di: "Sendling", ty: "wg_room", r: 1, s: 14, rc: 480, rw: 540, av: "2026-03-01", src: "wg_gesucht" },

  // — Bogenhausen (3) —
  { t: "Premium Apartment near Prinzregententheater", d: "High-end 3-room apartment in one of Munich's most prestigious neighborhoods. Parquet floors, ceiling-height built-in wardrobes, two bathrooms. Building from 1910, impeccably maintained. Prinzregententheater and Friedensengel nearby.", a: "Prinzregentenstraße 87, München", c: "munich", di: "Bogenhausen", ty: "apartment", r: 3, s: 92, rc: 1480, rw: 1640, av: "2026-07-01", src: "immoscout" },
  { t: "Green and Quiet — Bogenhausen Flat", d: "Peaceful 2-room apartment in tree-lined Bogenhausen. Balcony overlooking a green courtyard, kitchen with all appliances, bathroom with tub. The neighborhood feels suburban but is only 10 min by tram to Marienplatz.", a: "Mauerkircherstraße 20, München", c: "munich", di: "Bogenhausen", ty: "apartment", r: 2, s: 65, rc: 1050, rw: 1180, av: "2026-04-01", src: "immoscout" },
  { t: "Newly Built Studio in Bogenhausen", d: "Brand-new studio in a 2024 residential building. Smart home features, video intercom, underground bike storage. Kitchen with Neff appliances, bathroom with heated floor. Energy-efficient — low Nebenkosten.", a: "Ismaninger Str. 48, München", c: "munich", di: "Bogenhausen", ty: "studio", r: 1, s: 35, rc: 750, rw: 840, av: "2026-05-01", src: "immoscout" },

  // — Lehel (3) —
  { t: "Elegant Lehel Apartment near Eisbach", d: "Sophisticated 2-room apartment in Munich's Lehel district. Walking distance to the famous Eisbach wave and Englischer Garten. Original stucco, renovated kitchen and bathroom, courtyard-facing bedroom.", a: "St.-Anna-Straße 12, München", c: "munich", di: "Lehel", ty: "apartment", r: 2, s: 58, rc: 1020, rw: 1150, av: "2026-04-15", src: "immoscout" },
  { t: "Luxury Altbau in Munich's Lehel", d: "Exceptional 4-room apartment in a grand Lehel townhouse. 4m ceilings, double doors between rooms, marble fireplace (decorative). Separate study, master bedroom with en-suite. One of Munich's finest residential addresses.", a: "Thierschstraße 33, München", c: "munich", di: "Lehel", ty: "apartment", r: 4, s: 115, rc: 2100, rw: 2300, av: "2026-08-01", src: "immoscout" },
  { t: "Central Room near Maximilianstraße", d: "Rare WG room in premium Lehel location. 16sqm room in a 3-person WG. Shared kitchen and bathroom. We're two professionals (lawyer, consultant) looking for a third. Must be tidy and respectful. Maximilianstraße luxury shopping downstairs.", a: "Liebigstraße 15, München", c: "munich", di: "Lehel", ty: "wg_room", r: 1, s: 16, rc: 600, rw: 670, av: "2026-03-15", src: "wg_gesucht" },

  // — Neuhausen (3) —
  { t: "Cozy Flat near Rotkreuzplatz", d: "Welcoming 2-room apartment in Neuhausen, one of Munich's most livable neighborhoods. Kitchen with breakfast bar, bathroom with tub. Rotkreuzplatz U-Bahn (U1/U7) is 3 minutes away. Nymphenburg Palace park nearby for weekend strolls.", a: "Nymphenburger Str. 120, München", c: "munich", di: "Neuhausen", ty: "apartment", r: 2, s: 60, rc: 900, rw: 1020, av: "2026-04-01", src: "immoscout" },
  { t: "Family-Friendly Neuhausen Apartment", d: "Spacious 3-room apartment in a quiet Neuhausen side street. Living room with bay window, two bedrooms, kitchen with dishwasher. Building has elevator and basement storage. Excellent daycare and school options in the area.", a: "Donnersbergerstraße 42, München", c: "munich", di: "Neuhausen", ty: "apartment", r: 3, s: 80, rc: 1200, rw: 1350, av: "2026-06-01", src: "immoscout" },
  { t: "Room in Professional WG — Neuhausen", d: "Working professionals WG in Neuhausen. We're a teacher and a software developer, both 30+. Looking for someone with a regular schedule who enjoys a clean, organized home. Room is 17sqm, unfurnished. Nymphenburg Park 10 min.", a: "Schulstraße 8, München", c: "munich", di: "Neuhausen", ty: "wg_room", r: 1, s: 17, rc: 530, rw: 590, av: "2026-03-01", src: "wg_gesucht" },

  // — Giesing (3) —
  { t: "Affordable Gem near Giesinger Bräu", d: "Hidden gem in up-and-coming Giesing. Two rooms, simple but honest apartment. The neighborhood brewery (Giesinger Bräu) is a 5-minute walk. U2 Silberhornstraße nearby. One of the last affordable areas in Munich proper.", a: "Tegernseer Landstr. 82, München", c: "munich", di: "Giesing", ty: "apartment", r: 2, s: 54, rc: 780, rw: 890, av: "2026-03-01", src: "immoscout" },
  { t: "Small but Smart Studio — Giesing", d: "Cleverly designed studio apartment making the most of 26sqm. Lofted sleeping area frees up floor space for living/working. Modern kitchenette and shower room. Perfect for a single person who values location over space.", a: "Martin-Luther-Str. 15, München", c: "munich", di: "Giesing", ty: "studio", r: 1, s: 26, rc: 560, rw: 640, av: "2026-04-01", src: "idealista" },
  { t: "Budget Room near Candidplatz", d: "No-frills room in a 4-person WG near Candidplatz U-Bahn. We're all students on a budget. Kitchen is shared and basic. Room is 15sqm with a desk area. Rent is all-inclusive — simple and affordable.", a: "Candidstraße 30, München", c: "munich", di: "Giesing", ty: "wg_room", r: 1, s: 15, rc: 450, rw: 510, av: "2026-03-01", src: "wg_gesucht" },

  // — Pasing (2) —
  { t: "Spacious Flat near Pasing Arcaden", d: "Roomy 3-room apartment near the Pasing Arcaden shopping center. Kitchen with all modern appliances, two bedrooms, large living room. Pasing S-Bahn is a major transit hub — quick connections anywhere in Munich.", a: "Landsberger Str. 410, München", c: "munich", di: "Pasing", ty: "apartment", r: 3, s: 78, rc: 1050, rw: 1180, av: "2026-05-01", src: "immoscout" },
  { t: "Quiet 2-Room in Pasing", d: "Peaceful apartment in a Pasing residential street. Two rooms, fitted kitchen, clean bathroom. Small balcony with evening sun. The area feels like a village within the city. Good for anyone seeking calm.", a: "Planegger Str. 9, München", c: "munich", di: "Pasing", ty: "apartment", r: 2, s: 58, rc: 820, rw: 930, av: "2026-03-15", src: "immoscout" },

  // — Trudering (1) —
  { t: "Green Family Flat in Trudering", d: "Spacious apartment in Munich's eastern suburb of Trudering. Three rooms, garden access, family-friendly building. S-Bahn Trudering connects to city center in 15 min. Quiet streets, parks, and forests nearby. Ideal for families.", a: "Wasserburger Landstr. 54, München", c: "munich", di: "Trudering", ty: "apartment", r: 3, s: 85, rc: 980, rw: 1110, av: "2026-04-01", src: "immoscout" },
];

export function generateSeedListings(): Listing[] {
  return SEEDS.map((s, i) => {
    const key = `${s.c}-${s.di}`;
    const [baseLat, baseLng] = COORDS[key] || [52.52, 13.405];
    // Deterministic offset per listing for map pin spread
    const latOff = Math.sin(i * 7.3 + 1.7) * 0.004;
    const lngOff = Math.cos(i * 11.1 + 2.3) * 0.004;
    // Deterministic scam score: mostly low, occasionally medium
    const baseScam = ((i * 13 + 5) % 20) / 100;
    const scamBoost = i % 17 === 0 ? 0.25 : i % 23 === 0 ? 0.15 : 0;
    const scamScore = parseFloat((0.03 + baseScam + scamBoost).toFixed(2));

    return {
      id: `seed-${i + 1}`,
      source_platform: s.src,
      source_url: `https://example.com/listing/${i + 1}`,
      title: s.t,
      description_raw: s.d,
      description_summary: `${s.s}sqm ${s.ty.replace("_", " ")} in ${s.di}. ${s.r} room${s.r > 1 ? "s" : ""}, €${s.rw} warm.`,
      address: s.a,
      lat: baseLat + latOff,
      lng: baseLng + lngOff,
      city: s.c,
      district: s.di,
      rent_cold: s.rc,
      rent_warm: s.rw,
      deposit: s.rc * 2,
      sqm: s.s,
      rooms: s.r,
      available_from: s.av,
      listing_type: s.ty,
      scam_score: scamScore,
      is_active: true,
      first_seen_at: new Date(Date.now() - (i * 2 + 1) * 3600000),
      last_seen_at: new Date(),
      images: getListingImages(i),
    };
  });
}
