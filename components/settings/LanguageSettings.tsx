"use client";

import { useState } from "react";

export default function LanguageSettings() {
  const [language, setLanguage] = useState("English");
  const [signType, setSignType] = useState("ISL");

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-lg font-semibold">Language Preferences</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-500">Output Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
          >
            <option>English</option>
            <option>Tamil</option>
            <option>Hindi</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-500">Sign Language Type</label>
          <select
            value={signType}
            onChange={(e) => setSignType(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
          >
            <option>ISL (Indian Sign Language)</option>
            <option>ASL (American Sign Language)</option>
            <option>BSL (British Sign Language)</option>
          </select>
        </div>
      </div>
    </div>
  );
}