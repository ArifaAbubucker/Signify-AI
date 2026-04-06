"use client";

import CameraBox from "@/components/live/CameraBox";
import GestureDisplay from "@/components/live/GestureDisplay";
import ConfidenceBox from "@/components/live/ConfidenceBox";
import SentenceBuilder from "@/components/live/SentenceBuilder";
import ActionsPanel from "@/components/live/ActionsPanel";
import Suggestions from "@/components/live/Suggestions";
import Timeline from "@/components/live/Timeline";
import VoiceAlert from "@/components/live/VoiceAlert";

export default function LiveCapturePage() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <VoiceAlert />
      

      {/* 🔹 Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Live Capture
          </h1>
          <p className="text-gray-500 mt-1">
            Real-time gesture to text translation
          </p>
        </div>

        {/* 🔥 Live Status */}
        <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
          <span className="animate-pulse">●</span>
          Live Recognition Active
        </div>
      </div>

      {/* 🔹 TOP GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

        {/* Camera (big) */}
        <div className="md:col-span-2 h-full">
          <CameraBox />
        </div>

        {/* Side Stats */}
        <div className="flex flex-col gap-6 h-full">
          <GestureDisplay />
          <ConfidenceBox />
        </div>

      </div>

      {/* 🔹 Sentence + Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SentenceBuilder />
        <ActionsPanel />
      </div>

      {/* 🔹 Suggestions + Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Suggestions />
        <Timeline />
      </div>

    </div>
  );
}