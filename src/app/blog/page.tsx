import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { BLOG_POSTS } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Evergreen, practical articles on renting well in the UK: from what makes a rental feel premium to what to ask before you sign.",
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionLabel index="Blog" title="Reading on renting well" />
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Genuinely useful, evergreen guides.
        </h1>
        <p className="mt-4 text-[color:var(--color-slate-dark)]">
          General articles for anyone renting in the UK, nothing here is
          specific to a property we own, because we don&apos;t have one yet.
        </p>
      </Reveal>

      <div className="mt-12 space-y-8">
        {BLOG_POSTS.map((post, i) => (
          <Reveal key={post.slug} delay={0.05 * i}>
            <Link
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border border-[color:var(--color-primary)]/10 p-6 transition-colors hover:border-[color:var(--color-accent)] sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-slate)]">
                {new Date(post.date).toLocaleDateString("en-GB", {
                  year: "numeric",
                  month: "long",
                })}{" "}
                · {post.readingTime}
              </p>
              <h2 className="mt-3 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-[color:var(--color-slate-dark)]">
                {post.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[color:var(--color-accent-ink)]">
                Read the article <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
