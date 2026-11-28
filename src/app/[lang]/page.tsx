import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Site from "@/components/Site";
import { DICT, LANGS, type Lang } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = DICT[(lang as Lang) in DICT ? (lang as Lang) : "en"];
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: { languages: { en: "/en/", uk: "/uk/" } },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      url: `/${lang}/`,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Maksym Kalishenko" }],
    },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description, images: ["/og.png"] },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return <Site lang={lang as Lang} />;
}
