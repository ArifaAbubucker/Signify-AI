"use client";

import { useAppStore } from "@/store/useAppStore";

export default function RecentTranscripts() {
  const transcripts = useAppStore((s) => s.transcripts);

  const recent = transcripts.slice(0, 4);

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <h2 className="text-lg font-semibold mb-4">
        Recent Transcripts
      </h2>

      {recent.length === 0 ? (
        <p className="text-gray-400">No transcripts yet</p>
      ) : (
        <div className="space-y-3">
          {recent.map((t) => (
            <div
              key={t.id}
              className="bg-gray-50 p-3 rounded-lg"
            >
              <p className="text-sm">{t.sentence}</p>
              <div className="text-xs text-gray-500 flex justify-between mt-1">
                <span>{t.time}</span>
                <span>{t.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}