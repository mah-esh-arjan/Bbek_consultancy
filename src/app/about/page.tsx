import { images, portraits } from "@/content/images";
import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { ParallaxBand } from "@/components/parallax-band";
import { EnquirySection, PageIntro } from "@/components/sections";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description: `Who we are at ${site.name} and how we advise students.`,
  alternates: { canonical: "/about" },
};

const values = [
  ["Advice that fits you", "We start from your grades, budget and goals."],
  ["Clear costs and steps", "You know what happens next and what it costs."],
  ["Honest answers", "If a route is unlikely to work, we tell you."],
];

export default function About() {
  return (
    <>
      <PageIntro title={`About ${site.name}`} lead="Placeholder: when the consultancy started, who it helps and what it stands for." image={images.team} />
      <div data-section="Why students choose us" className="wrap section grid gap-12 md:grid-cols-2">
        <section>
          <h2>Why students choose us</h2>
          <dl className="mt-5 space-y-5">
            {values.map(([t, d]) => (
              <div key={t}><dt className="font-display text-lg font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>
            ))}
          </dl>
        </section>
        <Photo src={images.meeting} alt="The team in a meeting" className="aspect-[4/3] rounded-3xl" />
      </div>
      <ParallaxBand title="Where will you study next?" lead="Placeholder: a short line about the students we have guided and where they went." image={images.friends} />
      <section data-section="Our counsellors" className="wrap section">
        <h2>Our counsellors</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portraits.map((portrait) => (
            <li key={portrait} className="group">
              <Photo src={portrait} className="aspect-[3/4] rounded-t-full" alt="" sizes="(min-width: 1024px) 25vw, 50vw" />
              <h3 className="mt-3 text-lg">Counsellor name</h3>
              <p className="text-muted">Role and destinations covered</p>
            </li>
          ))}
        </ul>
      </section>
      <section data-section="Accreditations and training" className="wrap section">
        <h2>Accreditations and training</h2>
        <p className="mt-3 max-w-prose text-muted">Placeholder: list only the certificates the consultancy actually holds, with their logos.</p>
      </section>
      <EnquirySection />
    </>
  );
}
