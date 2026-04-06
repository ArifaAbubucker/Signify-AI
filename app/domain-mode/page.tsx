"use client";

import { useAppStore } from "@/store/useAppStore";
import DomainCard from "@/components/domain/DomainCard";

export default function DomainModePage() {
  const { domain, setDomain } = useAppStore();

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Domain Mode</h1>
        <p className="text-gray-500">
          Choose a specialized mode optimized for specific environments
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <DomainCard
          title="Hospital Mode"
          description="Optimized for medical environments with healthcare vocabulary"
          active={domain === "hospital"}
          onClick={() => setDomain("hospital")}
          features={[
            "Medical terminology support",
            "Patient-doctor communication",
            "Emergency gesture recognition",
            "Prescription assistance",
          ]}
        />

        <DomainCard
          title="School Mode"
          description="Tailored for educational settings with classroom-specific phrases"
          active={domain === "school"}
          onClick={() => setDomain("school")}
          features={[
            "Educational vocabulary",
            "Teacher-student interaction",
            "Q&A support",
            "Homework assistance",
          ]}
        />

        <DomainCard
          title="Office Mode"
          description="Designed for workplace communication and meetings"
          active={domain === "office"}
          onClick={() => setDomain("office")}
          features={[
            "Business terminology",
            "Meeting facilitation",
            "Presentation support",
            "Team collaboration",
          ]}
        />

      </div>
    </div>
  );
}