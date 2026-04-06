"use client";

import { useAppStore } from "@/store/useAppStore";

export default function GestureDisplay() {
  const gesture = useAppStore((s) => s.live.currentGesture);

  return (
    <div className="bg-white rounded-2xl shadow p-5 text-center h-full">

      <p className="text-gray-500 mb-2">Detected Gesture</p>

      <h2 className="text-3xl font-bold text-blue-600 animate-fade-in">
        {gesture || "--"}
      </h2>

    </div>
  );
}