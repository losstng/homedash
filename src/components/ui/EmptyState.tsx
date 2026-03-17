import NavIcon from "@/components/layout/NavIcon";
import Button from "@/components/ui/Button";
import Link from "next/link";

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {icon && (
        <div className="mb-4">
          <NavIcon icon={icon} className="w-12 h-12 text-gray-300" />
        </div>
      )}
      <h3 className="text-base font-bold text-primary-900">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 mt-1 max-w-sm">{description}</p>
      )}
      {action && (
        <Link href={action.href} className="mt-4">
          <Button variant="primary" size="sm">
            {action.label}
          </Button>
        </Link>
      )}
    </div>
  );
}
