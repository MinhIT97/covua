import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { PlayAIClient } from "@/components/play/PlayAIClient";

export default function PlayPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:h-dvh lg:overflow-hidden">
      <Navbar />
      <PlayAIClient />
    </div>
  );
}
