import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PageBanner } from '../components/PageBanner';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Reveal } from '../components/Reveal';
import {
  type BlogArticle,
  blogArticles,
  blogCategories,
  type BlogCategory,
} from '../data/content';

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    const articleId = searchParams.get('article');
    if (articleId) {
      const found = blogArticles.find((a) => a.id === articleId);
      if (found) setActiveArticle(found);
    }
  }, [searchParams]);

  const filtered =
    selectedCategory === 'All'
      ? blogArticles
      : blogArticles.filter((a) => a.category === selectedCategory);

  const openArticle = (article: BlogArticle) => {
    setActiveArticle(article);
    setSearchParams({ article: article.id });
  };

  const closeArticle = () => {
    setActiveArticle(null);
    setSearchParams({});
  };

  return (
    <>
      <SEOHead
        title="Tax, FBR & Accounting Insights"
        description="Read briefings on Tax Updates, FBR News, Accounting Tips, Company Registration, Business Growth, and Compliance from Clarivo Consulting."
        canonicalPath="/blog"
      />

      <PageBanner
        eyebrow="Publications & Updates"
        title="Tax, Accounting & Compliance Insights"
        subtitle="Practical briefings on IFRS accounting, international reporting, regulatory filings, and Virtual CFO strategy."
        breadcrumbLabel="Blog"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {blogCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-4 py-2 text-[13.5px] font-semibold transition-all duration-300 ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-[#475569] hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Articles Grid with Cover Images */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, idx) => (
              <Reveal key={article.id} delayMs={(idx % 3) * 60}>
                <article className="corporate-card flex h-full flex-col overflow-hidden bg-white">
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between gap-3 text-[12.5px]">
                      <span className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-semibold text-[#0F766E]">
                        {article.category}
                      </span>
                      <span className="text-[#64748B]">{article.readTime}</span>
                    </div>

                    <h2 className="mt-4 text-[18.5px] font-bold leading-snug text-[#111827]">
                      {article.title}
                    </h2>

                    <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#475569]">
                      {article.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-[13px]">
                      <span className="text-[#64748B]">
                        {article.author} &bull; {article.date}
                      </span>
                      <button
                        type="button"
                        onClick={() => openArticle(article)}
                        className="inline-flex items-center gap-1 font-semibold text-[#059669] hover:text-[#0F172A] transition-colors"
                      >
                        <span>Read</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs animate-fade-in"
          onClick={closeArticle}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100">
              <img
                src={activeArticle.coverImage}
                alt={activeArticle.coverAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-semibold text-[#0F766E]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {activeArticle.category}
                  </span>
                  <h2
                    id="article-modal-title"
                    className="mt-3 text-2xl font-bold leading-snug text-[#111827]"
                  >
                    {activeArticle.title}
                  </h2>
                  <p className="mt-2 text-[13px] text-[#64748B]">
                    By {activeArticle.author} &bull; {activeArticle.date} &bull;{' '}
                    {activeArticle.readTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeArticle}
                  aria-label="Close article"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-100"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-[#475569]">
                {activeArticle.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <PreFooterCTA variant="final" />
    </>
  );
}
