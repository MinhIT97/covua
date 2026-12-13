import React from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { LessonPlayer } from "@/components/academy/LessonPlayer";
import { LESSONS } from "@/data/curriculum";

export function generateStaticParams() {
  return Object.keys(LESSONS).map((lessonId) => ({ lessonId }));
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = LESSONS[lessonId];

  if (!lesson || !lesson.playable) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#151719] text-[#F2EBDD] lg:h-dvh lg:overflow-hidden">
      <Navbar />
      <LessonPlayer lessonId={lessonId} />
    </div>
  );
}
