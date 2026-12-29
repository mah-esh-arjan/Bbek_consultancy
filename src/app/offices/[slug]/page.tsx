import { images } from "@/content/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { EnquirySection, PageIntro, Steps } from "@/components/sections";
import { offices, services } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => offices.map((o) => ({ slug: o.slug }));
const find = (slug: string) => offices.find((o) => o.slug === slug);

export async function generateMetadata({ params }: PageProps<"/offices/[slug]">): Promise<Metadata> {
  const office = find((await params).slug);
  if (!office) return {};
  return {
    title: `${office.area} office, ${office.city}`,
    description: `Study abroad counselling in ${office.area}, ${office.city}.`,
    alternates: { canonical: `/offices/${office.slug}` },
  };
}

export default async function Office({ params }: PageProps<"/offices/[slug]">) {
  const office = find((await params).slug);
  if (!office) notFound();
  return (
    <>
      <PageIntro title={`${office.area} office`} lead={`${office.city}. Street address, opening hours and phone to be added.`} image={images.office} />
      <div data-section="What we do here" className="wrap section grid gap-12 md:grid-cols-2">
        <section>
          <h2>What we do here</h2>
          <ul className="mt-5 space-y-4">
            {services.map((s) => (
              <li key={s.name}><h3 className="text-lg">{s.name}</h3><p className="text-muted">{s.text}</p></li>
            ))}
          </ul>
        </section>
        <Photo src={images.meeting} alt="Counsellors talking at a desk" className="aspect-[4/3] rounded-3xl" />
      </div>
      <div className="wrap section"><Steps /></div>
      <EnquirySection />
    </>
  );
}
