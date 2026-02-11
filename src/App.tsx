import { useState, useEffect } from 'react';
import { Home } from '@/pages/Home';
import { Article } from '@/pages/Article';
import { Category } from '@/pages/Category';
import { DailyBrief } from '@/pages/DailyBrief';
import { Subscribe } from '@/pages/Subscribe';
import { About } from '@/pages/About';

type Page = 'home' | 'article' | 'category' | 'brief' | 'subscribe' | 'about';

interface AppState {
  page: Page;
  articleId?: string;
  categoryId?: string;
}

// Global navigation function
let navigateFn: ((state: AppState) => void) | null = null;

export function navigateTo(page: Page, params?: { articleId?: string; categoryId?: string }) {
  if (navigateFn) {
    navigateFn({ page, ...params });
  }
  // Update URL without reloading
  const url = getUrlFromState({ page, ...params });
  window.history.pushState({ page, ...params }, '', url);
}

function getUrlFromState(state: AppState): string {
  switch (state.page) {
    case 'home':
      return '/';
    case 'article':
      return `/article/${state.articleId || ''}`;
    case 'category':
      return state.categoryId ? `/category/${state.categoryId}` : '/category';
    case 'brief':
      return '/brief';
    case 'subscribe':
      return '/subscribe';
    case 'about':
      return '/about';
    default:
      return '/';
  }
}

function getStateFromUrl(): AppState {
  const path = window.location.pathname;
  const match = path.match(/\/article\/(.+)/);
  if (match) {
    return { page: 'article', articleId: match[1] };
  }
  const catMatch = path.match(/\/category\/?(.+)?/);
  if (catMatch) {
    return { page: 'category', categoryId: catMatch[1] };
  }
  if (path === '/brief') return { page: 'brief' };
  if (path === '/subscribe') return { page: 'subscribe' };
  if (path === '/about') return { page: 'about' };
  return { page: 'home' };
}

function App() {
  const [state, setState] = useState<AppState>(getStateFromUrl());

  useEffect(() => {
    navigateFn = setState;
    
    // Handle browser back/forward
    const handlePopState = () => {
      setState(getStateFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    
    return () => {
      navigateFn = null;
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.page, state.articleId, state.categoryId]);

  const renderPage = () => {
    switch (state.page) {
      case 'home':
        return <Home />;
      case 'article':
        return <Article id={state.articleId} />;
      case 'category':
        return <Category id={state.categoryId} />;
      case 'brief':
        return <DailyBrief />;
      case 'subscribe':
        return <Subscribe />;
      case 'about':
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-intel-bg">
      {renderPage()}
    </div>
  );
}

export default App;
