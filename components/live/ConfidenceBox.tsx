"use client";

import { useAppStore } from "@/store/useAppStore";

export default function ConfidenceBox() {
  const confidence = useAppStore((s) => s.live.confidence);
  const value = (confidence * 100).toFixed(0);

  return (
    <div className="bg-white rounded-2xl shadow p-5 h-full">

      <p className="text-gray-500 mb-2">Confidence</p>

      <h2 className="text-2xl font-bold text-green-600 mb-3">
        {value}%
      </h2>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-green-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>

    </div>
  );
}