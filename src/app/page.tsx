import Link from "next/link";
import { Photo } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { FlowButton } from "@/components/ui/flow-button";
import { EnquirySection, Steps } from "@/components/sections";
import { countryImages, images } from "@/content/images";
import { countries, events, offices, posts, services } from "@/content/site";

const words = ["Canada", "the USA", "the UK", "Australia", "New Zealand", "the world"];
const panelImages = [images.meeting, images.writing, images.team, images.laptops];
const tiles = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4", "md:col-span-3", "md:col-span-3"];

export default function Home() {
  return (
    <>
      {/* EXPERIMENT: dot grid behind the hero (fx-dots) */}
      <div data-section="Hero" className="fx-dots on-green overflow-hidden">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-2">
          <div className="enter">
            <h1 className="sm:text-7xl">
              <span className="sr-only">Study abroad</span>
              <span aria-hidden className="block">Study in</span>
              <span aria-hidden className="text-brand-light grid overflow-hidden pb-2">
                {words.map((word, i) => (
                  <span key={word} className="word col-start-1 row-start-1" style={{ animationDelay: `${i * 0.75}s` }}>{word}</span>
                ))}
              </span>
            </h1>
            <svg aria-hidden className="hero-stroke" viewBox="0 0 300 18" preserveAspectRatio="none">
              <path d="M5 13 C 70 3, 190 2, 295 9" pathLength={1} />
            </svg>
            <p className="mt-5 max-w-xl text-xl">
              Placeholder: honest advice on courses, applications, tests and visas, from offices across Nepal.
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-6">
              <span className="hero-flow"><FlowButton text="Talk to a counsellor" href="#enquire" /></span>
              <a className="link" href="#destinations">Explore destinations</a>
            </p>
            <ul aria-label="Study destinations" className="mt-8 flex flex-wrap gap-2">
              {countries.map((c) => (
                <li key={c.slug}><Link className="hero-pill" href={`/study-abroad/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div className="hero-art grid grid-cols-2 gap-4">
            <span aria-hidden className="hero-shape hero-disc" />
            <span aria-hidden className="hero-shape hero-ring" />
            <span aria-hidden className="hero-shape hero-dot" />
            <p className="hero-chip bottom-[30%] -left-2 bg-surface text-brand-deep">IELTS and PTE classes</p>
            <p className="hero-chip -right-2 bottom-8 bg-brand-light text-brand-deep">{offices.length} offices in Nepal</p>
            <div className="enter" style={{ animationDelay: "150ms" }}>
              <Photo src={images.students} alt="Students working together in a library" className="aspect-[3/5] rounded-t-full" sizes="(min-width: 1024px) 25vw, 50vw" priority />
            </div>
            <div className="space-y-4 pt-12">
              <div className="enter" style={{ animationDelay: "300ms" }}>
                <Photo src={images.graduates} alt="Graduates throwing their caps in the air" className="aspect-square rounded-full border border-line" sizes="(min-width: 1024px) 25vw, 50vw" priority />
              </div>
              <div className="enter" style={{ animationDelay: "450ms" }}>
                <Photo src={images.friends} alt="A group of friends looking out over a bay" className="aspect-[4/5] rounded-b-full" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-section="Destination strip" className="marquee-box relative overflow-hidden bg-accent py-4">
        <div aria-hidden className="marquee font-display text-surface flex w-max text-3xl font-bold">
          {[...countries, ...countries, ...countries, ...countries].map((c, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              {c.name}
              <span className="size-2 rotate-45 bg-brand-light" />
            </span>
          ))}
        </div>
        <label className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full border border-line bg-surface px-4 py-1.5 font-semibold text-heading has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-heading motion-reduce:hidden">
          <input type="checkbox" className="peer sr-only" aria-label="Pause the moving destination names" />
          <span className="peer-checked:hidden">Pause</span>
          <span className="hidden peer-checked:inline">Play</span>
        </label>
      </div>

      <div data-section="Where do you want to study" className="wrap section" id="destinations">
        <Reveal><h2>Where do you want to study?</h2></Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-6">
          {countries.map((c, i) => (
            <li key={c.slug} className={tiles[i]}>
              <Reveal delay={(i % 2) * 120}>
                {/* EXPERIMENT: hover lift on destination cards (fx-lift) */}
                <Link href={`/study-abroad/${c.slug}`} className="card fx-lift group relative block overflow-hidden">
                  <Photo src={countryImages[c.slug]} alt="" className="h-72" />
                  <span className="block border-t border-line bg-surface p-4 transition-colors group-hover:bg-subtle">
                    <span className="font-display text-heading block text-2xl font-bold">{c.name}</span>
                    <span className="mt-1 block tabular-nums">Intakes: <span className="font-semibold text-accent">{c.intakes}</span></span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div data-section="How we help" className="wrap section">
        <h2 className="text-4xl sm:text-6xl">
          How we help
        </h2>
        <p className="mt-4 text-xl">From your first question to your student visa, one team stays with you.</p>
        {/* Each panel sticks a little lower than the last, so they stack while scrolling. */}
        <ul className="mt-8 space-y-6">
          {services.map((s, i) => (
            // EXPERIMENT: layered soft shadow (fx-shadow)
            <li key={s.name} className={`card service fx-shadow grid overflow-hidden md:sticky md:grid-cols-2`} style={{ top: `${5.5 + i * 1.25}rem` }}>
              <div className="self-center p-8 sm:p-12">
                <h3>{s.name}</h3>
                <p className="mt-4 text-xl">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.points.map((point) => <li key={point} className="service-chip">{point}</li>)}
                </ul>
                <p className="mt-6"><a className="service-link" href="#enquire">{s.action}</a></p>
              </div>
              <Photo src={panelImages[i]} alt="" className="h-64 md:h-full md:min-h-96" />
            </li>
          ))}
        </ul>
      </div>

      <div className="border-y border-line bg-surface">
        <Reveal className="wrap section"><Steps /></Reveal>
      </div>

      <div>
        <div data-section="Events, blog and offices" className="wrap section grid gap-12 md:grid-cols-3">
          <Reveal>
            <h2>Upcoming events</h2>
            <ul className="mt-5 space-y-4">
              {events.map((e) => (
                <li key={e.title} className="border-l border-line pl-4"><p className="font-semibold">{e.title}</p><p>{e.venue}, date to be announced</p></li>
              ))}
            </ul>
            <p className="mt-6"><Link className="btn-secondary" href="/events">See all events</Link></p>
          </Reveal>
          <Reveal delay={120}>
            <h2>From the blog</h2>
            <ul className="mt-5 space-y-4">
              {posts.map((p) => (
                <li key={p.slug}><Link className="link" href={`/blog/${p.slug}`}>{p.title}</Link></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={240}>
            <h2>Visit an office</h2>
            <ul className="mt-5 space-y-2">
              {offices.map((o) => (
                <li key={o.slug}><Link className="link" href={`/offices/${o.slug}`}>{o.area}, {o.city}</Link></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <EnquirySection />
    </>
  );
}
