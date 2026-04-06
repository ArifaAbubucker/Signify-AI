"use client";

import { useAppStore } from "@/store/useAppStore";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ActivityChart() {
  const transcripts = useAppStore((s) => s.transcripts);

  // convert transcripts → chart data
  const data = transcripts
  .slice(0, 10)
  .reverse()
  .map((t, index) => ({
    name: t.time, // show actual time
    confidence: Number((t.confidence * 100).toFixed(0)),
  }));

  return (
    <div className="bg-white rounded-2xl shadow p-5">

      <div className="flex items-center justify-between mb-4">
      <h2 className="font-semibold">Activity Trend</h2>
      <span className="text-xs text-green-600 font-medium">
        ● Live
        </span>
    </div>

      {data.length === 0 ? (
        <p className="text-sm text-gray-400">No data yet</p>
      ) : (
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="confidence"
                strokeWidth={3}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

    </div>
  );
}