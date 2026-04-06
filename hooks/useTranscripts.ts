"use client";

import { useAppStore } from "@/store/useAppStore";

export default function useTranscripts() {
  const transcripts = useAppStore((s) => s.transcripts);

  return {
    transcripts,
    latest: transcripts.slice(0, 5),
  };
}