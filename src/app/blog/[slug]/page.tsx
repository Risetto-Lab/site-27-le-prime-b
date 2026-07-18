import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { BLOG_POSTS } from "@/content/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function renderParagraph(text: string, key: number) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p key={key} className="text-lg leading-relaxed text-[color:var(--color-slate-dark)]">
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-[color:var(--color-primary)]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-6 py-20 sm:px-8 sm:py-28">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--color-slate-dark)] hover:text-[color:var(--color-accent)]"
      >
        <ArrowLeft size={16} aria-hidden /> Back to blog
      </Link>

      <Reveal>
        <SectionLabel index="Blog" title="Renting well" />
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-sm text-[color:var(--color-slate)]">
          {new Date(post.date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {post.readingTime}
        </p>
      </Reveal>

      <div className="mt-10 space-y-5">
        {post.body.map((para, i) => (
          <Reveal key={i} delay={Math.min(i * 0.03, 0.3)}>
            {renderParagraph(para, i)}
          </Reveal>
        ))}
      </div>
    </article>
  );
}
