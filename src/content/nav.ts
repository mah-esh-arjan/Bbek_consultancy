import { countries, listedCountries, offices, tests } from "./site";

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Study abroad", children: countries.map((c) => ({ label: `Study in ${c.name}`, href: `/study-abroad/${c.slug}` })) },
  { label: "Universities", children: listedCountries.map((c) => ({ label: `Universities in ${c.name}`, href: `/universities/${c.slug}` })) },
  {
    label: "Courses",
    children: [
      ...listedCountries.map((c) => ({ label: `Courses in ${c.name}`, href: `/courses/${c.slug}` })),
      { label: "Colleges in Canada", href: "/colleges/canada" },
    ],
  },
  { label: "Test preparation", children: tests.map((t) => ({ label: t.name, href: `/test-preparation/${t.slug}` })) },
  { label: "Offices", children: [{ label: "All offices", href: "/offices" }, ...offices.map((o) => ({ label: o.area, href: `/offices/${o.slug}` }))] },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
];
