"use client";

interface RecommendationCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  variant?: "default" | "success" | "warning" | "info";
}

export default function RecommendationCard({
  title,
  value,
  subtitle,
  icon = "✨",
  variant = "default",
}: RecommendationCardProps) {
  const variantStyles = {
    default: "border-slate-200 bg-white",
    success: "border-emerald-200 bg-emerald-50/50",
    warning: "border-amber-200 bg-amber-50/50",
    info: "border-primary-200 bg-primary-50/50",
  };

  const valueStyles = {
    default: "text-slate-900",
    success: "text-emerald-700",
    warning: "text-amber-700",
    info: "text-primary-700",
  };

  return (
    <div
      className={`rounded-xl border p-4 shadow-sm ${variantStyles[variant]}`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className={`mt-1 text-lg font-bold ${valueStyles[variant]}`}>
            {typeof value === "number" ? value.toLocaleString() : value}
          </p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
