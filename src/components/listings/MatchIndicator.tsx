interface MatchIndicatorProps {
  score: number; // 0-1
  size?: number; // px
}

export default function MatchIndicator({ score, size = 40 }: MatchIndicatorProps) {
  const percentage = Math.round(score * 100);
  const circumference = 2 * Math.PI * 16;
  const strokeDashoffset = circumference - (score * circumference);

  const color = score >= 0.8 ? "#22C55E" : score >= 0.5 ? "#F59E0B" : "#EF4444";
  const bgColor = score >= 0.8 ? "#22C55E10" : score >= 0.5 ? "#F59E0B10" : "#EF444410";

  return (
    <div
      className="relative inline-flex items-center justify-center rounded-full"
      style={{ width: size, height: size, backgroundColor: bgColor }}
      title={`${percentage}% match with your preferences`}
    >
      <svg width={size} height={size} viewBox="0 0 36 36" className="-rotate-90" aria-label={`${percentage}% match`}>
        <circle cx="18" cy="18" r="16" fill="none" stroke="#E5E7EB" strokeWidth="2.5" />
        <circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-bold text-primary-900">{percentage}%</span>
    </div>
  );
}
