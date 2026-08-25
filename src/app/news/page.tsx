'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, Tag, ArrowRight, Sparkles, Bug, Rocket, Wrench } from 'lucide-react';
import Link from 'next/link';

const news = [
  {
    date: '25 августа 2026',
    tag: 'Релиз',
    tagColor: 'bg-lykas-gold/20 text-lykas-gold border-lykas-gold/30',
    title: 'Lykas Visual 1.1.0 — большой релиз',
    excerpt: 'Полностью переработан HUD: новая ватермарка в стиле RyazenVisual, современный TargetHUD с анимациями, Dynamic Island с музыкальным плеером, профиль с UID и пасхалкой "любимый овнер". Лаунчер исправлен — теперь корректно запускает Minecraft.',
    features: [
      'Ватермарка: чёрная капсула radius 12, логотип "Л" в цвете #96B4FF',
      'TargetHUD: blur-фон, анимированные HP/absorption, скин головы, броня сверху',
      'Dynamic Island: музыка с Modrinth, прогресс, кнопки ⏮▶⏭, эквалайзер',
      'ArrayList: Nightix-стиль, тёмные пиллы + тема-линия слева',
      'Пасхалка в главном меню: аватар + пульсирующее ♥ + "любимый овнер"',
      'Лаунчер: фикс двойного java.exe, логи stdout/stderr в launch_log.txt',
    ],
  },
  {
    date: '17 августа 2026',
    tag: 'Релиз',
    tagColor: 'bg-lykas-gold/20 text-lykas-gold border-lykas-gold/30',
    title: 'Lykas Visual 1.0.0 — первый публичный релиз',
    excerpt: 'Запуск клиента: оптимизация (+100 FPS), кастомные визуалы, анимации атак и многое другое. Бесплатно для всех!',
    features: [
      'Базовый HUD: Watermark, ArrayList, TargetHUD',
      'Модули: ItemScroller, AutoSwap, AutoTotem, AutoSprint и др.',
      'Кастомное главное меню с таксой',
      'Discord RPC интеграция',
    ],
  },
  {
    date: 'Скоро',
    tag: 'В разработке',
    tagColor: 'bg-lykas-accent/20 text-lykas-accent border-lykas-accent/30',
    title: 'AltManager и ItemScroller',
    excerpt: 'Управление аккаунтами прямо из игры, быстрый вход и переключение — скоро. Быстрый скролл предметов в инвентаре и сундуках, массовый перенос стаков.',
    features: [
      'AltManager: добавление/удаление/переключение аккаунтов в игре',
      'ItemScroller: скролл колесиком, Shift+клик для стаков',
      'Быстрая сортировка инвентаря',
    ],
  },
  {
    date: 'Скоро',
    tag: 'В разработке',
    tagColor: 'bg-lykas-accent/20 text-lykas-accent border-lykas-accent/30',
    title: 'ViaFabric + смена версий',
    excerpt: 'Поддержка старых протоколов и переключение версий без перезапуска. Заходи на любые серверы!',
    features: [
      'ViaFabric: 1.21.4 → 1.8.9 протоколы',
      'Смена версии в лаунчере',
      'QuickPlay для быстрого входа на серверы',
    ],
  },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-12">
          <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Новости и обновления
            </h1>
            <p className="text-lg text-lykas-muted">
              Всё, что происходит с Lykas Visual — здесь.
            </p>
          </header>

          <div className="space-y-8">
            {news.map((item, index) => (
              <article key={item.title} className="card-hover animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                  <time className="text-lykas-muted text-sm whitespace-nowrap">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    {item.date}
                  </time>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${item.tagColor}`}>
                    {item.tag}
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-3">{item.title}</h2>
                <p className="text-lykas-muted mb-4">{item.excerpt}</p>
                
                {item.features && item.features.length > 0 && (
                  <ul className="space-y-2 ml-4 border-l-2 border-lykas-border pl-4">
                    {item.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-lykas-muted text-sm relative">
                        <span className="w-1.5 h-1.5 rounded-full bg-lykas-accent mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {item.date !== 'Скоро' && (
                  <Link href="/download" className="inline-flex items-center gap-2 mt-6 text-lykas-accent hover:underline font-medium">
                    Скачать сейчас
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </article>
            ))}
          </div>

          {/* Subscribe */}
          <div className="card border-lykas-gold/30 bg-gradient-to-r from-lykas-gold/5 via-transparent to-transparent text-center py-12">
            <h3 className="text-xl font-semibold mb-2">Не упусти обновление</h3>
            <p className="text-lykas-muted mb-6 max-w-md mx-auto">
              Подпишись на Discord — там первыми узнают о релизах, скинах и пасхалках.
            </p>
            <a 
              href="https://discord.gg/x6WF3BRbS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Discord канал
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}