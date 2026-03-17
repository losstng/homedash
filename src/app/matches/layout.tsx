import { AuthenticatedLayout } from '@/components/layout/AuthenticatedLayout';

export default function MatchesLayout({ children }: { children: React.ReactNode }) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}
