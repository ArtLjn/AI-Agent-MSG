import { useState } from 'react';
import { navigateTo } from '@/App';
import { Grid, List, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/custom/Navbar';
import { SearchModal } from '@/components/custom/SearchModal';
import { IntelCard } from '@/components/custom/IntelCard';
import { categories, intelligenceData, getItemsByCategory } from '@/data/intelligence';
import { cn } from '@/lib/utils';

type ViewMode = 'grid' | 'list';
type SortOption = 'newest' | 'oldest' | 'popular';

interface CategoryProps {
  id?: string;
}

export function Category({ id }: CategoryProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Get current category or show all
  const currentCategory = id
    ? categories.find((c) => c.id === id)
    : null;

  // Get items
  const items = id
    ? getItemsByCategory(id)
    : intelligenceData;

  // Sort items
  const sortedItems = [...items].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      case 'oldest':
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      case 'popular':
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-intel-bg">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Header */}
      <header className="pt-24 pb-8 bg-intel-bg relative overflow-hidden">
        {/* Background */}
        {currentCategory && (
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(ellipse at 50% 0%, ${currentCategory.color}30 0%, transparent 60%)`,
            }}
          />
        )}

        <div className="container-intel relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-intel-text-tertiary mb-6">
            <button 
              onClick={() => navigateTo('home')}
              className="hover:text-intel-accent transition-colors"
            >
              首页
            </button>
            <span>/</span>
            <button 
              onClick={() => navigateTo('category')}
              className="hover:text-intel-accent transition-colors"
            >
              分类
            </button>
            {currentCategory && (
              <>
                <span>/</span>
                <span className="text-intel-text">{currentCategory.name}</span>
              </>
            )}
          </div>

          {/* Title */}
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-intel-text mb-2">
                {currentCategory ? currentCategory.name : '全部分类'}
              </h1>
              <p className="text-intel-text-secondary">
                {currentCategory
                  ? currentCategory.description
                  : '浏览所有 AI 技术分类'}
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-2xl font-bold text-intel-accent">{sortedItems.length}</div>
                <div className="text-xs text-intel-text-tertiary">篇文章</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 bg-intel-bg">
        <div className="container-intel">
          {/* Category Grid (only on main category page) */}
          {!currentCategory && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => navigateTo('category', { categoryId: cat.id })}
                  className="group p-6 rounded-xl bg-intel-bg-secondary border border-intel-border hover:border-intel-accent/40 transition-all duration-300 hover:-translate-y-1 text-left"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        backgroundColor: `${cat.color}20`,
                      }}
                    >
                      <div
                        className="w-5 h-5 rounded"
                        style={{ backgroundColor: cat.color }}
                      />
                    </div>
                    <span className="text-xs text-intel-text-tertiary">
                      {cat.articleCount} 篇
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-intel-text group-hover:text-intel-accent transition-colors mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-intel-text-secondary line-clamp-2">
                    {cat.description}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Controls */}
          {currentCategory && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-intel-bg-secondary rounded-lg">
                {/* Sort */}
                <div className="flex items-center gap-3">
                  <SlidersHorizontal className="w-4 h-4 text-intel-text-tertiary" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-transparent text-sm text-intel-text-secondary outline-none cursor-pointer"
                  >
                    <option value="newest">最新发布</option>
                    <option value="oldest">最早发布</option>
                    <option value="popular">最受欢迎</option>
                  </select>
                </div>

                {/* View Mode */}
                <div className="flex items-center gap-1 bg-intel-bg-tertiary rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn(
                      'p-2 rounded-md transition-colors',
                      viewMode === 'grid'
                        ? 'bg-intel-accent text-intel-bg'
                        : 'text-intel-text-tertiary hover:text-intel-text'
                    )}
                    aria-label="网格视图"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn(
                      'p-2 rounded-md transition-colors',
                      viewMode === 'list'
                        ? 'bg-intel-accent text-intel-bg'
                        : 'text-intel-text-tertiary hover:text-intel-text'
                    )}
                    aria-label="列表视图"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Articles */}
              {sortedItems.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-intel-text-secondary">该分类下暂无文章</p>
                  <button
                    onClick={() => navigateTo('home')}
                    className="inline-flex items-center gap-2 mt-4 text-intel-accent hover:underline"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    返回首页
                  </button>
                </div>
              ) : (
                <div
                  className={cn(
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'space-y-2'
                  )}
                >
                  {sortedItems.map((item) => (
                    <IntelCard
                      key={item.id}
                      item={item}
                      variant={viewMode === 'grid' ? 'default' : 'compact'}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>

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
