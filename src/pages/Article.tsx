import { useEffect, useState } from 'react';
import { navigateTo } from '@/App';
import { ArrowLeft, Clock, Calendar, Twitter, Linkedin, Link as LinkIcon, ChevronUp } from 'lucide-react';
import { Navbar } from '@/components/custom/Navbar';
import { SearchModal } from '@/components/custom/SearchModal';
import { ReadingProgress } from '@/components/custom/ReadingProgress';
import { TableOfContents } from '@/components/custom/TableOfContents';
import { MarkdownRenderer } from '@/components/custom/MarkdownRenderer';
import { IntelCard } from '@/components/custom/IntelCard';
import { getItemById, intelligenceData } from '@/data/intelligence';
import { formatDateFull, getCategoryColor, getCategoryLabel } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface ArticleProps {
  id?: string;
}

export function Article({ id }: ArticleProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copied, setCopied] = useState(false);

  const article = id ? getItemById(id) : undefined;

  // Get related articles
  const relatedArticles = article
    ? intelligenceData
        .filter(
          (item) =>
            item.id !== article.id &&
            (item.category === article.category || item.tags.some((tag) => article.tags.includes(tag)))
        )
        .slice(0, 3)
    : [];

  useEffect(() => {
    if (!article) {
      navigateTo('home');
      return;
    }

    // Scroll to top when article changes
    window.scrollTo(0, 0);
  }, [article]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) {
    return null;
  }

  const handleShare = async (platform?: string) => {
    const url = window.location.href;
    const text = `推荐阅读: ${article.title}`;

    switch (platform) {
      case 'twitter':
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
          '_blank'
        );
        break;
      case 'linkedin':
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
          '_blank'
        );
        break;
      default:
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-intel-bg">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <ReadingProgress />

      {/* Article Header */}
      <header className="pt-24 pb-12 bg-intel-bg relative overflow-hidden">
        {/* Background Gradient */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${getCategoryColor(article.category)}20 0%, transparent 60%)`,
          }}
        />

        <div className="container-intel relative z-10">
          <div className="max-w-3xl mx-auto">
            {/* Back Link */}
            <button
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 text-sm text-intel-text-secondary hover:text-intel-accent transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </button>

            {/* Category & Source */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="tag"
                style={{
                  backgroundColor: `${getCategoryColor(article.category)}20`,
                  color: getCategoryColor(article.category),
                  border: `1px solid ${getCategoryColor(article.category)}40`,
                }}
              >
                {getCategoryLabel(article.category)}
              </span>
              <span className="text-sm text-intel-text-tertiary">{article.source}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-intel-text mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Summary */}
            <p className="text-lg text-intel-text-secondary mb-8">
              {article.summary}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-intel-text-tertiary">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDateFull(article.publishedAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.readTime} 分钟阅读
              </span>
              {article.author && (
                <span>作者: {article.author}</span>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {article.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setIsSearchOpen(true)}
                  className="px-3 py-1 text-xs bg-intel-bg-secondary text-intel-text-secondary rounded-full hover:bg-intel-accent/20 hover:text-intel-accent transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="py-12 bg-intel-bg">
        <div className="container-intel">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Main Content */}
            <article className="flex-1 max-w-3xl mx-auto lg:mx-0">
              {/* Featured Image */}
              {article.imageUrl && (
                <div className="mb-10 rounded-xl overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-auto"
                    loading="eager"
                  />
                </div>
              )}

              {/* Content */}
              <div className="prose prose-invert prose-lg max-w-none">
                <MarkdownRenderer content={article.content} />
              </div>

              {/* Share Section */}
              <div className="mt-12 pt-8 border-t border-intel-border">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <span className="text-sm text-intel-text-secondary">分享这篇文章</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleShare('twitter')}
                      className="p-2.5 rounded-lg bg-intel-bg-secondary text-intel-text-secondary hover:bg-[#1DA1F2] hover:text-white transition-all"
                      aria-label="分享到 Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare('linkedin')}
                      className="p-2.5 rounded-lg bg-intel-bg-secondary text-intel-text-secondary hover:bg-[#0A66C2] hover:text-white transition-all"
                      aria-label="分享到 LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare()}
                      className="p-2.5 rounded-lg bg-intel-bg-secondary text-intel-text-secondary hover:bg-intel-accent hover:text-intel-bg transition-all"
                      aria-label="复制链接"
                    >
                      {copied ? (
                        <span className="text-xs font-medium">已复制</span>
                      ) : (
                        <LinkIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="w-full lg:w-72 space-y-6">
              {/* Table of Contents */}
              <div className="intel-card p-5 sticky top-24">
                <TableOfContents content={article.content} />
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding bg-intel-bg-secondary">
          <div className="container-intel">
            <h2 className="text-2xl font-bold text-intel-text mb-8">相关文章</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((item) => (
                <IntelCard key={item.id} item={item} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={cn(
          'fixed bottom-8 right-8 p-3 rounded-full bg-intel-accent text-intel-bg shadow-glow',
          'transition-all duration-300 z-40',
          showScrollTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        )}
        aria-label="回到顶部"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      {/* Footer */}
      <footer className="bg-intel-bg border-t border-intel-border py-8">
        <div className="container-intel">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-intel-text-tertiary">
              © 2024 AI Intel. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateTo('home')}
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                首页
              </button>
              <button 
                onClick={() => navigateTo('about')}
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                关于
              </button>
              <a 
                href="/rss.xml" 
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                RSS
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
