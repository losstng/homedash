import ListingDetailClient from "./ListingDetailClient";

export function generateStaticParams() {
  return Array.from({ length: 100 }, (_, i) => ({ id: `seed-${i + 1}` }));
}

export default function ListingDetailPage() {
  return <ListingDetailClient />;
}
