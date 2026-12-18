import type { Metadata } from "next";
import { PackageDetailView } from "@/components/PackageDetailView";
import { PUBLIC_PACKAGES, getPackageBySlug } from "@/data/travel";

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLIC_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return { title: "Package not found" };
  }
  return {
    title: pkg.name,
    description: pkg.overview,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  return <PackageDetailView slug={slug} initialPackage={pkg} />;
}
