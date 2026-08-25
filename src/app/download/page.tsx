'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Download, CheckCircle, AlertCircle, Loader2, 
  Monitor, Box, Shield, Zap, Heart, Settings,
  ArrowRight, ExternalLink, ChevronRight
} from 'lucide-react';

const steps: Array<{
  number: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  action: 'launcher' | 'client' | null;
}> = [
  {
    number: '01',
    title: 'Скачай лаунчер',
    desc: 'Скачай `Lukas Loader.exe` — наш лаунчер запускает игру в один клик.',
    icon: Monitor,
    action: 'launcher',
  },
  {
    number: '02',
    title: 'Кинь клиент в mods',
    desc: 'Скачай `lykas-visual-1.1.jar` и кинь его в папку `mods` своего Fabric.',
    icon: Box,
    action: 'client',
  },
  {
    number: '03',
    title: 'Играй',
    desc: 'Запусти лаунчер — и добро пожаловать в красивый Minecraft. Всё готово!',
    icon: CheckCircle,
    action: null,
  },
];

const requirements = [
  { icon: Shield, title: 'Java 21', desc: 'Требуется Java 21 (входит в лаунчер)' },
  { icon: Zap, title: '2+ ГБ RAM', desc: 'Рекомендуется 4+ ГБ для комфортной игры' },
  { icon: Heart, title: 'Fabric 1.21.4', desc: 'Клиент работает только на Fabric 1.21.4' },
  { icon: Settings, title: 'Windows 10/11', desc: 'Полная поддержка Windows 10 и 11' },
];

