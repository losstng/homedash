import ApplicationDetailClient from "./ApplicationDetailClient";

export function generateStaticParams() {
  return Array.from({ length: 10 }, (_, i) => ({ id: `mock-app-${i + 1}` }));
}

export default function ApplicationDetailPage() {
  return <ApplicationDetailClient />;
}
