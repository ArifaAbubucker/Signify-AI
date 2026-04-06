"use client";

import { useAppStore } from "@/store/useAppStore";

export default function CaregiverPage() {
  const alerts = useAppStore((s) => s.alerts);
  const clearAlerts = useAppStore((s) => s.clearAlerts);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* 🔹 Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Caregiver Dashboard
        </h1>
        <p className="text-gray-500">
          Monitor patient alerts in real-time
        </p>
      </div>

      {/* 🔹 Alerts */}
      <div className="bg-white rounded-2xl shadow p-5">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            Emergency Alerts
          </h2>

          <button
            onClick={clearAlerts}
            className="text-sm text-red-600"
          >
            Clear All
          </button>
        </div>

        {alerts.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No alerts yet
          </p>
        ) : (
          <div className="space-y-3">

            {alerts.map((alert: any) => (
              <div
                key={alert.id}
                className="bg-red-100 border border-red-300 p-4 rounded-lg flex justify-between items-center"
              >
                <div>
                  <p className="font-medium text-red-700">
                    {alert.message}
                  </p>
                  <p className="text-xs text-gray-500">
                    {alert.time}
                  </p>
                </div>

                <button
                  onClick={() => alert("📞 Calling patient...")}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg"
                >
                  Respond
                </button>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}