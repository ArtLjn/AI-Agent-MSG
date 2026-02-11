import { useState, useEffect } from 'react';
import { navigateTo } from '@/App';
import { ArrowRight, Zap, ChevronDown, Sparkles, TrendingUp } from 'lucide-react';
import { Navbar } from '@/components/custom/Navbar';
import { SearchModal } from '@/components/custom/SearchModal';
import { IntelCard } from '@/components/custom/IntelCard';
import { intelligenceData, categories, getFeaturedItems } from '@/data/intelligence';
import { cn } from '@/lib/utils';
import type { Category } from '@/types';

const filterTabs: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'llm', label: 'LLM' },
  { id: 'video', label: '视频' },
  { id: 'robotics', label: '机器人' },
  { id: 'agents', label: '智能体' },
  { id: 'opensource', label: '开源' },
  { id: 'hardware', label: '硬件' },
];

export function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<Category | 'all'>('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredItems = getFeaturedItems();
  
  const filteredItems = activeFilter === 'all' 
    ? intelligenceData 
    : intelligenceData.filter(item => item.category === activeFilter);

  const latestItems = filteredItems.slice(0, 10);

  return (
    <div className="min-h-screen bg-intel-bg">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-intel-bg">
          {/* Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(208, 255, 89, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(208, 255, 89, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />
          
          {/* Gradient Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-intel-accent/10 rounded-full blur-[120px] animate-glow-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-intel-accent/5 rounded-full blur-[100px] animate-glow-pulse animation-delay-500" />
        </div>

        {/* Content */}
        <div className="relative z-10 container-intel pt-20">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div 
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full',
                'bg-intel-accent/10 border border-intel-accent/30',
                'mb-8 transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <Sparkles className="w-4 h-4 text-intel-accent" />
              <span className="text-sm text-intel-accent font-medium">今日 AI 情报</span>
            </div>

            {/* Title */}
            <h1 
              className={cn(
                'text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight',
                'transition-all duration-700 delay-100',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <span className="text-intel-text">追踪</span>
              <span className="gradient-text"> 人工智能 </span>
              <span className="text-intel-text">的进化</span>
            </h1>

            {/* Subtitle */}
            <p 
              className={cn(
                'text-lg md:text-xl text-intel-text-secondary mb-10 max-w-2xl mx-auto',
                'transition-all duration-700 delay-200',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              每日精选全球最重要的 AI 技术进展、研究成果与产品更新
            </p>

            {/* CTA Buttons */}
            <div 
              className={cn(
                'flex flex-col sm:flex-row items-center justify-center gap-4',
                'transition-all duration-700 delay-300',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <button 
                onClick={() => document.getElementById('latest')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                开始阅读
              </button>
              <button 
                onClick={() => navigateTo('brief')}
                className="btn-secondary flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                每日简报
              </button>
            </div>

            {/* Stats */}
            <div 
              className={cn(
                'flex items-center justify-center gap-8 mt-16',
                'transition-all duration-700 delay-400',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-intel-accent">{intelligenceData.length}+</div>
                <div className="text-sm text-intel-text-tertiary">情报条目</div>
              </div>
              <div className="w-px h-10 bg-intel-border" />
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-intel-accent">{categories.length}</div>
                <div className="text-sm text-intel-text-tertiary">分类领域</div>
              </div>
              <div className="w-px h-10 bg-intel-border" />
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-intel-accent">24h</div>
                <div className="text-sm text-intel-text-tertiary">更新频率</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-arrow">
          <ChevronDown className="w-6 h-6 text-intel-text-tertiary" />
        </div>
      </section>

      {/* Featured Section */}
      <section className="section-padding bg-intel-bg relative">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-intel-accent/5 to-transparent pointer-events-none" />
        
        <div className="container-intel">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-intel-text mb-2">
                今日重要更新
              </h2>
              <p className="text-intel-text-secondary">
                过去 24 小时内最重要的 AI 进展
              </p>
            </div>
            <button 
              onClick={() => navigateTo('brief')}
              className="hidden sm:flex items-center gap-2 text-intel-accent hover:underline"
            >
              查看全部
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Featured Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.map((item, index) => (
              <IntelCard 
                key={item.id} 
                item={item} 
                variant="featured"
                className={cn(
                  'opacity-0 translate-y-8',
                  'transition-all duration-700',
                )}
                style={{
                  transitionDelay: `${index * 100}ms`,
                  animation: isVisible ? `slide-up 0.5s ease-out ${index * 100}ms forwards` : undefined,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Intelligence Stream */}
      <section id="latest" className="section-padding bg-intel-bg relative">
        <div className="container-intel">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Main Content */}
            <div className="flex-1">
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-intel-text mb-2">
                    最新情报
                  </h2>
                  <p className="text-intel-text-secondary text-sm">
                    按时间排序的 AI 技术动态
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1 p-1 bg-intel-bg-secondary rounded-lg overflow-x-auto custom-scrollbar">
                  {filterTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveFilter(tab.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-all duration-200',
                        activeFilter === tab.id
                          ? 'bg-intel-accent text-intel-bg'
                          : 'text-intel-text-secondary hover:text-intel-text'
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intelligence List */}
              <div className="space-y-1">
                {latestItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={cn(
                      'opacity-0 -translate-x-8',
                      'transition-all duration-500'
                    )}
                    style={{
                      animation: `slide-up 0.5s ease-out ${index * 80}ms forwards`,
                    }}
                  >
                    <IntelCard item={item} />
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div className="mt-8 text-center">
                <button className="btn-secondary">
                  加载更多
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-80 space-y-6">
              {/* Subscribe Card */}
              <div className="intel-card p-6">
                <h3 className="text-lg font-semibold text-intel-text mb-2">
                  订阅每日简报
                </h3>
                <p className="text-sm text-intel-text-secondary mb-4">
                  每天早上将最重要的 AI 进展发送到您的收件箱
                </p>
                <button 
                  onClick={() => navigateTo('subscribe')}
                  className="btn-primary w-full text-center block"
                >
                  立即订阅
                </button>
              </div>

              {/* Categories */}
              <div className="intel-card p-6">
                <h3 className="text-lg font-semibold text-intel-text mb-4">
                  热门分类
                </h3>
                <div className="space-y-3">
                  {categories.slice(0, 5).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => navigateTo('category', { categoryId: cat.id })}
                      className="flex items-center justify-between w-full group"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="text-sm text-intel-text-secondary group-hover:text-intel-accent transition-colors">
                          {cat.name}
                        </span>
                      </div>
                      <span className="text-xs text-intel-text-tertiary">
                        {cat.articleCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div className="intel-card p-6">
                <h3 className="text-lg font-semibold text-intel-text mb-4">
                  热门标签
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['GPT-4', 'Claude', '开源', '视频生成', '机器人', 'LLM', '多模态', 'Transformer'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setIsSearchOpen(true)}
                      className="px-3 py-1 text-xs bg-intel-bg-tertiary text-intel-text-secondary rounded-full hover:bg-intel-accent/20 hover:text-intel-accent transition-colors"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-b from-intel-bg to-intel-bg-secondary relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-intel-accent/5 rounded-full blur-[150px]" />
        </div>

        <div className="container-intel relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-intel-text mb-4">
              获取每日 AI 简报
            </h2>
            <p className="text-intel-text-secondary mb-8">
              每天早上将最重要的 AI 进展直接发送到您的收件箱
            </p>
            
            <form 
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                navigateTo('subscribe');
              }}
            >
              <input
                type="email"
                placeholder="输入您的邮箱"
                className="input-intel flex-1"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                订阅
              </button>
            </form>
            
            <p className="text-xs text-intel-text-tertiary mt-4">
              已有 5,000+ 订阅者 · 随时可取消订阅
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-intel-bg border-t border-intel-border py-12">
        <div className="container-intel">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <button 
                onClick={() => navigateTo('home')}
                className="flex items-center gap-2 mb-4"
              >
                <Zap className="w-6 h-6 text-intel-accent" />
                <span className="font-semibold text-lg text-intel-text">AI Intel</span>
              </button>
              <p className="text-sm text-intel-text-secondary max-w-sm">
                追踪全球人工智能技术进展，为开发者和研究者提供每日精选的 AI 情报。
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-intel-text mb-4">导航</h4>
              <ul className="space-y-2">
                {[
                  { label: '首页', path: 'home' },
                  { label: '分类', path: 'category' },
                  { label: '每日简报', path: 'brief' },
                  { label: '关于', path: 'about' },
                ].map((item) => (
                  <li key={item.path}>
                    <button 
                      onClick={() => navigateTo(item.path as any)}
                      className="text-sm text-intel-text-secondary hover:text-intel-accent transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-semibold text-intel-text mb-4">分类</h4>
              <ul className="space-y-2">
                {categories.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <button 
                      onClick={() => navigateTo('category', { categoryId: cat.id })}
                      className="text-sm text-intel-text-secondary hover:text-intel-accent transition-colors"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-intel-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-intel-text-tertiary">
              © 2024 AI Intel. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigateTo('home')}
                className="text-xs text-intel-text-tertiary hover:text-intel-text"
              >
                隐私政策
              </button>
              <button 
                onClick={() => navigateTo('home')}
                className="text-xs text-intel-text-tertiary hover:text-intel-text"
              >
                使用条款
              </button>
              <a 
                href="/rss.xml" 
                className="text-xs text-intel-text-tertiary hover:text-intel-accent"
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
