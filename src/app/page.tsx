'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Zap, Heart, Shield, Download, ArrowRight, 
  CheckCircle, XCircle, MessageCircle, Users, 
  Monitor, Palette, Settings, Sparkles, Box 
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Оптимизация FPS',
    desc: 'Выключение лишнего рендера, умные алгоритмы погрузки чанков и современные оптимизации — играй на слабых ПК.',
    stat: '+100 FPS',
  },
  {
    icon: Heart,
    title: 'Красивые визуалы',
    desc: 'Кастомный HUD, эффекты амбиента, шейдеры, анимации и стильные меню. Всё настраивается под тебя.',
    stat: '40+ модулей',
  },
  {
    icon: Shield,
    title: 'Безопасность',
    desc: 'Никаких kill-aura и запрещённых модификаций. Клиент разрешён на большинстве серверов — играй честно.',
    stat: 'Честная игра',
  },
  {
    icon: Palette,
    title: 'Кастомные меню',
    desc: 'Свой главный экран, стильные панели, темы, анимации интерфейса — выделяйся из толпы.',
    stat: 'Полная кастомизация',
  },
  {
    icon: Settings,
    title: 'QoL функции',
    desc: 'Умный инвентарь, автопринятие, координаты смерти, waypoints — комфорт в каждой детали.',
    stat: 'Удобство',
  },
  {
    icon: Sparkles,
    title: 'Гибкие настройки',
    desc: 'Каждый модуль настраивается отдельно: цвета, размеры, бинды, шрифты и сохранение конфигов.',
    stat: 'Детально',
  },
];

const upcoming = [
  { icon: Monitor, title: 'AltManager', desc: 'Управление аккаунтами прямо из игры, быстрый вход и переключение', status: 'soon' },
  { icon: Palette, title: 'ItemScroller', desc: 'Быстрый скролл предметов в инвентаре и сундуках, массовый перенос стаков', status: 'dev' },
  { icon: Settings, title: 'ViaFabric', desc: 'Поддержка старых протоколов и переключение версий без перезапуска', status: 'soon' },
  { icon: Users, title: 'Смена ника в игре', desc: 'Быстрое переключение никнеймов без перезапуска клиента', status: 'dev' },
  { icon: MessageCircle, title: 'Discord RPC', desc: 'Красивый Discord-статус с сервером, никнеймом и временем игры', status: 'dev' },
];

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-lykas-accent/10 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lykas-card/80 border border-lykas-border backdrop-blur mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="w-2 h-2 rounded-full bg-lykas-gold animate-pulse" />
              <span className="text-sm font-medium text-lykas-text">Версия 1.1.0 — уже доступна</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
              Новый уровень игры
              <br />
              <span className="gradient-text">визуалы + FPS + комфорт</span>
            </h1>

            <p className="text-lg sm:text-xl text-lykas-muted max-w-3xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              Lykas Visual — современный клиент для Minecraft 1.21.4 (Fabric). 
              Мощный FPS-буст до +100 кадров, красивые шейдеры и визуальные эффекты, 
              удобные QoL-функции. Бесплатно, без читов, с уважением к серверам.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
              <Link href="/register" className="btn-primary px-8 py-3 text-lg gap-2">
                <Download className="w-5 h-5" />
                Скачать бесплатно
              </Link>
              <Link href="/features" className="btn-secondary px-8 py-3 text-lg">
                Смотреть фичи
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
              <div className="flex items-center gap-2 text-lykas-muted">
                <Zap className="w-5 h-5 text-lykas-gold" />
                <span className="font-medium text-lykas-text">+100 FPS</span>
                <span className="text-lykas-border mx-1">|</span>
              </div>
              <div className="flex items-center gap-2 text-lykas-muted">
                <Heart className="w-5 h-5 text-lykas-accent" />
                <span className="font-medium text-lykas-text">40+ модулей</span>
                <span className="text-lykas-border mx-1">|</span>
              </div>
              <div className="flex items-center gap-2 text-lykas-muted">
                <Box className="w-5 h-5 text-lykas-gold" />
                <span className="font-medium text-lykas-text">Fabric 1.21.4</span>
                <span className="text-lykas-border mx-1">|</span>
              </div>
              <div className="flex items-center gap-2 text-lykas-muted">
                <Shield className="w-5 h-5 text-lykas-accent" />
                <span className="font-medium text-lykas-text">100% бесплатно</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <ArrowRight className="w-6 h-6 text-lykas-muted/50 rotate-90" />
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-12 border-y border-lykas-border bg-lykas-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="p-4">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">100+</div>
                <div className="text-lykas-muted text-sm">FPS буст</div>
              </div>
              <div className="p-4">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">40+</div>
                <div className="text-lykas-muted text-sm">Модулей и функций</div>
              </div>
              <div className="p-4">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">1.21.4</div>
                <div className="text-lykas-muted text-sm">Актуальная версия</div>
              </div>
              <div className="p-4">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">100%</div>
                <div className="text-lykas-muted text-sm">Бесплатно</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Всё для комфортной игры</h2>
              <p className="text-lg text-lykas-muted max-w-2xl mx-auto">
                Оптимизации, красивые визуалы и полезные мелочи — без банов и без читов.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="card-hover group animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-lykas-accent/20 to-lykas-gold/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-lykas-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-lykas-muted mb-4">{feature.desc}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="px-2 py-1 bg-lykas-accent/20 text-lykas-accent rounded-full font-medium">
                      {feature.stat}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Features */}
        <section id="upcoming" className="py-24 bg-lykas-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Новые фичи в разработке</h2>
              <p className="text-lg text-lykas-muted max-w-2xl mx-auto">
                Мы активно развиваем клиент. Вот что уже готовится к релизу:
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcoming.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="card-hover animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-lykas-accent/20 to-lykas-gold/20 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-lykas-accent" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{feature.title}</h3>
                        <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                          feature.status === 'soon' 
                            ? 'bg-lykas-gold/20 text-lykas-gold' 
                            : 'bg-lykas-accent/20 text-lykas-accent'
                        }`}>
                          {feature.status === 'soon' ? 'Скоро' : 'В разработке'}
                        </span>
                      </div>
                      <p className="text-lykas-muted text-sm">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A1A22 0%, #0D0D11 100%)' }}>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-lykas-accent/20 via-transparent to-transparent" />
              <div className="relative max-w-3xl mx-auto text-center py-12">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Готов начать?</h2>
                <p className="text-lg text-lykas-muted mb-8">
                  Скачай Lykas Visual прямо сейчас и почувствуй разницу. 
                  Установка за 30 секунд — просто кинь в mods и играй.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/register" className="btn-primary px-8 py-3 text-lg gap-2">
                    <Download className="w-5 h-5" />
                    Скачать сейчас
                  </Link>
                  <a 
                    href="https://discord.gg/x6WF3BRbS" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-secondary px-8 py-3 text-lg gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Discord сообщество
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}