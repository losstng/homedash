"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface NotFoundStateProps {
  title?: string;
  message?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
}

export default function NotFoundState({
  title = "Not Found",
  message = "The item you're looking for doesn't exist.",
  backHref,
  backLabel = "Go Back",
  className,
}: NotFoundStateProps) {
  const router = useRouter();

  return (
    <div className={cn("text-center py-16", className)}>
      <p className="text-xl font-bold text-gray-900">{title}</p>
      <p className="text-gray-500 mt-2">{message}</p>
      <Button
        variant="outline"
        className="mt-4"
        onClick={() => {
          if (backHref) {
            router.push(backHref);
          } else {
            router.back();
          }
        }}
      >
        {backLabel}
      </Button>
    </div>
  );
}
