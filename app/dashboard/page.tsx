"use client";

import { useAppStore } from "@/store/useAppStore";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentTranscripts from "@/components/dashboard/RecentTranscripts";
import SystemStatus from "@/components/dashboard/SystemStatus";
import InsightsCard from "@/components/dashboard/InsightsCard";

import { Activity, FileText } from "lucide-react";
import { Zap } from "lucide-react";

<StatsCard
  title="Gestures Today"
  value={342}
  icon={Zap}
/>

export default function DashboardPage() {
  const transcripts = useAppStore((s) => s.transcripts);
  const plan = useAppStore((s) => s.plan);

  const total = transcripts.length;
  const avgAccuracy =
    transcripts.length > 0
      ? Math.round(
          transcripts.reduce((acc, t) => acc + t.confidence, 0) /
            transcripts.length *
            100
        )
      : 0;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      
      {/* 🔹 Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Monitor your translation activity and system performance
        </p>
      </div>

      {/* 🔹 Plan Display */}
      <div className="bg-white rounded-2xl shadow p-4">
        <p className="text-sm text-gray-500">Current Plan</p>
        <h2 className="text-xl font-bold capitalize text-blue-600">
          {plan}
        </h2>
      </div>

      {/* 🔹 Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <StatsCard title="Total Transcripts" value={total} icon={FileText} />
        <StatsCard title="Average Accuracy" value={`${avgAccuracy}%`} icon={Activity} />
        <StatsCard title="Gestures Today" value={total} icon={Zap} />
      </div>

      {/* 🔹 Main Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <RecentTranscripts />
        <SystemStatus />
      </div>

      {/* 🔹 Insights */}
      <InsightsCard />
    </div>
  );
}