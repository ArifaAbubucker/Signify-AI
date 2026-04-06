"use client";

export default function EmergencyModal({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-red-600 bg-opacity-90 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl p-8 text-center w-[350px] space-y-4 animate-pulse">

        <h2 className="text-2xl font-bold text-red-600">
          🚨 EMERGENCY DETECTED
        </h2>

        <p className="text-gray-600">
          User needs immediate assistance!
        </p>

        <div className="flex flex-col gap-3 mt-4">

          <button
            onClick={() => alert("📞 Calling caregiver...")}
            className="bg-red-600 text-white py-2 rounded-lg"
          >
            📞 Call Caregiver
          </button>

          <button
            onClick={() => alert("📩 Alert message sent!")}
            className="bg-orange-500 text-white py-2 rounded-lg"
          >
            📩 Send Alert
          </button>

          <button
            onClick={onClose}
            className="border py-2 rounded-lg"
          >
            ❌ Dismiss
          </button>

        </div>
      </div>
    </div>
  );
}