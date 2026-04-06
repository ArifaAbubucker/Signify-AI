"use client";

import { useAppStore } from "@/store/useAppStore";

export default function SentenceBuilder() {
  const { sentence, currentGesture } = useAppStore((s) => s.live);

  return (
    <div className="bg-white rounded-2xl shadow p-5 h-full">

      <h2 className="font-semibold mb-3">Sentence Builder</h2>

      <div className="min-h-[60px] flex flex-wrap gap-2">
        {sentence.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No words added yet...
          </p>
        ) : (
          sentence.map((word, i) => (
            <span
              key={i}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
            >
              {word}
            </span>
          ))
        )}
      </div>

      {/* Current gesture preview */}
      {currentGesture && (
        <div className="mt-4 text-sm text-gray-500">
          Current: <span className="font-medium">{currentGesture}</span>
        </div>
      )}

    </div>
  );
}