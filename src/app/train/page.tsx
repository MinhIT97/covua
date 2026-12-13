import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { TrainingRoomClient } from "@/components/train/TrainingRoomClient";

export default function TrainingRoomPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:h-dvh lg:overflow-hidden">
      <Navbar />
      <TrainingRoomClient />
    </div>
  );
}
