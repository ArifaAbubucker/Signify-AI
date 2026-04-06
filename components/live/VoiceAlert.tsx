"use client";

import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import EmergencyModal from "./EmergencyModal";

export default function VoiceAlert() {
  const { currentGesture, confidence } = useAppStore((s) => s.live);
  const addAlert = useAppStore((s) => s.addAlert);

  const lastSpoken = useRef("");
  const [showEmergency, setShowEmergency] = useState(false);

  useEffect(() => {
    if (!currentGesture) return;

    if (lastSpoken.current === currentGesture) return;

    // 🔊 Speak
    const utterance = new SpeechSynthesisUtterance(currentGesture);
    speechSynthesis.speak(utterance);

    lastSpoken.current = currentGesture;

    // 🚨 EMERGENCY
    if (currentGesture === "HELP" && confidence > 0.8) {
      setShowEmergency(true);

      // 🔥 SEND ALERT TO CAREGIVER
      addAlert("🚨 Patient needs HELP immediately!");

      const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
      );
      audio.play();
    }
  }, [currentGesture, confidence, addAlert]);

  return (
    <>
      {showEmergency && (
        <EmergencyModal onClose={() => setShowEmergency(false)} />
      )}
    </>
  );
}