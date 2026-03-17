"use client";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface ErrorCardProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export default function ErrorCard({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorCardProps) {
  return (
    <Card className="border-l-4 border-danger">
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-danger">{title}</h4>
        <p className="text-sm text-gray-600">{message}</p>
        {onRetry && (
          <Button variant="ghost" size="sm" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    </Card>
  );
}
