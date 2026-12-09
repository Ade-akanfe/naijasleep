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
import type { Metadata } from "next";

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

const serviceDetails: Record<string, { title: string; description: string }> = {
  "sleep-apnea": {
    title: "Sleep Apnea Care",
    description:
      "Learn about sleep apnea symptoms, assessment, and care options through Center for Sleep and Wellness Limited in Nigeria.",
  },
  insomnia: {
    title: "Insomnia Support",
    description:
      "Explore virtual support for insomnia and persistent sleep difficulties from Center for Sleep and Wellness Limited.",
  },
  narcolepsy: {
    title: "Narcolepsy Care",
    description:
      "Find information about narcolepsy and sleep health consultations available through Center for Sleep and Wellness Limited.",
  },
  snoring: {
    title: "Snoring Assessment",
    description:
      "Learn when snoring may need attention and explore sleep health support from Center for Sleep and Wellness Limited.",
  },
  "restless-leg-syndrome": {
    title: "Restless Legs Syndrome",
    description:
      "Explore information and virtual sleep health support for restless legs syndrome in Nigeria.",
  },
  hypersomnia: {
    title: "Hypersomnia Care",
    description:
      "Learn about excessive daytime sleepiness and sleep health consultations from Center for Sleep and Wellness Limited.",
  },
  bruxism: {
    title: "Sleep Bruxism",
    description:
      "Find information about teeth grinding during sleep and related sleep health support in Nigeria.",
  },
  "sleep-eating": {
    title: "Sleep-Related Eating",
    description:
      "Learn about sleep-related eating and options for discussing sleep concerns with a clinician.",
  },
  somnambulism: {
    title: "Sleepwalking",
    description:
      "Explore information about sleepwalking and when to seek professional sleep health advice.",
  },
  "night-terrors": {
    title: "Night Terrors",
    description:
      "Learn about night terrors and sleep health support from Center for Sleep and Wellness Limited.",
  },
  "sleep-study": {
    title: "Sleep Studies",
    description:
      "Learn how sleep studies can help assess sleep concerns and discuss available options in Nigeria.",
  },
  cpap: {
    title: "CPAP Therapy",
    description:
      "Explore CPAP therapy information and sleep apnea support through Center for Sleep and Wellness Limited.",
  },
};

export function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails[slug];
  if (!service) notFound();

  const url = `https://www.naijasleep.com/services/${slug}`;
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      title: service.title,
      description: service.description,
      url,
      siteName: "Center for Sleep and Wellness Limited",
      type: "article",
    },
  };
}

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

  return <main className="w-full bg-white pt-10 pb-10">{Component}</main>;
}
