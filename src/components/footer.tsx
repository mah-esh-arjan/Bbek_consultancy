import Link from "next/link";
import { countries, offices, site } from "@/content/site";

export function Footer() {
  return (
    <footer data-section="Footer" className="fx-divided on-green">
      {/* EXPERIMENT: angled section edge. Height stays 0 if the fx-slant style is removed. */}
      <svg aria-hidden className="fx-slant" width="100%" height="0" viewBox="0 0 100 10" preserveAspectRatio="none">
        <polygon points="0,10 100,0 100,10" />
      </svg>
      <div className="wrap section grid gap-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-heading text-2xl font-bold">{site.name}</p>
          <p className="mt-2">{site.tagline}</p>
          <p className="mt-4">
            <a className="link" href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a>
            <br />
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <nav aria-label="Study destinations">
          <h2 className="text-lg">Study abroad</h2>
          <ul className="mt-3 space-y-1">
            {countries.map((c) => (
              <li key={c.slug}><Link className="hover:underline" href={`/study-abroad/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Offices">
          <h2 className="text-lg">Offices</h2>
          <ul className="mt-3 space-y-1">
            {offices.map((o) => (
              <li key={o.slug}><Link className="hover:underline" href={`/offices/${o.slug}`}>{o.area}, {o.city}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
