"use client";

import { useAppStore } from "@/store/useAppStore";
import PageContainer from "@/components/layout/PageContainer";
import TranscriptTable from "@/components/transcripts/TranscriptTable";
import Pagination from "@/components/transcripts/Pagination";

export default function TranscriptsPage() {
  const transcripts = useAppStore((s) => s.transcripts);

  return (
    <PageContainer>

      {/* 🔹 Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Transcripts
          </h1>
          <p className="text-gray-500">
            View and manage your translation history
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          ⬇ Export All
        </button>
      </div>

      {/* 🔹 Table */}
      <TranscriptTable />

      {/* 🔹 Pagination */}
      <Pagination />

    </PageContainer>
  );
}