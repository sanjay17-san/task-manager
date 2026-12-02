 import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  description: string;
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  color,
  description,
}: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

      <div className="flex items-center justify-between">

        <h2 className="text-sm font-medium text-gray-500">
          {title}
        </h2>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={24} />
        </div>

      </div>

      <h3 className="mt-3 text-4xl font-extrabold text-slate-900">
        {value}
      </h3>

      <p className="mt-2 text-xs text-gray-500">
        {description}
      </p>

    </div>
  );
}