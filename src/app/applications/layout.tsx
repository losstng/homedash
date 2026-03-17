import { AuthenticatedLayout } from '@/components/layout/AuthenticatedLayout';

export default function ApplicationsLayout({ children }: { children: React.ReactNode }) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}
