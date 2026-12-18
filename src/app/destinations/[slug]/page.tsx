import type { Metadata } from "next";
import { DestinationDetailView } from "@/components/DestinationDetailView";
import { DESTINATIONS, getDestinationBySlug } from "@/data/travel";

export const dynamicParams = false;

export function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: "Destination not found" };
  }
  return {
    title: destination.name,
    description: destination.description,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  return (
    <DestinationDetailView slug={slug} initialDestination={destination} />
  );
}
