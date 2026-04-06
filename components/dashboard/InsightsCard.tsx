"use client";

import { useEffect, useState } from "react";

export default function InsightsCard() {
  const [usageData, setUsageData] = useState<number[]>([10, 20, 30, 25, 40, 35, 50]);

  // 🔥 Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setUsageData((prev) => {
        const newValue = Math.floor(Math.random() * 60) + 10;
        return [...prev.slice(1), newValue];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">

      {/* 🔹 Title */}
      <h2 className="text-lg font-semibold">Today's Insights</h2>

      {/* 🔹 Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Peak Usage Time</p>
          <p className="text-xl font-bold">2:30 PM</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Most Common Gesture</p>
          <p className="text-xl font-bold">HELP</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Session Duration</p>
          <p className="text-xl font-bold">3h 42m</p>
        </div>

      </div>

      {/* 🔹 Simple Chart */}
      <div className="mt-4">
        <p className="text-sm text-gray-500 mb-2">Usage Trend</p>

        <div className="flex items-end gap-2 h-32">
          {usageData.map((value, index) => (
            <div
              key={index}
              className="bg-blue-500 rounded w-4"
              style={{ height: `${value}%` }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}