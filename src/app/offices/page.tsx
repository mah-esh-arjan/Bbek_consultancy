import { images } from "@/content/images";
import type { Metadata } from "next";
import Link from "next/link";
import { EnquirySection, PageIntro } from "@/components/sections";
import { offices } from "@/content/site";

export const metadata: Metadata = {
  title: "Our offices",
  description: "Find a counselling office near you.",
  alternates: { canonical: "/offices" },
};

export default function Offices() {
  return (
    <>
      <PageIntro title="Our offices" lead="Visit the office nearest to you, or send an enquiry." image={images.office} />
      <ul data-section="Office list" className="wrap section grid gap-x-10 sm:grid-cols-2">
        {offices.map((o) => (
          <li key={o.slug} className="border-t border-line py-5">
            <h2 className="text-xl"><Link className="link" href={`/offices/${o.slug}`}>{o.area}, {o.city}</Link></h2>
            <p className="mt-2 text-muted">Street address to be added<br />Phone to be added</p>
          </li>
        ))}
      </ul>
      <EnquirySection />
    </>
  );
}
