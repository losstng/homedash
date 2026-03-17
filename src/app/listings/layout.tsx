import { AuthenticatedLayout } from '@/components/layout/AuthenticatedLayout';

export default function ListingsLayout({ children }: { children: React.ReactNode }) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}
