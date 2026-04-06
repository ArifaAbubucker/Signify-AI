"use client";

import { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";

export default function CameraBox() {
  const setGesture = useAppStore((s) => s.setGesture);
  const [status, setStatus] = useState("Initializing...");

  useEffect(() => {
    setStatus("Live");

    const gestures = ["HELP", "WATER", "YES", "NO", "THANK YOU"];

    const interval = setInterval(() => {
      const gesture =
        gestures[Math.floor(Math.random() * gestures.length)];

      const confidence = Math.random() * 0.5 + 0.5;

      setGesture(gesture, confidence);
    }, 2000);

    return () => clearInterval(interval);
  }, [setGesture]);

  return (
    <div className="bg-black rounded-2xl h-full min-h-[300px] relative overflow-hidden">

      {/* Fake camera overlay */}
      <div className="absolute inset-0 flex items-center justify-center text-white text-sm opacity-70">
        🎥 Live Camera Feed
      </div>

      {/* Status badge */}
      <div className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
        ● {status}
      </div>

      {/* Frame border */}
      <div className="absolute inset-0 border-2 border-green-500 rounded-2xl animate-pulse"></div>
    </div>
  );
}
