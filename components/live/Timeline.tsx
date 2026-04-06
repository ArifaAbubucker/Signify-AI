"use client";

import { useAppStore } from "@/store/useAppStore";

export default function Timeline() {
  const timeline = useAppStore((s) => s.transcripts) || [];

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <h2 className="font-semibold mb-3">Timeline</h2>

      {timeline.length === 0 ? (
        <p className="text-sm text-gray-400">
          No activity yet
        </p>
      ) : (
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {timeline.map((item) => (
            <div
              key={item.id}
              className="flex justify-between text-sm bg-gray-50 px-3 py-2 rounded-lg"
            >
              <span className="font-medium">
                {item.text}
              </span>

              <span className="text-gray-400 text-xs">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}