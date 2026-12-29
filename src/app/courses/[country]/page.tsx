import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Listing } from "@/components/listing";
import { listedCountries } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => listedCountries.map((c) => ({ country: c.slug }));
const find = (slug: string) => listedCountries.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/courses/[country]">): Promise<Metadata> {
  const country = find((await params).country);
  if (!country) return {};
  return {
    title: `Courses in ${country.name}`,
    description: `Courses in ${country.name} for students from Nepal.`,
    alternates: { canonical: `/courses/${country.slug}` },
  };
}

export default async function Page({ params }: PageProps<"/courses/[country]">) {
  const country = find((await params).country);
  if (!country) notFound();
  return <Listing kind="courses" country={country.name} title={`Courses in ${country.name}`} lead="Placeholder: subjects that students from Nepal often ask about." />;
}
