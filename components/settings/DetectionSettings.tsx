"use client";

import { useState } from "react";

export default function DetectionSettings() {
  const [sensitivity, setSensitivity] = useState(75);

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold">Detection Sensitivity</h2>

      <div>
        <p className="text-sm text-gray-500">
          Sensitivity: {sensitivity}%
        </p>

        <input
          type="range"
          min={0}
          max={100}
          value={sensitivity}
          onChange={(e) => setSensitivity(Number(e.target.value))}
          className="w-full"
        />

        <div className="flex justify-between text-xs text-gray-400">
          <span>Less Sensitive</span>
          <span>More Sensitive</span>
        </div>
      </div>
    </div>
  );
}