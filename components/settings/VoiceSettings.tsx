"use client";

import { useState } from "react";

export default function VoiceSettings() {
  const [speed, setSpeed] = useState(1);
  const [type, setType] = useState("Female");
  const [volume, setVolume] = useState("Low");

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold">Voice Output</h2>

      <div>
        <label className="text-sm text-gray-500">
          Voice Speed: {speed.toFixed(1)}x
        </label>
        <input
          type="range"
          min={0.5}
          max={2}
          step={0.1}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option>Female (Natural)</option>
          <option>Male (Natural)</option>
        </select>

        <select
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
    </div>
  );
}