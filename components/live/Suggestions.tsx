"use client";

import { useAppStore } from "@/store/useAppStore";

const suggestionMap: Record<string, string[]> = {
  HELP: ["I need help", "Call someone", "Emergency"],
  HELLO: ["Hello", "Good morning", "Hi there"],
  YES: ["Yes", "Correct", "Agreed"],
  NO: ["No", "Not needed", "Stop"],
  "THANK YOU": ["Thank you", "Much appreciated", "Thanks a lot"],
};

export default function Suggestions() {
  const { currentGesture } = useAppStore((s) => s.live);

  const suggestions = suggestionMap[currentGesture] || [];

  return (
    <div className="bg-white rounded-2xl shadow p-5 h-full">

      <h2 className="font-semibold mb-3">Suggestions</h2>

      {suggestions.length === 0 ? (
        <p className="text-sm text-gray-400">
          No suggestions available
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((text, i) => (
            <span
              key={i}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
            >
              {text}
            </span>
          ))}
        </div>
      )}

    </div>
  );
}