export default function DownloadPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: number; username: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await res.json();
      if (data.user) setUser(data.user);
    } catch {}
    finally { setLoading(false); }
  }

  async function handleDownload(type: 'launcher' | 'client') {
    if (!user) {
      router.push(`/login?redirect=/download`);
      return;
    }
    setDownloading(type);
    try {
      window.location.href = `/api/download/${type}`;
    } finally {
      setTimeout(() => setDownloading(null), 2000);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero */}
          <section className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lykas-card/80 border border-lykas-border backdrop-blur mb-6 animate-in fade-in">
              <span className="w-2 h-2 rounded-full bg-lykas-gold animate-pulse" />
              <span className="text-sm font-medium text-lykas-text">Версия 1.1.0 — актуальная</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              Скачать Lykas Visual
              <br />
              <span className="gradient-text">1.21.4 Fabric Client</span>
            </h1>
            <p className="text-lg text-lykas-muted max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
              Полностью бесплатно, без вирусов и рекламы. Быстрая установка в 3 шага.
            </p>
          </section>

          {/* Auth Notice */}
          {!user && !loading && (
            <div className="card border-lykas-gold/30 bg-lykas-gold/5 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-lykas-gold flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-lykas-gold mb-1">Требуется авторизация</h3>
                  <p className="text-lykas-muted text-sm mb-3">
                    Для скачивания файлов нужно войти в аккаунт. Это бесплатно и занимает минуту.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href="/login?redirect=/download" className="btn-primary text-center">
                      <Download className="w-4 h-4" />
                      Войти и скачать
                    </Link>
                    <Link href="/register" className="btn-secondary text-center">
                      Зарегистрироваться
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Steps */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Как установить</h2>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div 
                  key={step.action || step.number}
                  className="card-hover flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 relative animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-lykas-accent/20 to-lykas-gold/20 flex items-center justify-center">
                    <span className="text-2xl font-bold gradient-text">{step.number}</span>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex items-center gap-3 mb-2">
                      <step.icon className="w-6 h-6 text-lykas-accent" />
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-lykas-muted">{step.desc}</p>
                  </div>
                  {step.action && user && (
                    <button
                      onClick={() => handleDownload(step.action as 'launcher' | 'client')}
                      disabled={downloading === step.action}
                      className="btn-primary flex-shrink-0 whitespace-nowrap"
                    >
                      {downloading === step.action ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Скачивание...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          Скачать
                        </>
                      )}
                    </button>
                  )}
                  {step.action && !user && (
                    <button
                      onClick={() => router.push(`/login?redirect=/download`)}
                      className="btn-secondary flex-shrink-0 whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      Нужен вход
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Direct Download Buttons */}
          {user && (
            <section className="grid md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
              <Link
                href="/api/download/launcher"
                className="card-hover flex items-center gap-4 p-6 group"
                onClick={(e) => { e.preventDefault(); handleDownload('launcher'); }}
              >
                <div className="w-16 h-16 rounded-xl bg-lykas-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Download className="w-8 h-8 text-lykas-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">Lukas Loader.exe</h3>
                  <p className="text-lykas-muted text-sm">Лаунчер • 52 KB • Windows</p>
                </div>
                {downloading === 'launcher' ? (
                  <Loader2 className="w-6 h-6 text-lykas-accent animate-spin" />
                ) : (
                  <ArrowRight className="w-6 h-6 text-lykas-muted group-hover:text-lykas-accent transition-colors" />
                )}
              </Link>

              <Link
                href="/api/download/client"
                className="card-hover flex items-center gap-4 p-6 group"
                onClick={(e) => { e.preventDefault(); handleDownload('client'); }}
              >
                <div className="w-16 h-16 rounded-xl bg-lykas-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Box className="w-8 h-8 text-lykas-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">lykas-visual-1.1.jar</h3>
                  <p className="text-lykas-muted text-sm">Клиент 1.21.4 • Fabric • 14.8 MB</p>
                </div>
                {downloading === 'client' ? (
                  <Loader2 className="w-6 h-6 text-lykas-gold animate-spin" />
                ) : (
                  <ArrowRight className="w-6 h-6 text-lykas-muted group-hover:text-lykas-gold transition-colors" />
                )}
              </Link>
            </section>
          )}

          {/* Requirements */}
          <section className="border-t border-lykas-border pt-12">
            <h2 className="text-2xl font-bold text-center mb-8">Системные требования</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {requirements.map((req, index) => (
                <div 
                  key={req.title}
                  className="card-hover text-center p-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-lykas-accent/20 flex items-center justify-center mx-auto mb-4">
                    <req.icon className="w-6 h-6 text-lykas-accent" />
                  </div>
                  <h3 className="font-semibold mb-1">{req.title}</h3>
                  <p className="text-lykas-muted text-sm">{req.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-2xl font-bold text-center mb-8">Частые вопросы</h2>
            <div className="space-y-4 max-w-2xl mx-auto">
              {[
                { q: 'Банят ли за этот клиент?', a: 'Нет. В Lykas Visual нет запрещённых функций (kill-aura, ESP и т.п.). Только визуальные улучшения, оптимизации и QoL — он разрешён на большинстве серверов.' },
                { q: 'На каких ПК работает?', a: 'Клиент оптимизирован для слабых ПК: на многих конфигурациях даёт +50–100 FPS. Нужен Java 21 и 2+ ГБ оперативной памяти.' },
                { q: 'Как установить?', a: '1) Скачай Lukas Loader.exe и lykas-visual-1.1.jar. 2) Кинь клиент в папку mods. 3) Запусти лаунчер — и играй!' },
                { q: 'Это бесплатно?', a: 'Да, полностью бесплатно. Мы не берём деньги и не показываем рекламу.' },
                { q: 'Когда выйдут AltManager и ItemScroller?', a: 'Эти функции уже в активной разработке и появятся в ближайших обновлениях. Следи за Discord.' },
              ].map((faq, i) => (
                <details key={i} className="card group">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="font-medium">{faq.q}</span>
                    <ChevronRight className="w-5 h-5 text-lykas-muted group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-lykas-muted mt-3">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center pt-8">
            <div className="card relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A1A22 0%, #0D0D11 100%)' }}>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-lykas-accent/20 via-transparent to-transparent" />
              <div className="relative py-12 px-6">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">Готов к игре?</h2>
                <p className="text-lykas-muted mb-6 max-w-md mx-auto">
                  Ты на шаге от лучшего Minecraft опыта. Скачай, установи и наслаждайся.
                </p>
                {user ? (
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={() => handleDownload('launcher')} className="btn-primary px-8 py-3 gap-2" disabled={downloading === 'launcher'}>
                      <Download className="w-5 h-5" />
                      {downloading === 'launcher' ? 'Скачивание...' : 'Скачать лаунчер'}
                    </button>
                    <button onClick={() => handleDownload('client')} className="btn-secondary px-8 py-3 gap-2" disabled={downloading === 'client'}>
                      <Download className="w-5 h-5" />
                      {downloading === 'client' ? 'Скачивание...' : 'Скачать клиент'}
                    </button>
                  </div>
                ) : (
                  <Link href="/register" className="btn-primary px-8 py-3 text-lg gap-2 inline-flex">
                    <Download className="w-5 h-5" />
                    Создать аккаунт и скачать
                  </Link>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}