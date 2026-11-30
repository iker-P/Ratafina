import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowRight, X } from 'lucide-react';
import { BlogPost } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export const BlogSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  return (
    <section
      id="blog"
      className="py-20 bg-[#F1F3F5] text-[#0B192C] scroll-mt-32 border-b border-[#D4DCE4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Journal Header */}
        <div className="pb-10 border-b border-[#CBD5E1] space-y-2.5 max-w-2xl">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#9B1D22]">
            {t.blog.kicker}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-semibold text-[#0B192C] tracking-tight leading-tight text-balance">
            {t.blog.title}
          </h2>
          <p className="text-base text-[#415368] leading-relaxed">
            {t.blog.subtitle}
          </p>
        </div>

        {/* 3 Crisp Editorial Press Columns */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.blog.posts.map((post) => (
            <article
              key={post.id}
              className="bg-[#FAF9F6] rounded-sm border border-[#CBD5E1] hover:border-[#0B192C] p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-200 group"
            >
              <div className="space-y-4">
                {/* Unboxed Monospace Metadata Row */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#5C6F84]">
                  <span className="font-semibold text-[#9B1D22] uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0B192C]/60" />
                    {post.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0B192C]/60" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-semibold text-[#0B192C] group-hover:text-[#9B1D22] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-[#415368] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4DCE4] flex items-center justify-between gap-2 text-xs">
                <span className="text-[#5C6F84] truncate font-medium">{post.author}</span>

                <button
                  onClick={() => setActiveArticle(post)}
                  className="font-mono font-semibold text-[#0B192C] hover:text-[#9B1D22] flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                >
                  <span>{t.blog.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07111D]/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#FAF9F6] border border-[#0B192C] rounded-sm max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-[#0B192C] shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#D4DCE4] pb-4">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#9B1D22] font-semibold">
                  {activeArticle.category} · {activeArticle.date}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0B192C] leading-tight">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded-xs text-[#415368] hover:text-[#0B192C] cursor-pointer"
                aria-label={t.blog.closeBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#5C6F84] border-b border-[#D4DCE4] pb-3">
              <User className="w-3.5 h-3.5 text-[#0B192C]" />
              <span>
                {t.blog.authorPrefix} {activeArticle.author}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeArticle.readTime}</span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#2D3E52] leading-relaxed">
              {activeArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="p-4 bg-[#0B192C] rounded-sm border border-[#C6933A]/35 text-xs text-[#CBD5E1] space-y-1">
              <strong className="text-[#E4BE67] font-mono uppercase tracking-wider block">
                {t.blog.editorialNoteTitle}
              </strong>
              <p>{t.blog.editorialNoteBody}</p>
            </div>

            <div className="flex justify-end pt-2 border-t border-[#D4DCE4]">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 text-xs font-semibold text-[#FAF9F6] bg-[#0B192C] hover:bg-[#9B1D22] rounded-sm transition-colors cursor-pointer"
              >
                {t.blog.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
