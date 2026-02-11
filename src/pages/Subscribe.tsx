import { useState } from 'react';
import { navigateTo } from '@/App';
import { Mail, Check, ArrowLeft, Sparkles, Bell, Zap, Shield } from 'lucide-react';
import { Navbar } from '@/components/custom/Navbar';
import { SearchModal } from '@/components/custom/SearchModal';

export function Subscribe() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [preferences, setPreferences] = useState({
    daily: true,
    weekly: false,
    breaking: true,
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  const benefits = [
    {
      icon: Zap,
      title: '每日精选',
      description: '每天早上 8 点，精选最重要的 AI 进展',
    },
    {
      icon: Bell,
      title: '突发更新',
      description: '重大发布第一时间推送通知',
    },
    {
      icon: Shield,
      title: '无垃圾邮件',
      description: '只发送有价值的内容，随时可取消',
    },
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

      {/* Main Content */}
      <main className="py-8 bg-intel-bg">
        <div className="container-intel">
          <div className="max-w-2xl mx-auto">
            {subscribed ? (
              // Success State
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-intel-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-intel-accent" />
                </div>
                <h1 className="text-3xl font-bold text-intel-text mb-4">
                  订阅成功！
                </h1>
                <p className="text-intel-text-secondary mb-8">
                  感谢您的订阅。我们已向 <span className="text-intel-accent">{email}</span> 发送确认邮件，
                  请查收并点击确认链接完成订阅。
                </p>
                <div className="flex items-center justify-center gap-4">
                  <button 
                    onClick={() => navigateTo('home')}
                    className="btn-primary"
                  >
                    返回首页
                  </button>
                  <button 
                    onClick={() => navigateTo('brief')}
                    className="btn-secondary"
                  >
                    查看今日简报
                  </button>
                </div>
              </div>
            ) : (
              // Subscribe Form
              <>
                {/* Header */}
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-intel-accent/10 border border-intel-accent/30 mb-6">
                    <Sparkles className="w-4 h-4 text-intel-accent" />
                    <span className="text-sm text-intel-accent font-medium">订阅简报</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-intel-text mb-4">
                    获取每日 AI 情报
                  </h1>
                  <p className="text-intel-text-secondary">
                    加入 5,000+ 订阅者，每天早上获取最重要的 AI 进展
                  </p>
                </div>

                {/* Benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="p-4 rounded-lg bg-intel-bg-secondary border border-intel-border text-center"
                    >
                      <div className="w-10 h-10 rounded-full bg-intel-accent/10 flex items-center justify-center mx-auto mb-3">
                        <benefit.icon className="w-5 h-5 text-intel-accent" />
                      </div>
                      <h3 className="text-sm font-semibold text-intel-text mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-xs text-intel-text-secondary">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Form */}
                <div className="intel-card p-8">
                  <form onSubmit={handleSubscribe}>
                    {/* Email */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-intel-text mb-2">
                        邮箱地址
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-intel-text-tertiary" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          required
                          className="input-intel w-full pl-12"
                        />
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="mb-8">
                      <label className="block text-sm font-medium text-intel-text mb-3">
                        订阅偏好
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.daily}
                            onChange={(e) =>
                              setPreferences({ ...preferences, daily: e.target.checked })
                            }
                            className="w-4 h-4 rounded border-intel-border bg-intel-bg-secondary text-intel-accent focus:ring-intel-accent"
                          />
                          <span className="text-sm text-intel-text-secondary">
                            每日简报（每天早上 8 点）
                          </span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.weekly}
                            onChange={(e) =>
                              setPreferences({ ...preferences, weekly: e.target.checked })
                            }
                            className="w-4 h-4 rounded border-intel-border bg-intel-bg-secondary text-intel-accent focus:ring-intel-accent"
                          />
                          <span className="text-sm text-intel-text-secondary">
                            每周精选（每周一发送）
                          </span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.breaking}
                            onChange={(e) =>
                              setPreferences({ ...preferences, breaking: e.target.checked })
                            }
                            className="w-4 h-4 rounded border-intel-border bg-intel-bg-secondary text-intel-accent focus:ring-intel-accent"
                          />
                          <span className="text-sm text-intel-text-secondary">
                            突发更新（重大发布时通知）
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Submit */}
                    <button type="submit" className="btn-primary w-full">
                      立即订阅
                    </button>
                  </form>

                  <p className="text-xs text-intel-text-tertiary text-center mt-4">
                    订阅即表示您同意我们的
                    <button 
                      onClick={() => navigateTo('home')}
                      className="text-intel-accent hover:underline"
                    >
                      隐私政策
                    </button>
                    和
                    <button 
                      onClick={() => navigateTo('home')}
                      className="text-intel-accent hover:underline"
                    >
                      使用条款
                    </button>
                  </p>
                </div>

                {/* Testimonials */}
                <div className="mt-12">
                  <h2 className="text-lg font-semibold text-intel-text text-center mb-6">
                    订阅者反馈
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        quote: '每天早上的必读内容，帮我快速了解 AI 领域的最新动态。',
                        author: '张明',
                        role: 'AI 研究员',
                      },
                      {
                        quote: '内容精炼，没有废话，节省了我大量筛选信息的时间。',
                        author: '李华',
                        role: '全栈开发者',
                      },
                    ].map((testimonial) => (
                      <div
                        key={testimonial.author}
                        className="p-4 rounded-lg bg-intel-bg-secondary border border-intel-border"
                      >
                        <p className="text-sm text-intel-text-secondary mb-3">
                          "{testimonial.quote}"
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-intel-accent/20 flex items-center justify-center">
                            <span className="text-xs font-medium text-intel-accent">
                              {testimonial.author[0]}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-intel-text">
                              {testimonial.author}
                            </div>
                            <div className="text-xs text-intel-text-tertiary">
                              {testimonial.role}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-intel-bg border-t border-intel-border py-8 mt-12">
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
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
