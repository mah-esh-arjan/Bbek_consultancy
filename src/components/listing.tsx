import { images } from "@/content/images";
import { EnquirySection, Faq, PageIntro } from "./sections";

type Props = { kind: "universities" | "courses" | "colleges"; country: string; title: string; lead: string };

const rows = {
  universities: { item: "University name", columns: ["City", "Main intakes", "Tuition per year"] },
  colleges: { item: "College name", columns: ["City", "Main intakes", "Tuition per year"] },
  courses: { item: "Course name", columns: ["Level", "Length", "Tuition per year"] },
};

export function Listing({ kind, country, title, lead }: Props) {
  const { item, columns } = rows[kind];
  return (
    <>
      <PageIntro title={title} lead={lead} image={kind === "courses" ? images.laptops : images.campus} />
      <div data-section="Comparison table" className="wrap section">
        <div className="card overflow-x-auto" tabIndex={0} role="region" aria-label={title}>
          <table className="w-full min-w-[36rem] text-left">
            <thead className="border-b border-line bg-subtle">
              <tr>{["Name", ...columns].map((c) => <th key={c} scope="col" className="px-4 py-3">{c}</th>)}</tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <tr key={n} className="border-b border-line">
                  <th scope="row" className="px-4 py-4">{item} {n}</th>
                  {columns.map((c) => <td key={c} className="px-4 py-4 text-muted">To be confirmed</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="wrap section">
        <Faq items={[
          { q: "Are scholarships available?", a: "Placeholder answer." },
          { q: "How do I apply?", a: "Placeholder answer." },
        ]} />
      </div>
      <EnquirySection destination={country} />
    </>
  );
}
