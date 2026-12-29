import { images } from "@/content/images";
import type { Metadata } from "next";
import { EnquirySection, PageIntro } from "@/components/sections";
import { events } from "@/content/site";

export const metadata: Metadata = {
  title: "Events",
  description: "Admission days, seminars and webinars for students.",
  alternates: { canonical: "/events" },
};

export default function Events() {
  return (
    <>
      <PageIntro title="Events" lead="Admission days, seminars and webinars." image={images.seminar} />
      <ul data-section="Event list" className="wrap section">
        {events.map((e) => (
          <li key={e.title} className="border-t border-line py-6">
            <h2 className="text-xl">{e.title}</h2>
            <p className="text-muted">{e.venue}, date to be announced</p>
            <p className="mt-3"><a className="link" href="#enquire">Ask about this event</a></p>
          </li>
        ))}
      </ul>
      <EnquirySection />
    </>
  );
}
