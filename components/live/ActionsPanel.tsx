"use client";

import { useAppStore } from "@/store/useAppStore";

export default function ActionsPanel() {
  const {
    currentGesture,
    addWord,
    clearSentence,
    addTranscript,
    plan,
  } = useAppStore((s) => ({
    currentGesture: s.live.currentGesture,
    addWord: s.addWord,
    clearSentence: s.clearSentence,
    addTranscript: s.addTranscript,
    plan: s.plan,
  }));

  const sentence = useAppStore((s) => s.live.sentence);

  return (
    <div className="bg-white rounded-2xl shadow p-5 h-full">
      <h2 className="font-semibold mb-4">Actions</h2>

      <div className="flex flex-wrap gap-3">

        {/* ➕ Add Word */}
        <button
          onClick={() => {
            if (!currentGesture) return;

            // 🔒 FREE PLAN LIMIT
            if (plan === "free" && sentence.length >= 5) {
              alert("Upgrade to Premium for longer sentences 🚀");
              return;
            }

            addWord(currentGesture);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ➕ Add Word
        </button>

        {/* 🗑 Clear */}
        <button
          onClick={clearSentence}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          🗑 Clear
        </button>

        {/* ✅ Finish Sentence */}
        <button
          onClick={() => {
            const finalSentence = sentence.join(" ");

            if (!finalSentence) return;

            addTranscript(finalSentence, 0.95);
            clearSentence();
          }}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          ✅ Finish Sentence
        </button>

        {/* 🔊 Speak */}
        <button
          onClick={() => alert("Voice is automatic now 🔊")}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
        >
          🔊 Speak
        </button>

        {/* 📋 Save */}
        <button
          onClick={() => alert("Save feature coming soon")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          📋 Save
        </button>
      </div>
    </div>
  );
}