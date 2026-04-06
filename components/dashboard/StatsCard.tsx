"use client";

import { LucideIcon } from "lucide-react";

export default function StatsCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  icon?: LucideIcon;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-2xl font-bold mt-1">{value}</h2>
      </div>

      <div className="text-blue-500">
        {Icon && <Icon className="w-6 h-6" />}
      </div>
    </div>
  );
}