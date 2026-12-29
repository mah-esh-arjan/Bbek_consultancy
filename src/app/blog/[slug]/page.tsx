import { images } from "@/content/images";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { EnquirySection, PageIntro } from "@/components/sections";
import { posts } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
const find = (slug: string) => posts.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return {};
  return { title: post.title, alternates: { canonical: `/blog/${post.slug}` } };
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const post = find((await params).slug);
  if (!post) notFound();
  return (
    <>
      <PageIntro title={post.title} lead="Placeholder summary of the article." />
      <article data-section="Article" className="wrap section">
        <div className="max-w-2xl space-y-5">
          <Photo src={images.students} className="aspect-[16/9] rounded-2xl" alt="" />
          <p>Placeholder paragraph: introduce the question this article answers.</p>
          <h2>The short answer</h2>
          <p>Placeholder paragraph.</p>
          <h2>What to check before you apply</h2>
          <p>Placeholder paragraph. Link to the official source for any rule or figure.</p>
        </div>
      </article>
      <EnquirySection />
    </>
  );
}
