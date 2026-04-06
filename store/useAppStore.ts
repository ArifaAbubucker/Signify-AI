import { create } from "zustand";

type Transcript = {
  id: string;
  text: string;
  confidence: number;
  time: string;
};

type Alert = {
  id: string;
  message: string;
  time: string;
};

type AppState = {
  plan: "free" | "premium";

  live: {
    currentGesture: string;
    confidence: number;
    sentence: string[];
  };

  transcripts: Transcript[];
  alerts: Alert[];

  setGesture: (gesture: string, confidence: number) => void;
  addWord: (word: string) => void;
  clearSentence: () => void;
  addTranscript: (text: string, confidence: number) => void;

  addAlert: (message: string) => void;
  clearAlerts: () => void;

  upgradePlan: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  plan: "free",

  live: {
    currentGesture: "",
    confidence: 0,
    sentence: [],
  },

  transcripts: [],
  alerts: [],

  setGesture: (gesture, confidence) =>
    set((state) => ({
      live: { ...state.live, currentGesture: gesture, confidence },
    })),

  addWord: (word) =>
    set((state) => ({
      live: {
        ...state.live,
        sentence: [...state.live.sentence, word],
      },
    })),

  clearSentence: () =>
    set((state) => ({
      live: { ...state.live, sentence: [] },
    })),

  addTranscript: (text, confidence) =>
    set((state) => ({
      transcripts: [
        {
          id: Date.now().toString(),
          text,
          confidence,
          time: new Date().toLocaleString(),
        },
        ...state.transcripts,
      ],
    })),

  addAlert: (message) =>
    set((state) => ({
      alerts: [
        {
          id: Date.now().toString(),
          message,
          time: new Date().toLocaleTimeString(),
        },
        ...state.alerts,
      ],
    })),

  clearAlerts: () => set({ alerts: [] }),

  upgradePlan: () => set({ plan: "premium" }),
}));