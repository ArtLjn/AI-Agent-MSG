import { useState } from 'react';
import { navigateTo } from '@/App';
import { ArrowLeft, Zap, Github, Twitter, Mail, Target, Eye, Heart } from 'lucide-react';
import { Navbar } from '@/components/custom/Navbar';
import { SearchModal } from '@/components/custom/SearchModal';

export function About() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const values = [
    {
      icon: Target,
      title: '精准筛选',
      description: '从海量信息中筛选出真正重要的 AI 进展，节省您的宝贵时间。',
    },
    {
      icon: Eye,
      title: '客观中立',
      description: '保持技术中立，不偏向任何公司或产品，只关注技术本身。',
    },
    {
      icon: Heart,
      title: '开发者优先',
      description: '为开发者、工程师和研究者设计，内容专业、深入、实用。',
    },
  ];

  const stats = [
    { value: '5000+', label: '订阅者' },
    { value: '200+', label: '情报条目' },
    { value: '7', label: '分类领域' },
    { value: '99%', label: '满意度' },
  ];

  return (
    <div className="min-h-screen bg-intel-bg">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Header */}
      <header className="pt-24 pb-8 bg-intel-bg">
        <div className="container-intel">
          <button
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 text-sm text-intel-text-secondary hover:text-intel-accent transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-12 bg-intel-bg relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-intel-accent/5 rounded-full blur-[150px]" />
        </div>

        <div className="container-intel relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="relative">
                <Zap className="w-12 h-12 text-intel-accent" />
                <div className="absolute inset-0 bg-intel-accent/30 blur-xl rounded-full" />
              </div>
              <span className="text-3xl font-bold text-intel-text">AI Intel</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-intel-text mb-6">
              追踪人工智能的进化
            </h1>

            <p className="text-lg text-intel-text-secondary mb-8">
              AI Intel 是一个专注于追踪全球人工智能技术进展的情报平台。
              我们为开发者、工程师和 AI 研究爱好者提供每日精选的 AI 技术动态，
              帮助您快速了解这个快速发展的领域。
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-intel-accent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-intel-text-tertiary">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-intel-bg-secondary">
        <div className="container-intel">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-intel-text text-center mb-4">
              我们的使命
            </h2>
            <p className="text-intel-text-secondary text-center mb-12">
              在 AI 技术飞速发展的今天，信息过载成为每个技术人的困扰。
              我们的使命是帮助您高效获取有价值的 AI 情报，让您专注于真正重要的事情。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="p-6 rounded-xl bg-intel-bg border border-intel-border text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-intel-accent/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-intel-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-intel-text mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-intel-text-secondary">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-intel-bg">
        <div className="container-intel">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-intel-text mb-6">
              我们提供什么
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-intel-accent/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-intel-accent">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-intel-text mb-2">
                    每日情报流
                  </h3>
                  <p className="text-intel-text-secondary">
                    每天精选全球最重要的 AI 技术进展，按时间排序，让您快速了解 AI 能力的变化。
                    每条情报包含标题、摘要、影响标签、来源和阅读时间。
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-intel-accent/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-intel-accent">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-intel-text mb-2">
                    深度文章
                  </h3>
                  <p className="text-intel-text-secondary">
                    针对重要的技术发布，我们提供深度分析文章，包括技术细节、性能对比、
                    使用示例和社区反响，帮助您全面理解新技术。
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-intel-accent/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-intel-accent">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-intel-text mb-2">
                    每日简报
                  </h3>
                  <p className="text-intel-text-secondary">
                    每天早上 8 点，将最重要的 5 条 AI 更新发送到您的收件箱。
                    简报格式清晰，适合快速浏览和决策参考。
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-intel-accent/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-intel-accent">4</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-intel-text mb-2">
                    分类浏览
                  </h3>
                  <p className="text-intel-text-secondary">
                    按 LLM、视频 AI、机器人、智能体、开源、硬件等分类浏览，
                    快速找到您关心的领域内容。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-intel-bg-secondary">
        <div className="container-intel">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-intel-text text-center mb-4">
              技术栈
            </h2>
            <p className="text-intel-text-secondary text-center mb-8">
              我们使用现代化的技术栈构建，确保网站的性能和用户体验
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {[
                'React',
                'TypeScript',
                'Tailwind CSS',
                'Vite',
                'shadcn/ui',
                'Lucide Icons',
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-intel-bg border border-intel-border text-sm text-intel-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-intel-bg">
        <div className="container-intel">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-intel-text mb-4">
              联系我们
            </h2>
            <p className="text-intel-text-secondary mb-8">
              有任何建议或反馈？欢迎与我们联系
            </p>

            <div className="flex items-center justify-center gap-4">
              <a
                href="mailto:hello@aiintel.io"
                className="p-3 rounded-lg bg-intel-bg-secondary text-intel-text-secondary hover:text-intel-accent hover:bg-intel-accent/10 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/aiintel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-intel-bg-secondary text-intel-text-secondary hover:text-intel-accent hover:bg-intel-accent/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/aiintel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-intel-bg-secondary text-intel-text-secondary hover:text-intel-accent hover:bg-intel-accent/10 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-intel-bg relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-intel-accent/5 rounded-full blur-[120px]" />
        </div>

        <div className="container-intel relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-intel-text mb-4">
              开始追踪 AI 进展
            </h2>
            <p className="text-intel-text-secondary mb-8">
              加入我们的订阅者社区，每天获取最重要的 AI 情报
            </p>
            <div className="flex items-center justify-center gap-4">
              <button 
                onClick={() => navigateTo('subscribe')}
                className="btn-primary"
              >
                立即订阅
              </button>
              <button 
                onClick={() => navigateTo('home')}
                className="btn-secondary"
              >
                浏览首页
              </button>
            </div>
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
                onClick={() => navigateTo('brief')}
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                简报
              </button>
              <button 
                onClick={() => navigateTo('subscribe')}
                className="text-sm text-intel-text-secondary hover:text-intel-accent"
              >
                订阅
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
