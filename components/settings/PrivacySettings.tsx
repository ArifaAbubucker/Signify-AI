"use client";

import { useState } from "react";

export default function PrivacySettings() {
  const [privacy, setPrivacy] = useState(false);
  const [autoDelete, setAutoDelete] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold">Privacy & Security</h2>

      <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
        <div>
          <p className="font-medium">Privacy Mode</p>
          <p className="text-sm text-gray-500">
            Disable video recording
          </p>
        </div>
        <input
          type="checkbox"
          checked={privacy}
          onChange={() => setPrivacy(!privacy)}
        />
      </div>

      <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
        <div>
          <p className="font-medium">Auto-Delete Transcripts</p>
          <p className="text-sm text-gray-500">
            Delete after 30 days
          </p>
        </div>
        <input
          type="checkbox"
          checked={autoDelete}
          onChange={() => setAutoDelete(!autoDelete)}
        />
      </div>
    </div>
  );
}