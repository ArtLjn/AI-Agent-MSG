import { navigateTo } from '@/App';
import { Clock, ArrowRight } from 'lucide-react';
import type { IntelligenceItem } from '@/types';
import { formatDate, getCategoryColor, getCategoryLabel } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface IntelCardProps {
  item: IntelligenceItem;
  variant?: 'default' | 'featured' | 'compact';
  className?: string;
  style?: React.CSSProperties;
}

const tagStyles: Record<string, string> = {
  llm: 'tag-llm',
  video: 'tag-video',
  robotics: 'tag-robotics',
  agents: 'tag-agents',
  opensource: 'tag-opensource',
  hardware: 'tag-hardware',
  research: 'tag-research',
};

export function IntelCard({ item, variant = 'default', className, style }: IntelCardProps) {
  const isFeatured = variant === 'featured';
  const isCompact = variant === 'compact';

  const handleClick = () => {
    navigateTo('article', { articleId: item.id });
  };

  if (isCompact) {
    return (
      <button
        onClick={handleClick}
        className={cn(
          'group flex items-start gap-4 p-4 rounded-lg w-full text-left',
          'bg-intel-bg-secondary/50 border border-intel-border',
          'hover:border-intel-accent/30 hover:bg-intel-bg-secondary',
          'transition-all duration-300',
          className
        )}
        style={style}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn('tag text-[10px]', tagStyles[item.category])}>
              {getCategoryLabel(item.category)}
            </span>
            <span className="text-xs text-intel-text-tertiary">{item.source}</span>
          </div>
          <h4 className="text-sm font-medium text-intel-text group-hover:text-intel-accent transition-colors line-clamp-2">
            {item.title}
          </h4>
          <div className="flex items-center gap-3 mt-2 text-xs text-intel-text-tertiary">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {item.readTime} 分钟
            </span>
            <span>{formatDate(item.publishedAt)}</span>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-intel-text-tertiary group-hover:text-intel-accent group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
      </button>
    );
  }

  if (isFeatured) {
    return (
      <button
        onClick={handleClick}
        className={cn(
          'group relative flex flex-col rounded-xl overflow-hidden w-full text-left',
          'bg-intel-bg-secondary border border-intel-border',
          'hover:border-intel-accent/40',
          'transition-all duration-500',
          'hover:-translate-y-3 hover:shadow-glow',
          className
        )}
        style={{
          ...style,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Image */}
        {item.imageUrl && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-intel-bg-secondary via-transparent to-transparent" />
            
            {/* Featured Badge */}
            <div className="absolute top-4 left-4">
              <span className="tag tag-llm text-xs font-semibold animate-shimmer bg-gradient-to-r from-intel-accent via-[#e8ff99] to-intel-accent bg-[length:200%_100%]">
                今日精选
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-3">
            <span
              className="tag text-xs"
              style={{
                backgroundColor: `${getCategoryColor(item.category)}20`,
                color: getCategoryColor(item.category),
                borderColor: `${getCategoryColor(item.category)}40`,
              }}
            >
              {getCategoryLabel(item.category)}
            </span>
            <span className="text-xs text-intel-text-tertiary">{item.source}</span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold text-intel-text mb-3 group-hover:text-intel-accent transition-colors duration-300 line-clamp-2">
            {item.title}
          </h3>

          {/* Summary */}
          <p className="text-sm text-intel-text-secondary line-clamp-2 mb-4 flex-1">
            {item.summary}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-intel-border">
            <div className="flex items-center gap-4 text-xs text-intel-text-tertiary">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {item.readTime} 分钟阅读
              </span>
              <span>{formatDate(item.publishedAt)}</span>
            </div>
            <span className="flex items-center gap-1 text-sm text-intel-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              阅读
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              background: `radial-gradient(circle at 50% 0%, ${getCategoryColor(item.category)}15 0%, transparent 60%)`,
            }}
          />
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        'group flex items-start gap-5 p-5 rounded-lg w-full text-left',
        'border-l-0 hover:border-l-[3px] border-intel-accent',
        'hover:bg-intel-bg-secondary/60',
        'transition-all duration-300',
        className
      )}
      style={style}
    >
      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-2">
          <span className={cn('tag text-xs', tagStyles[item.category])}>
            {getCategoryLabel(item.category)}
          </span>
          <span className="text-xs text-intel-text-tertiary">{item.source}</span>
          <span className="text-xs text-intel-text-tertiary">·</span>
          <span className="text-xs text-intel-text-tertiary">{formatDate(item.publishedAt)}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-medium text-intel-text group-hover:text-intel-accent transition-colors duration-300 mb-2 line-clamp-1">
          {item.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-intel-text-secondary line-clamp-2 mb-3">
          {item.summary}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-4 text-xs text-intel-text-tertiary">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {item.readTime} 分钟阅读
          </span>
          <div className="flex items-center gap-2">
            {item.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="hover:text-intel-accent transition-colors">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Arrow */}
      <ArrowRight className="w-5 h-5 text-intel-text-tertiary group-hover:text-intel-accent group-hover:translate-x-2 transition-all flex-shrink-0 mt-1" />
    </button>
  );
}
