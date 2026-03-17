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
import type { Match, MatchAction } from "@/types";

// --- Firestore CRUD ---

export async function getMatchesByUser(userId: string): Promise<Match[]> {
  const q = query(
    collection(db, "matches"),
    where("userId", "==", userId),
    orderBy("relevance_score", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Match);
}

export async function getMatchById(id: string): Promise<Match | null> {
  const snap = await getDoc(doc(db, "matches", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Match;
}

export async function createMatch(data: Omit<Match, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "matches"), data);
  return ref.id;
}

export async function updateMatchAction(
  id: string,
  action: MatchAction
): Promise<void> {
  await updateDoc(doc(db, "matches", id), { user_action: action });
}

// Re-export mock data from centralized mocks
export { generateMockMatches, type MockMatchWithListing } from "@/mocks/matches";
