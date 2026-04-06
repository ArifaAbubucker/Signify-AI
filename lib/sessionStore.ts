let gestures: { label: string; time: number }[] = [];
let sessionStart: number | null = null;
let sessionEnd: number | null = null;

export const startSessionStore = () => {
  sessionStart = Date.now();
  gestures = [];
};

export const endSessionStore = () => {
  sessionEnd = Date.now();
};

export const addGesture = (label: string) => {
  gestures.push({ label, time: Date.now() });
};

export const getSessionData = () => {
  return {
    gestures,
    sessionStart,
    sessionEnd,
  };
};