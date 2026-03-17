import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  /**
   * Predefined variant styles
   */
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';
  /**
   * Size of the badge
   */
  size?: 'sm' | 'md';
  /**
   * Additional CSS classes to apply
   */
  className?: string;
  /**
   * Custom color classes from config/colors.ts (overrides variant)
   * Example: STATUS_COLORS.active or TIER_COLORS.premium
   */
  colorClass?: string;
  /**
   * Show a colored dot before the text
   */
  dot?: boolean;
  /**
   * Custom dot color class (only used if dot=true)
   */
  dotColor?: string;
}

const variantClasses = {
  default: 'bg-gray-100 text-gray-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-yellow-100 text-yellow-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-blue-100 text-blue-700',
  purple: 'bg-purple-100 text-purple-700',
};

const sizeClasses = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
};

const dotSizeClasses = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className,
  colorClass,
  dot = false,
  dotColor,
}: BadgeProps) {
  // If colorClass is provided, use it; otherwise use variant
  const colors = colorClass || variantClasses[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        sizeClasses[size],
        colors,
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'rounded-full mr-1.5',
            dotSizeClasses[size],
            dotColor || 'bg-current'
          )}
        />
      )}
      {children}
    </span>
  );
}
