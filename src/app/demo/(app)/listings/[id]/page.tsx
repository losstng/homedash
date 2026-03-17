import ListingDetailClient from "@/app/listings/[id]/ListingDetailClient";

export function generateStaticParams() {
  return Array.from({ length: 100 }, (_, i) => ({ id: `seed-${i + 1}` }));
}

export default function DemoListingDetail() {
  return <ListingDetailClient />;
}
