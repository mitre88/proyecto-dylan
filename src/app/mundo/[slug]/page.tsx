import { notFound } from "next/navigation";
import { findWorld, WORLDS } from "@/data/worlds";
import WorldDetailClient from "./WorldDetailClient";

export function generateStaticParams() {
  return WORLDS.map((w) => ({ slug: w.slug }));
}

export default async function WorldPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const world = findWorld(slug);
  if (!world) notFound();
  return <WorldDetailClient world={world} />;
}
