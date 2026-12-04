import { notFound } from "next/navigation";
import Downloader from "@/components/Downloader";
import { PLATFORMS } from "@/lib/platforms";

export function generateStaticParams() {
  return PLATFORMS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = PLATFORMS.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.label} downloader – Clipdock`,
    description: `Download ${p.label} as MP4 or MP3. Paste the link, choose a quality, save the file.`,
  };
}

export default function PlatformPage({ params }) {
  const p = PLATFORMS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <Downloader
      initialSlug={p.slug}
      lines={[`Save ${p.name}`, "videos."]}
      sub={`Paste a ${p.label} link below, pick MP4 or MP3, and download it.`}
    />
  );
}
