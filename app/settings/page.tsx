"use client";

import PageContainer from "@/components/layout/PageContainer";
import LanguageSettings from "@/components/settings/LanguageSettings";
import VoiceSettings from "@/components/settings/VoiceSettings";
import PrivacySettings from "@/components/settings/PrivacySettings";
import DetectionSettings from "@/components/settings/DetectionSettings";

export default function SettingsPage() {
  return (
    <PageContainer>

      {/* 🔹 Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Settings
        </h1>
        <p className="text-gray-500 mt-1">
          Configure your translation preferences
        </p>
      </div>

      {/* 🔹 Sections */}
      <div className="space-y-6">

        {/* Language */}
        <LanguageSettings />

        {/* Voice */}
        <VoiceSettings />

        {/* Detection */}
        <DetectionSettings />

        {/* Privacy */}
        <PrivacySettings />

      </div>

      {/* 🔹 Save Button */}
      <div className="flex justify-end pt-4">
        <button
        onClick={() => {
          alert("Settings Saved Successfully ✅");
      }}
         className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Save Changes
        </button>
      </div>

    </PageContainer>
  );
}