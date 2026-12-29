import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Listing } from "@/components/listing";
import { listedCountries } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => listedCountries.map((c) => ({ country: c.slug }));
const find = (slug: string) => listedCountries.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/universities/[country]">): Promise<Metadata> {
  const country = find((await params).country);
  if (!country) return {};
  return {
    title: `Universities in ${country.name}`,
    description: `Universities in ${country.name} for students from Nepal.`,
    alternates: { canonical: `/universities/${country.slug}` },
  };
}

export default async function Page({ params }: PageProps<"/universities/[country]">) {
  const country = find((await params).country);
  if (!country) notFound();
  return <Listing kind="universities" country={country.name} title={`Universities in ${country.name}`} lead="Placeholder: how these universities compare on entry requirements, fees and location." />;
}
