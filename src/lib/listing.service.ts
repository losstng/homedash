import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  getDoc,
  doc,
  DocumentSnapshot,
  QueryConstraint,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PAGE_SIZE as CONFIG_PAGE_SIZE } from "@/config/app";
import type { Listing, City, ListingType } from "@/types";

export interface ListingFilters {
  city?: City;
  district?: string;
  rentMin?: number;
  rentMax?: number;
  roomsMin?: number;
  sqmMin?: number;
  availableFrom?: string;
  listingType?: ListingType;
  searchQuery?: string;
  maxScamScore?: number;
}

const PAGE_SIZE = CONFIG_PAGE_SIZE;

export async function getListings(
  filters: ListingFilters,
  lastDoc?: DocumentSnapshot
): Promise<{ listings: Listing[]; lastDoc: DocumentSnapshot | null; hasMore: boolean }> {
  const constraints: QueryConstraint[] = [where("is_active", "==", true)];

  if (filters.city) {
    constraints.push(where("city", "==", filters.city));
  }
  if (filters.rentMax) {
    constraints.push(where("rent_warm", "<=", filters.rentMax));
  }

  constraints.push(orderBy("first_seen_at", "desc"));
  constraints.push(limit(PAGE_SIZE + 1));

  if (lastDoc) {
    constraints.push(startAfter(lastDoc));
  }

  const q = query(collection(db, "listings"), ...constraints);
  const snapshot = await getDocs(q);

  const docs = snapshot.docs;
  const hasMore = docs.length > PAGE_SIZE;
  const pageDocs = hasMore ? docs.slice(0, PAGE_SIZE) : docs;

  const listings = pageDocs.map((d) => ({ id: d.id, ...d.data() }) as Listing);

  // Client-side filters for fields that can't be compound-queried
  const filtered = listings.filter((l) => {
    if (filters.district && l.district !== filters.district) return false;
    if (filters.rentMin && l.rent_warm < filters.rentMin) return false;
    if (filters.roomsMin && l.rooms < filters.roomsMin) return false;
    if (filters.sqmMin && l.sqm < filters.sqmMin) return false;
    if (filters.listingType && l.listing_type !== filters.listingType) return false;
    if (filters.maxScamScore !== undefined && l.scam_score > filters.maxScamScore) return false;
    return true;
  });

  return {
    listings: filtered,
    lastDoc: pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] as unknown as DocumentSnapshot : null,
    hasMore,
  };
}

export async function getListingById(id: string): Promise<Listing | null> {
  const snap = await getDoc(doc(db, "listings", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Listing;
}

// Re-export seed data from centralized mocks
export { generateSeedListings } from "@/mocks/listings";
