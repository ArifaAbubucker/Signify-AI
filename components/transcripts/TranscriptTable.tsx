"use client";

import { useAppStore } from "@/store/useAppStore";
import TranscriptRow from "./TranscriptRow";

export default function TranscriptTable() {
  const transcripts = useAppStore((s) => s.transcripts);

  return (
    <div className="bg-white rounded-2xl shadow p-5 overflow-x-auto">

      <table className="w-full text-sm text-left">
        <thead>
          <tr className="text-gray-500 border-b">
            <th className="p-3">ID</th>
            <th className="p-3">Time</th>
            <th className="p-3">Sentence</th>
            <th className="p-3">Confidence</th>
            <th className="p-3">Duration</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {transcripts.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center p-6 text-gray-400">
                No transcripts yet
              </td>
            </tr>
          ) : (
            transcripts.map((item) => (
              <TranscriptRow key={item.id} {...item} />
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}