import { doc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { User, UserDocument, DocumentType } from "@/types";

export async function updateUserProfile(
  userId: string,
  data: Partial<Omit<User, "id" | "created_at">>
): Promise<void> {
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, { ...data, updated_at: new Date() });
}

export async function uploadDocument(
  userId: string,
  file: File,
  type: DocumentType
): Promise<UserDocument> {
  const storagePath = `users/${userId}/documents/${type}_${Date.now()}_${file.name}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, file);
  const downloadUrl = await getDownloadURL(storageRef);

  const userDoc: UserDocument = {
    id: `${type}_${Date.now()}`,
    userId,
    type,
    file_name: file.name,
    storage_path: storagePath,
    uploaded_at: new Date(),
  };

  // Update user's documents array
  const userRef = doc(db, "users", userId);
  const { arrayUnion } = await import("firebase/firestore");
  await updateDoc(userRef, {
    documents: arrayUnion(userDoc),
    updated_at: new Date(),
  });

  return { ...userDoc, storage_path: downloadUrl };
}

export function calculateProfileCompleteness(profile: Partial<User>): number {
  const fields = [
    { key: "name", weight: 15 },
    { key: "nationality", weight: 10 },
    { key: "relocation_city", weight: 15 },
    { key: "budget_max", weight: 15 },
    { key: "move_in_date", weight: 15 },
    { key: "preferred_districts", weight: 10, check: (v: unknown) => Array.isArray(v) && v.length > 0 },
    { key: "documents", weight: 20, check: (v: unknown) => Array.isArray(v) && v.length > 0 },
  ];

  let score = 0;
  for (const field of fields) {
    const value = profile[field.key as keyof User];
    if (field.check) {
      if (field.check(value)) score += field.weight;
    } else if (value) {
      score += field.weight;
    }
  }
  return score;
}
