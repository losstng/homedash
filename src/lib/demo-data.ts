import type { User } from "@/types";

/** Pre-populated demo user profile — bypasses Firebase Auth */
export const DEMO_USER_PROFILE: User = {
  id: "demo-user",
  email: "alex.mueller@example.com",
  name: "Alex Mueller",
  photoURL: undefined,
  language_preference: "en",
  nationality: "German",
  relocation_city: "berlin",
  budget_min: 500,
  budget_max: 900,
  move_in_date: "2026-04-01",
  preferred_districts: ["Mitte", "Prenzlauer Berg", "Kreuzberg", "Friedrichshain"],
  documents: [
    { id: "doc-1", userId: "demo-user", type: "schufa", file_name: "schufa_report.pdf", storage_path: "", uploaded_at: new Date("2026-02-01") },
    { id: "doc-2", userId: "demo-user", type: "income_proof", file_name: "income_proof.pdf", storage_path: "", uploaded_at: new Date("2026-02-03") },
    { id: "doc-3", userId: "demo-user", type: "id_scan", file_name: "id_scan.pdf", storage_path: "", uploaded_at: new Date("2026-02-05") },
  ],
  subscription_tier: "standard",
  stripe_customer_id: null,
  profile_completeness_score: 85,
  created_at: new Date("2026-01-15"),
  updated_at: new Date("2026-02-14"),
};
