import { countryImages, images } from "@/content/images";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { EnquirySection, Faq, PageIntro, Steps } from "@/components/sections";
import { countries, listedCountries } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => countries.map((c) => ({ country: c.slug }));
const find = (slug: string) => countries.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/study-abroad/[country]">): Promise<Metadata> {
  const country = find((await params).country);
  if (!country) return {};
  return {
    title: `Study in ${country.name} from Nepal`,
    description: `Intakes, requirements, costs and visa steps for studying in ${country.name}.`,
    alternates: { canonical: `/study-abroad/${country.slug}` },
  };
}

export default async function Country({ params }: PageProps<"/study-abroad/[country]">) {
  const country = find((await params).country);
  if (!country) notFound();
  const { name, slug, intakes } = country;
  const listed = listedCountries.some((c) => c.slug === slug);

  return (
    <>
      <PageIntro title={`Study in ${name}`} lead={`Placeholder: what studying in ${name} is like and who it suits.`} image={countryImages[slug]} />
      <div data-section="Why choose this country" className="wrap section grid gap-12 md:grid-cols-2">
        <section>
          <h2>Why choose {name}</h2>
          <p className="mt-4 max-w-prose">Placeholder: course quality, work rights, living costs and life after graduation.</p>
          <dl className="mt-6 border-t border-line">
            {[["Main intakes", intakes], ["Tuition per year", "To be confirmed"], ["Living costs per year", "To be confirmed"], ["English test", "IELTS or PTE, check each course"]].map(([t, d]) => (
              <div key={t} className="grid grid-cols-2 gap-4 border-b border-line py-3">
                <dt className="font-semibold">{t}</dt><dd className={t === "Main intakes" ? "font-semibold text-accent" : undefined}>{d}</dd>
              </div>
            ))}
          </dl>
          {listed && (
            <p className="mt-6 flex flex-wrap gap-6">
              <Link className="link" href={`/universities/${slug}`}>Universities in {name}</Link>
              <Link className="link" href={`/courses/${slug}`}>Courses in {name}</Link>
            </p>
          )}
        </section>
        <Photo src={images.campus} alt="A university building behind a lawn" className="aspect-[4/3] rounded-3xl" />
      </div>
      <div className="wrap section"><Steps title={`How to apply for ${name}`} /></div>
      <div className="wrap section">
        <Faq items={[
          { q: `What do I need to apply to study in ${name}?`, a: "Placeholder answer: transcripts, passport, English test score and proof of funds." },
          { q: "Is an English test required?", a: "Placeholder answer." },
          { q: "Can I work while studying?", a: "Placeholder answer. Confirm current rules on the government website." },
        ]} />
      </div>
      <EnquirySection destination={name} />
    </>
  );
}
