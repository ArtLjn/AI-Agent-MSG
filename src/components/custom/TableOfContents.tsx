import { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
  className?: string;
}

export function TableOfContents({ content, className }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  // Parse headings from content
  useEffect(() => {
    const lines = content.split('\n');
    const parsedHeadings: TOCItem[] = [];
    
    for (const line of lines) {
      const match = line.match(/^(#{2,4})\s+(.+)$/);
      if (match) {
        const level = match[1].length;
        const text = match[2].trim();
        const id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-');
        parsedHeadings.push({ id, text, level });
      }
    }
    
    setHeadings(parsedHeadings);
  }, [content]);

  // Track active heading
  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0,
      }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav className={cn('space-y-1', className)}>
      <h4 className="text-sm font-semibold text-intel-text mb-3">
        目录
      </h4>
      <ul className="space-y-1">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cn(
              'text-sm transition-colors duration-200 cursor-pointer',
              heading.level === 2 && 'pl-0',
              heading.level === 3 && 'pl-3',
              heading.level === 4 && 'pl-6',
              activeId === heading.id
                ? 'text-intel-accent'
                : 'text-intel-text-tertiary hover:text-intel-text-secondary'
            )}
            onClick={() => scrollToHeading(heading.id)}
          >
            <span className="line-clamp-2">{heading.text}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
