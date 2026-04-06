"use client";

import { useEffect } from "react";
import { connectSocket, getSocket } from "@/services/socket";

export default function useSocket() {
  useEffect(() => {
    connectSocket();

    const socket = getSocket();

    socket.on("connect", () => {
      console.log("🟢 Connected to socket:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("🔴 Disconnected");
    });

    return () => {
      socket.disconnect();
    };
  }, []);
}