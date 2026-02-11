import { useState, useEffect } from 'react';
import { Search, Menu, X, Zap, Rss } from 'lucide-react';
import { navigateTo } from '@/App';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onSearchClick?: () => void;
}

const navLinks = [
  { path: 'home' as const, label: '首页', href: '/' },
  { path: 'category' as const, label: '分类', href: '/category' },
  { path: 'brief' as const, label: '每日简报', href: '/brief' },
  { path: 'about' as const, label: '关于', href: '/about' },
];

export function Navbar({ onSearchClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Update current path on popstate
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') {
      return currentPath === '/';
    }
    return currentPath.startsWith(href);
  };

  const handleNavClick = (path: string, href: string) => {
    setCurrentPath(href);
    if (path === 'home') {
      navigateTo('home');
    } else if (path === 'category') {
      navigateTo('category');
    } else if (path === 'brief') {
      navigateTo('brief');
    } else if (path === 'about') {
      navigateTo('about');
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-intel-bg/95 backdrop-blur-xl border-b border-intel-border'
          : 'bg-transparent'
      )}
    >
      <div className="container-intel">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home', '/')}
            className="flex items-center gap-2 group"
          >
            <div className="relative">
              <Zap className="w-6 h-6 text-intel-accent transition-all duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-intel-accent/30 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="font-semibold text-lg text-intel-text group-hover:text-intel-accent transition-colors duration-300">
              AI Intel
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path, link.href)}
                className={cn(
                  'nav-link text-sm font-medium',
                  isActive(link.href) && 'text-intel-accent'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onSearchClick}
              className="p-2 text-intel-text-secondary hover:text-intel-accent transition-colors duration-300 rounded-lg hover:bg-intel-accent/10"
              aria-label="搜索"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <a
              href="/rss.xml"
              className="hidden sm:flex p-2 text-intel-text-secondary hover:text-intel-accent transition-colors duration-300 rounded-lg hover:bg-intel-accent/10"
              aria-label="RSS Feed"
            >
              <Rss className="w-5 h-5" />
            </a>
            
            <button
              onClick={() => handleNavClick('subscribe', '/subscribe')}
              className="hidden sm:flex btn-primary text-sm"
            >
              订阅
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-intel-text-secondary hover:text-intel-accent transition-colors duration-300 rounded-lg hover:bg-intel-accent/10"
              aria-label="菜单"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-intel-bg/98 backdrop-blur-xl border-b border-intel-border transition-all duration-300',
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        )}
      >
        <div className="container-intel py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path, link.href)}
              className={cn(
                'block w-full text-left py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-300',
                isActive(link.href)
                  ? 'bg-intel-accent/10 text-intel-accent'
                  : 'text-intel-text-secondary hover:bg-intel-bg-secondary hover:text-intel-text'
              )}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-intel-border">
            <button
              onClick={() => handleNavClick('subscribe', '/subscribe')}
              className="block w-full py-3 px-4 btn-primary text-center text-sm"
            >
              订阅简报
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
