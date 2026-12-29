import { images } from "@/content/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquirySection, Faq, PageIntro } from "@/components/sections";
import { tests } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => tests.map((t) => ({ test: t.slug }));
const find = (slug: string) => tests.find((t) => t.slug === slug);

export async function generateMetadata({ params }: PageProps<"/test-preparation/[test]">): Promise<Metadata> {
  const test = find((await params).test);
  if (!test) return {};
  return {
    title: `${test.name} preparation classes`,
    description: `${test.name} format, classes and registration help.`,
    alternates: { canonical: `/test-preparation/${test.slug}` },
  };
}

export default async function Test({ params }: PageProps<"/test-preparation/[test]">) {
  const test = find((await params).test);
  if (!test) notFound();
  return (
    <>
      <PageIntro title={`${test.name} preparation`} lead={`${test.fullName}. Placeholder: who needs it and how our classes work.`} image={images.writing} />
      <div data-section="Test format and classes" className="wrap section grid gap-12 md:grid-cols-2">
        <section>
          <h2>Test format</h2>
          <ul className="mt-5 border-t border-line">
            {test.sections.map((s) => (
              <li key={s} className="border-b border-line py-4">
                <h3 className="text-lg">{s}</h3>
                <p className="text-muted">Placeholder: what this part tests and how long it takes.</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Our classes</h2>
          <p className="mt-4 max-w-prose">Placeholder: class times, length of the course, mock tests, fee and help with booking the exam.</p>
        </section>
      </div>
      <div className="wrap section">
        <Faq items={[
          { q: `How do I register for ${test.name}?`, a: "Placeholder answer." },
          { q: "When do results arrive?", a: "Placeholder answer." },
        ]} />
      </div>
      <EnquirySection />
    </>
  );
}
