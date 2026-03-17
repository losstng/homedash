import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Application } from "@/types";

// --- Firestore CRUD ---

export async function getApplicationsByUser(userId: string): Promise<Application[]> {
  const q = query(
    collection(db, "applications"),
    where("userId", "==", userId),
    orderBy("created_at", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Application);
}

export async function getApplicationById(id: string): Promise<Application | null> {
  const snap = await getDoc(doc(db, "applications", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Application;
}

export async function createApplication(data: Omit<Application, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "applications"), data);
  return ref.id;
}

export async function updateApplication(
  id: string,
  data: Partial<Pick<Application, "generated_text_de" | "generated_text_en" | "status" | "sent_at">>
): Promise<void> {
  await updateDoc(doc(db, "applications", id), { ...data, updated_at: new Date() });
}

export async function markApplicationSent(id: string): Promise<void> {
  await updateApplication(id, { status: "sent", sent_at: new Date() });
}

// Re-export mock generators from centralized mocks
export { generateMockApplicationDe, generateMockApplicationEn, generateMockApplications } from "@/mocks/applications";
