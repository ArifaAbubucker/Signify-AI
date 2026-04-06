"use client";

import { useAppStore } from "@/store/useAppStore";

export default function useStats() {
  const transcripts = useAppStore((s) => s.transcripts);

  const total = transcripts.length;

  const avgAccuracy =
    total === 0
      ? 0
      : transcripts.reduce((sum: number, t: any) => sum + t.confidence, 0) /
        total;

  return {
    total,
    avgAccuracy: (avgAccuracy * 100).toFixed(1),
  };
}