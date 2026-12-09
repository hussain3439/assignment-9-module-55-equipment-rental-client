import type { LucideIcon } from "lucide-react";

type Variant = "primary" | "secondary" | "accent";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: Variant;
}

const variantStyles: Record<Variant, string> = {
  primary: "bg-brand-primary/10 text-brand-primary",
  secondary: "bg-brand-secondary/10 text-brand-secondary",
  accent: "bg-brand-accent/10 text-brand-accent",
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  variant = "primary",
}: StatCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h2 className="mt-2 text-3xl font-bold text-gray-900">{value}</h2>
      </div>

      <div className={`rounded-full p-3 ${variantStyles[variant]}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  );
}