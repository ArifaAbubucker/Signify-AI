"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// 🔥 Import session tracking
import { startSessionStore } from "@/lib/sessionStore";

export default function SystemStatus() {
  const [latency, setLatency] = useState(40);
  const [isStarting, setIsStarting] = useState(false);

  const router = useRouter();

  // 🔥 Simulate real-time latency
  useEffect(() => {
    const interval = setInterval(() => {
      const randomLatency = Math.floor(Math.random() * 30) + 30;
      setLatency(randomLatency);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // 🚀 Start Session
  const startSession = () => {
    setIsStarting(true);

    // 🔥 Start tracking session
    startSessionStore();

    console.log("Session Started 🚀");

    // Simulate startup delay (replace later with real AI logic)
    setTimeout(() => {
      setIsStarting(false);
      alert("Session Started Successfully!");
    }, 1000);
  };

  // 📊 Navigate to Reports
  const viewReports = () => {
    console.log("Navigating to Reports 📊");
    router.push("/reports"); // ensure this page exists
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      
      {/* 🔹 Title */}
      <h2 className="text-lg font-semibold">System Status</h2>

      {/* 🔹 Status Items */}
      <div className="space-y-3">
        <StatusItem label="Camera Active" status="Connected" color="green" />
        <StatusItem label="AI Model" status="Running" color="green" />
        <StatusItem label="Speech Engine" status="Ready" color="green" />
        <StatusItem
          label="Network Latency"
          status={`${latency} ms`}
          color="blue"
        />
      </div>

      {/* 🔹 Quick Actions */}
      <div className="pt-3 border-t flex gap-3">
        
        {/* ✅ Start Session */}
        <button
          onClick={startSession}
          disabled={isStarting}
          className={`flex-1 py-2 rounded-lg transition text-white ${
            isStarting
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isStarting ? "Starting..." : "Start Session"}
        </button>

        {/* ✅ View Reports */}
        <button
          onClick={viewReports}
          className="flex-1 border py-2 rounded-lg hover:bg-gray-100 transition"
        >
          View Reports
        </button>

      </div>
    </div>
  );
}

/* 🔹 Reusable Status Item */
function StatusItem({
  label,
  status,
  color,
}: {
  label: string;
  status: string;
  color: "green" | "blue";
}) {
  return (
    <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
      <div className="flex items-center gap-2">
        <span
          className={`w-3 h-3 rounded-full ${
            color === "green" ? "bg-green-500" : "bg-blue-500"
          }`}
        />
        <span className="text-sm text-gray-700">{label}</span>
      </div>
      <span className="text-sm font-medium text-gray-600">{status}</span>
    </div>
  );
}