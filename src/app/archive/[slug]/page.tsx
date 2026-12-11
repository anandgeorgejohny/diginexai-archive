import Link from "next/link";
import { notFound } from "next/navigation";
import { ENGINES, RESEARCH_ARTICLES } from "@/lib/diginex-data";
import { ArticleRoleSwitcher } from "@/components/commerce/ArticleRoleSwitcher";

export function generateStaticParams() {
  return RESEARCH_ARTICLES.map((art) => ({ slug: art.slug }));
}

export default async function ArchiveArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = RESEARCH_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedEngine =
    ENGINES.find((e) => e.slug === article.engineSlug) ?? ENGINES[0];
  const relatedArticles = RESEARCH_ARTICLES.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl space-y-12 px-4 pb-24 pt-12 sm:px-8">
      <div>
        <Link
          href="/archive"
          className="font-mono text-xs uppercase tracking-[0.18em] text-[#AD8AFF] hover:underline"
        >
          ← Back to Archive Intelligence
        </Link>
        <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF]">
          {article.category} · {article.readTime}
        </div>
        <h1 className="mt-3 font-sans text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed opacity-80">
          {article.subtitle}
        </p>
        <div className="mt-5 flex flex-wrap gap-4 border-y border-current/15 py-3 font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
          <span>Author: {article.author}</span>
          <span>Reviewer: {article.reviewer}</span>
          <span>{article.updatedAt}</span>
        </div>
      </div>

      {/* Executive Brief */}
      <section className="grid gap-4 border border-current/15 bg-[var(--c-surface-card)] p-6 sm:grid-cols-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AD8AFF]">
            WHAT CHANGED
          </div>
          <p className="mt-2 text-sm opacity-85">
            {article.executiveBrief.whatChanged}
          </p>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A047]">
            WHY IT MATTERS
          </div>
          <p className="mt-2 text-sm opacity-85">
            {article.executiveBrief.whyItMatters}
          </p>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#36D399]">
            WHAT TO DO
          </div>
          <p className="mt-2 text-sm opacity-85">
            {article.executiveBrief.whatToDo}
          </p>
        </div>
      </section>

      {/* Role Switcher */}
      <ArticleRoleSwitcher roleNotes={article.roleNotes} />

      {/* Main Content */}
      <div className="space-y-8">
        {article.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-sans text-2xl font-semibold tracking-tight">
              {sec.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed opacity-85">
              {sec.body}
            </p>
          </section>
        ))}
      </div>

      {/* Contextual Engine CTA */}
      <section className="glass-panel flex flex-col justify-between gap-5 rounded-2xl border border-current/15 p-6 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#AD8AFF]">
            RELATED ENGINE // {relatedEngine.label.toUpperCase()}
          </div>
          <h2 className="mt-1 font-sans text-xl font-semibold">
            {relatedEngine.title}
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={relatedEngine.href}
            className="chamfer border border-current/30 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] hover:border-current"
          >
            Explore Engine
          </Link>
          <Link
            href="/assessment"
            className="chamfer bg-[#AD8AFF] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-black hover:opacity-90"
          >
            Run Assessment ↗
          </Link>
        </div>
      </section>

      {/* Related Dossiers */}
      <section className="border-t border-current/15 pt-10">
        <h2 className="font-sans text-xl font-semibold">Related Dossiers</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedArticles.map((rel) => (
            <Link
              key={rel.slug}
              href={`/archive/${rel.slug}`}
              className="border border-current/15 bg-[var(--c-surface-card)] p-4 hover:border-[#AD8AFF]"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AD8AFF]">
                {rel.category}
              </div>
              <div className="mt-1.5 font-sans text-sm font-semibold">
                {rel.title}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
