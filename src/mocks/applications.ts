import type { Application, Listing, User } from "@/types";

export function generateMockApplicationDe(listing: Listing, profile: Partial<User>): string {
  const name = profile.name || "Max Mustermann";
  const nationality = profile.nationality || "German";
  const city = listing.city.charAt(0).toUpperCase() + listing.city.slice(1);
  const moveIn = profile.move_in_date || "sofort";
  const budgetMin = profile.budget_min || 500;
  const budgetMax = profile.budget_max || 1500;

  return `Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Wohnungsanzeige für die ${listing.rooms}-Zimmer-Wohnung in ${listing.district}, ${city} gelesen. Ich möchte mich hiermit als Mieter bewerben.

Zu meiner Person: Mein Name ist ${name}, ich bin ${nationality} und plane einen Umzug nach ${city} zum ${moveIn}. Ich bin berufstätig und verfüge über ein stabiles Einkommen, das die Miete von €${listing.rent_warm} problemlos abdeckt.

Mein Budget liegt zwischen €${budgetMin} und €${budgetMax}, und die Lage in ${listing.district} entspricht genau meinen Vorstellungen. Die Wohnung mit ${listing.sqm} m² bietet genau den Raum, den ich suche.

Ich bin ein zuverlässiger und ordentlicher Mieter und würde mich sehr freuen, die Wohnung besichtigen zu dürfen. Alle erforderlichen Unterlagen (Schufa-Auskunft, Einkommensnachweise, Personalausweis) kann ich Ihnen umgehend zur Verfügung stellen.

Ich freue mich auf Ihre Rückmeldung.

Mit freundlichen Grüßen,
${name}`;
}

export function generateMockApplicationEn(listing: Listing, profile: Partial<User>): string {
  const name = profile.name || "Max Mustermann";
  const nationality = profile.nationality || "German";
  const city = listing.city.charAt(0).toUpperCase() + listing.city.slice(1);
  const moveIn = profile.move_in_date || "immediately";
  const budgetMin = profile.budget_min || 500;
  const budgetMax = profile.budget_max || 1500;

  return `Dear Sir or Madam,

I am writing with great interest regarding your apartment listing for the ${listing.rooms}-room apartment in ${listing.district}, ${city}. I would like to apply as a tenant.

About me: My name is ${name}, I am ${nationality} and planning to relocate to ${city} by ${moveIn}. I am employed with a stable income that comfortably covers the rent of €${listing.rent_warm}.

My budget ranges from €${budgetMin} to €${budgetMax}, and the location in ${listing.district} is exactly what I am looking for. The apartment at ${listing.sqm} m² offers exactly the space I need.

I am a reliable and tidy tenant and would be delighted to arrange a viewing. All required documents (Schufa credit report, income proof, ID) can be provided immediately.

I look forward to hearing from you.

Kind regards,
${name}`;
}

export function generateMockApplications(): Application[] {
  return [
    {
      id: "mock-app-1",
      userId: "mock-user",
      listingId: "seed-1",
      listing_title: "2-Room Apartment in Mitte",
      listing_rent_warm: 960,
      listing_district: "Mitte",
      listing_city: "Berlin",
      generated_text_de: "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Wohnungsanzeige für die 2-Zimmer-Wohnung in Mitte, Berlin gelesen...",
      generated_text_en: "Dear Sir or Madam,\n\nI am writing with great interest regarding your apartment listing for the 2-room apartment in Mitte, Berlin...",
      status: "sent",
      sent_at: new Date("2026-02-13"),
      landlord_response: null,
      created_at: new Date("2026-02-13"),
      updated_at: new Date("2026-02-13"),
    },
    {
      id: "mock-app-2",
      userId: "mock-user",
      listingId: "seed-4",
      listing_title: "WG Room in Prenzlauer Berg",
      listing_rent_warm: 720,
      listing_district: "Prenzlauer Berg",
      listing_city: "Berlin",
      generated_text_de: "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Wohnungsanzeige für das WG-Zimmer in Prenzlauer Berg gelesen...",
      generated_text_en: "Dear Sir or Madam,\n\nI am writing with great interest regarding your WG room listing in Prenzlauer Berg...",
      status: "viewed",
      sent_at: new Date("2026-02-12"),
      landlord_response: null,
      created_at: new Date("2026-02-12"),
      updated_at: new Date("2026-02-12"),
    },
    {
      id: "mock-app-3",
      userId: "mock-user",
      listingId: "seed-7",
      listing_title: "Studio in Schwabing",
      listing_rent_warm: 890,
      listing_district: "Schwabing",
      listing_city: "Munich",
      generated_text_de: "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige für das Studio in Schwabing, München gelesen...",
      generated_text_en: "Dear Sir or Madam,\n\nI am writing with great interest regarding your studio listing in Schwabing, Munich...",
      status: "responded",
      sent_at: new Date("2026-02-10"),
      landlord_response: "Thank you for your application. We would like to invite you for a viewing on Feb 20.",
      created_at: new Date("2026-02-10"),
      updated_at: new Date("2026-02-14"),
    },
    {
      id: "mock-app-4",
      userId: "mock-user",
      listingId: "seed-2",
      listing_title: "3-Room Apartment in Kreuzberg",
      listing_rent_warm: 1150,
      listing_district: "Kreuzberg",
      listing_city: "Berlin",
      generated_text_de: "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Wohnungsanzeige für die 3-Zimmer-Wohnung in Kreuzberg gelesen...",
      generated_text_en: "Dear Sir or Madam,\n\nI am writing with great interest regarding your 3-room apartment in Kreuzberg, Berlin...",
      status: "draft",
      sent_at: null,
      landlord_response: null,
      created_at: new Date("2026-02-14"),
      updated_at: new Date("2026-02-14"),
    },
    {
      id: "mock-app-5",
      userId: "mock-user",
      listingId: "seed-10",
      listing_title: "2-Room Apartment in Eimsbüttel",
      listing_rent_warm: 980,
      listing_district: "Eimsbüttel",
      listing_city: "Hamburg",
      generated_text_de: "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Wohnungsanzeige in Eimsbüttel gelesen...",
      generated_text_en: "Dear Sir or Madam,\n\nI am writing with great interest regarding your apartment in Eimsbüttel, Hamburg...",
      status: "rejected",
      sent_at: new Date("2026-02-08"),
      landlord_response: "Thank you for your interest, but we have decided to go with another applicant.",
      created_at: new Date("2026-02-08"),
      updated_at: new Date("2026-02-11"),
    },
  ];
}
