import { useState } from 'react';
import { navigateTo } from '@/App';
import { Calendar, Mail, Share2, Check, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { Navbar } from '@/components/custom/Navbar';
import { SearchModal } from '@/components/custom/SearchModal';
import { IntelCard } from '@/components/custom/IntelCard';
import { getDailyBrief, intelligenceData } from '@/data/intelligence';
import { cn } from '@/lib/utils';

export function DailyBrief() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [shared, setShared] = useState(false);

  const brief = getDailyBrief();
  const today = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `AI Intel 每日简报 - ${today}`,
      text: brief.summary,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  // Get stats
  const todayItems = intelligenceData.filter(
    (item) => new Date(item.publishedAt).toDateString() === new Date().toDateString()
  );

  return (
    <div className="min-h-screen bg-intel-bg">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Header */}
      <header className="pt-24 pb-12 bg-intel-bg relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-intel-accent/10 rounded-full blur-[150px]" />
        </div>

        <div className="container-intel relative z-10">
          {/* Badge */}
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-intel-accent/10 border border-intel-accent/30">
              <Sparkles className="w-4 h-4 text-intel-accent" />
              <span className="text-sm text-intel-accent font-medium">每日简报</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-intel-text text-center mb-4">
            AI Intel Morning Brief
          </h1>

          {/* Date */}
          <div className="flex items-center justify-center gap-2 text-intel-text-secondary mb-6">
            <Calendar className="w-4 h-4" />
            <span>{today}</span>
          </div>

          {/* Summary */}
          <p className="text-lg text-intel-text-secondary text-center max-w-2xl mx-auto mb-8">
            {brief.summary}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-intel-accent">{brief.items.length}</div>
              <div className="text-xs text-intel-text-tertiary">重要更新</div>
            </div>
            <div className="w-px h-10 bg-intel-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-intel-accent">{todayItems.length}</div>
              <div className="text-xs text-intel-text-tertiary">今日文章</div>
            </div>
            <div className="w-px h-10 bg-intel-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-intel-accent">5k+</div>
              <div className="text-xs text-intel-text-tertiary">订阅者</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleShare}
              className="btn-secondary flex items-center gap-2"
            >
              {shared ? (
                <>
                  <Check className="w-4 h-4" />
                  已复制
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  分享
                </>
              )}
            </button>
            <a
              href="/rss.xml"
              className="btn-secondary flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              RSS
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12 bg-intel-bg">
        <div className="container-intel">
          <div className="max-w-4xl mx-auto">
            {/* Brief Items */}
            <div className="space-y-6 mb-16">
              <h2 className="text-xl font-semibold text-intel-text mb-6">
                今日精选
              </h2>
              {brief.items.map((item, index) => (
                <div
                  key={item.id}
                  className={cn(
                    'relative pl-8 pb-8',
                    index !== brief.items.length - 1 && 'border-l-2 border-intel-border'
                  )}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-intel-accent border-4 border-intel-bg" />
                  
                  {/* Index */}
                  <div className="absolute -left-4 top-6 w-8 h-8 rounded-full bg-intel-bg-secondary border border-intel-border flex items-center justify-center text-sm font-medium text-intel-accent">
                    {index + 1}
                  </div>

                  {/* Card */}
                  <div className="ml-6">
                    <IntelCard item={item} variant="compact" />
                  </div>
                </div>
              ))}
            </div>

            {/* Subscribe Section */}
            <div className="intel-card p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-intel-accent/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-intel-accent" />
              </div>
              <h3 className="text-xl font-semibold text-intel-text mb-2">
                订阅每日简报
              </h3>
              <p className="text-intel-text-secondary mb-6 max-w-md mx-auto">
                每天早上 8 点，将最重要的 AI 进展发送到您的收件箱。已有多位开发者订阅。
              </p>

              {subscribed ? (
                <div className="flex items-center justify-center gap-2 text-intel-accent">
                  <Check className="w-5 h-5" />
                  <span>订阅成功！感谢您的关注</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="input-intel flex-1"
                  />
                  <button type="submit" className="btn-primary whitespace-nowrap">
                    立即订阅
                  </button>
                </form>
              )}

              <p className="text-xs text-intel-text-tertiary mt-4">
                无垃圾邮件，随时可取消订阅
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Archive Section */}
      <section className="section-padding bg-intel-bg-secondary">
        <div className="container-intel">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-intel-text">往期简报</h2>
            <button
              onClick={() => navigateTo('home')}
              className="text-sm text-intel-accent hover:underline flex items-center gap-1"
            >
              查看全部
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { date: '2024年2月9日', count: 4 },
              { date: '2024年2月8日', count: 5 },
              { date: '2024年2月7日', count: 3 },
              { date: '2024年2月6日', count: 6 },
            ].map((item) => (
              <button
                key={item.date}
                onClick={() => navigateTo('brief')}
                className="p-4 rounded-lg bg-intel-bg border border-intel-border hover:border-intel-accent/40 transition-colors text-left"
              >
                <div className="flex items-center gap-2 text-sm text-intel-text-tertiary mb-2">
                  <Calendar className="w-4 h-4" />
                  {item.date}
                </div>
                <div className="text-lg font-semibold text-intel-text">
                  {item.count} 条更新
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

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
                onClick={() => navigateTo('category')}
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                分类
              </button>
              <button 
                onClick={() => navigateTo('brief')}
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                简报
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
