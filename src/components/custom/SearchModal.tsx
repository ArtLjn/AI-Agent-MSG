import { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2, Filter } from 'lucide-react';
import { navigateTo } from '@/App';
import { intelligenceData, categories } from '@/data/intelligence';
import type { IntelligenceItem, Category } from '@/types';
import { getCategoryColor, getCategoryLabel } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [results, setResults] = useState<IntelligenceItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle search
  useEffect(() => {
    if (!query.trim() && selectedCategories.length === 0) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    
    const timeoutId = setTimeout(() => {
      let filtered = intelligenceData;

      // Filter by query
      if (query.trim()) {
        const lowerQuery = query.toLowerCase();
        filtered = filtered.filter(
          (item) =>
            item.title.toLowerCase().includes(lowerQuery) ||
            item.summary.toLowerCase().includes(lowerQuery) ||
            item.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
        );
      }

      // Filter by categories
      if (selectedCategories.length > 0) {
        filtered = filtered.filter((item) =>
          selectedCategories.includes(item.category)
        );
      }

      setResults(filtered);
      setIsSearching(false);
    }, 150);

    return () => clearTimeout(timeoutId);
  }, [query, selectedCategories]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const toggleCategory = (category: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setQuery('');
    setSelectedCategories([]);
  };

  const handleResultClick = (itemId: string) => {
    navigateTo('article', { articleId: itemId });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl mx-4 bg-intel-bg-secondary rounded-xl border border-intel-border shadow-2xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-intel-border">
          <Search className="w-5 h-5 text-intel-text-tertiary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索标题、摘要或标签..."
            className="flex-1 bg-transparent text-intel-text placeholder:text-intel-text-tertiary outline-none"
          />
          {isSearching && <Loader2 className="w-5 h-5 text-intel-accent animate-spin" />}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'p-2 rounded-lg transition-colors',
              showFilters
                ? 'bg-intel-accent/20 text-intel-accent'
                : 'text-intel-text-tertiary hover:text-intel-text'
            )}
          >
            <Filter className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 text-intel-text-tertiary hover:text-intel-text rounded-lg hover:bg-intel-bg-tertiary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="p-4 border-b border-intel-border bg-intel-bg/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-intel-text-secondary">分类筛选</span>
              {selectedCategories.length > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-intel-accent hover:underline"
                >
                  清除筛选
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                    selectedCategories.includes(cat.id)
                      ? 'bg-intel-accent text-intel-bg'
                      : 'bg-intel-bg-tertiary text-intel-text-secondary hover:text-intel-text'
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="max-h-[50vh] overflow-y-auto custom-scrollbar">
          {results.length === 0 ? (
            <div className="p-8 text-center">
              {query.trim() || selectedCategories.length > 0 ? (
                <div className="text-intel-text-tertiary">
                  <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>未找到相关结果</p>
                  <p className="text-sm mt-1">尝试其他关键词或筛选条件</p>
                </div>
              ) : (
                <div className="text-intel-text-tertiary">
                  <p className="text-sm">输入关键词开始搜索</p>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    <span className="text-xs">热门搜索:</span>
                    {['GPT-4', 'Claude', '开源', '视频生成'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="text-xs text-intel-accent hover:underline"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="divide-y divide-intel-border">
              {results.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleResultClick(item.id)}
                  className="block w-full text-left p-4 hover:bg-intel-bg-tertiary/50 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${getCategoryColor(item.category)}20`,
                            color: getCategoryColor(item.category),
                          }}
                        >
                          {getCategoryLabel(item.category)}
                        </span>
                        <span className="text-xs text-intel-text-tertiary">
                          {item.source}
                        </span>
                      </div>
                      <h4 className="text-sm font-medium text-intel-text group-hover:text-intel-accent transition-colors line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-intel-text-secondary line-clamp-1 mt-1">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2 bg-intel-bg-tertiary/50 text-xs text-intel-text-tertiary">
          <span>
            {results.length > 0 && `${results.length} 个结果`}
          </span>
          <div className="flex items-center gap-3">
            <span>ESC 关闭</span>
          </div>
        </div>
      </div>
    </div>
  );
}
