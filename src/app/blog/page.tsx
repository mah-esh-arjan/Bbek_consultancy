import { images } from "@/content/images";
import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { PageIntro } from "@/components/sections";
import { posts } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides on courses, visas and life abroad.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <>
      <PageIntro title="Blog" lead="Guides on courses, visas and life abroad." image={images.writing} />
      <ul data-section="Blog list" className="wrap section grid gap-8 md:grid-cols-3">
        {posts.map((p, i) => (
          <li key={p.slug} className="group">
            <Photo src={[images.campus, images.friends, images.students][i % 3]} alt="" className="aspect-[4/3] rounded-2xl" sizes="(min-width: 768px) 33vw, 100vw" />
            <h2 className="mt-3 text-xl"><Link className="link" href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          </li>
        ))}
      </ul>
    </>
  );
}
