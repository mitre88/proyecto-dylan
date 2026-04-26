import { notFound } from "next/navigation";
import {
  findChallenge,
  findWorld,
  getNextChallenge,
  WORLDS,
} from "@/data/worlds";
import ChallengeView from "@/components/ChallengeView";

export function generateStaticParams() {
  return WORLDS.flatMap((w) =>
    w.challenges.map((c) => ({ slug: w.slug, id: c.id })),
  );
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const world = findWorld(slug);
  const challenge = findChallenge(slug, id);
  if (!world || !challenge) notFound();
  const next = getNextChallenge(slug, id);
  return <ChallengeView world={world} challenge={challenge} next={next} />;
}
