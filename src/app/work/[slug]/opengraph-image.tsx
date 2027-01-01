import { notFound } from "next/navigation";

import { createShareImage, ogSize } from "@/lib/og";
import { projects, siteConfig } from "@/lib/site";

export const alt = `Case study by ${siteConfig.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return createShareImage({
    eyebrow: `${siteConfig.name} · Case study`,
    title: project.title,
    description: project.summary,
    showPhones: project.slug === "bizledger",
  });
}
