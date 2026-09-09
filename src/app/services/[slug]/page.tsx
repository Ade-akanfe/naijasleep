import SleepApneaSection from "@/components/service/sleepanea";
import InsomniaSection from "@/components/service/InsomniaSection";
import NarcolepsySection from "@/components/service/narcolepsySection";
import SnoringSection from "@/components/service/snoringSection";
import RestlessLegSection from "@/components/service/restlessleg";
import HypersomniaSection from "@/components/service/HypersomniaSection";
import BruxismSection from "@/components/service/BruxismSection";
import SleepEatingSection from "@/components/service/SleepEatingSection";
import SomnambulismSection from "@/components/service/SomnambulismSection";
import NightTerrorsSection from "@/components/service/NightTerrorsSection";
import SleepStudySection from "@/components/service/SleepStudySection";
import CPAPSection from "@/components/service/CPAPSection";
import { notFound } from "next/navigation";
import React, { JSX } from "react";

const componentMap: Record<string, JSX.Element> = {
  "sleep-apnea": <SleepApneaSection />,
  insomnia: <InsomniaSection />,
  narcolepsy: <NarcolepsySection />,
  snoring: <SnoringSection />,
  "restless-leg-syndrome": <RestlessLegSection />,
  hypersomnia: <HypersomniaSection />,
  bruxism: <BruxismSection />,
  "sleep-eating": <SleepEatingSection />,
  somnambulism: <SomnambulismSection />,
  "night-terrors": <NightTerrorsSection />,
  "sleep-study": <SleepStudySection />,
  cpap: <CPAPSection />,
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const Component = componentMap[slug];

  if (!Component) {
    notFound();
  }

  return (
    <main className="w-full bg-white pt-10 pb-10">
      {Component}
    </main>
  );
}
