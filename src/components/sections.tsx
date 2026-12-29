import { images } from "@/content/images";
import { steps } from "@/content/site";
import { EnquiryForm } from "./enquiry-form";
import { Journey } from "./journey";
import { Photo } from "./photo";

type IntroProps = { title: string; lead: string; image?: string };

export function PageIntro({ title, lead, image = images.graduates }: IntroProps) {
  return (
    <div data-section="Page banner" className="on-green">
      <div className="wrap grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[1.3fr_1fr]">
        <div className="enter">
          <h1>{title}</h1>
          <p className="mt-4 text-xl">{lead}</p>
        </div>
        <div className="enter" style={{ animationDelay: "150ms" }}>
          <Photo src={image} alt="" className="aspect-[4/3] rounded-2xl" sizes="(min-width: 768px) 40vw, 100vw" priority />
        </div>
      </div>
    </div>
  );
}

export function Steps({ title = "From first visit to departure" }) {
  return (
    <section data-section="Application steps">
      <h2 className="text-center">{title}</h2>
      <Journey steps={steps} />
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section data-section="Common questions">
      <h2>Common questions</h2>
      <div className="mt-4 border-t border-line">
        {items.map((item) => (
          <details key={item.q} className="border-b border-line py-4">
            <summary className="cursor-pointer font-semibold">{item.q}</summary>
            <p className="mt-2 max-w-prose text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function EnquirySection({ destination }: { destination?: string }) {
  return (
    <section data-section="Ask a counsellor" className="border-t border-line bg-accent-tint" id="enquire">
      <div className="wrap section grid gap-8 md:grid-cols-2">
        <div>
          <h2>Ask a counsellor</h2>
          <p className="mt-3 max-w-prose text-lg">
            Tell us your level of study and where you want to go. Placeholder: we reply within one working day.
          </p>
        </div>
        <div className="card p-6 sm:p-8">
          <EnquiryForm destination={destination} />
        </div>
      </div>
    </section>
  );
}
