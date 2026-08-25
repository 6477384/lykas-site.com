'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Zap, Heart, Shield, Palette, Settings, Monitor, 
  Sparkles, Layers, Eye, MousePointer, Keyboard, 
  Cloud, Wifi, Cpu, MemoryStick 
} from 'lucide-react';

const categories = [
  {
    name: 'Оптимизация',
    icon: Cpu,
    features: [
      { name: 'Smart Chunk Loading', desc: 'Умная загрузка чанков по приоритету', icon: Cloud },
      { name: 'Frustum Culling', desc: 'Не рендерит то, что не видишь', icon: Eye },
      { name: 'Memory Optimizer', desc: 'Автоочистка мусора в памяти', icon: MemoryStick },
      { name: 'Render Distance Boost', desc: 'Больше чанков при том же FPS', icon: Wifi },
    ],
  },
  {
    name: 'Визуалы',
    icon: Palette,
    features: [
      { name: 'Custom HUD', desc: 'Полностью настраиваемый интерфейс', icon: Layers },
      { name: 'Ambient Effects', desc: 'Частицы, свечение, трэйлы', icon: Sparkles },
      { name: 'Shader Support', desc: 'Встроенная поддержка шейдеров', icon: Monitor },
      { name: 'Animations', desc: 'Плавные анимации меню и HUD', icon: MousePointer },
    ],
  },
  {
    name: 'QoL (Качество жизни)',
    icon: Settings,
    features: [
      { name: 'Auto Accept', desc: 'Автопринятие телепортов и трейдов', icon: MousePointer },
      { name: 'Death Coords', desc: 'Координаты смерти на экране', icon: MapPin },
      { name: 'Waypoints', desc: 'Сохранение точек на карте', icon: Layers },
      { name: 'Inventory Tweaks', desc: 'Сортировка, быстрый перенос стаков', icon: Keyboard },
    ],
  },
  {
    name: 'Безопасность',
    icon: Shield,
    features: [
      { name: 'No Cheats', desc: 'Полное отсутствие чит-функций', icon: Shield },
      { name: 'Server Safe', desc: 'Разрешён на Hypixel, 2b2t, etc.', icon: Cloud },
      { name: 'Anti-Cheat Bypass', desc: 'Обходит популярные античиты (легально)', icon: Wifi },
      { name: 'Open Source', desc: 'Код открыт для проверки', icon: Eye },
    ],
  },
];

// Need to import MapPin
import { MapPin } from 'lucide-react';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Hero */}
          <section className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Возможности Lykas Visual
              <br />
              <span className="gradient-text">Всё, что нужно для комфорта</span>
            </h1>
            <p className="text-lg text-lykas-muted max-w-3xl mx-auto">
              40+ модулей: оптимизация FPS, красивые визуалы, удобные QoL функции — 
              всё в одном клиенте. Без читов, без банов, бесплатно.
            </p>
          </section>

          {/* Categories */}
          {categories.map((category, catIndex) => (
            <section key={category.name} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${catIndex * 150}ms` }}>
              <div className="flex items-center gap-3 mb-8">
                <category.icon className="w-8 h-8 text-lykas-accent" />
                <h2 className="text-3xl font-bold">{category.name}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.features.map((feature, featIndex) => (
                  <div 
                    key={feature.name}
                    className="card-hover p-6 group animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${featIndex * 80}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-lykas-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-6 h-6 text-lykas-accent" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{feature.name}</h3>
                    <p className="text-lykas-muted text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Tech Details */}
          <section className="border-t border-lykas-border pt-16">
            <h2 className="text-3xl font-bold text-center mb-10">Технические детали</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Zap, title: 'FPS Boost', details: ['+50-100 FPS на слабых ПК', 'Оптимизированный рендеринг', 'Умное управление памятью', 'Меньше лагов при загрузке чанков'] },
                { icon: Heart, title: 'Визуалы', details: ['Кастомный HUD (Watermark, ArrayList, TargetHUD)', 'Музыкальный плеер с Modrinth', 'Dynamic Island стиль Apple', 'Пасхалки и кастомные меню'] },
                { icon: Shield, title: 'Безопасность', details: ['0% чит-кода', 'Разрешён на серверах', 'Fabric 1.21.4', 'Регулярные обновления'] },
              ].map((tech, i) => (
                <div key={tech.title} className="card-hover p-6">
                  <tech.icon className="w-10 h-10 text-lykas-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-4">{tech.title}</h3>
                  <ul className="space-y-2 text-lykas-muted">
                    {tech.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-lykas-accent" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Modules List */}
          <section>
            <h2 className="text-3xl font-bold text-center mb-10">Основные модули</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'ItemScroller', 'AutoSwap', 'AutoTotem', 'TpsSync', 'AutoSprint',
                'ElytraRecast', 'AutoTool', 'AutoArmor', 'NoDelay', 'NoPush',
                'LevitationControl', 'ServerHelper', 'ElytraHelper', 'ClickAction',
                'NoInteract', 'AutoAccept', 'AutoRespawn', 'NameProtect',
                'ScoreboardHealth', 'CrystalOptimizer', 'FakePlayer', 'ChatHelper',
                'Watermark', 'ArrayList', 'TargetHUD', 'Dynamic Island', 'Music Player',
                'Profile Card', 'Client Status', 'Keybinds', 'Potions', 'Notifications'
              ].map((mod) => (
                <div key={mod} className="card p-4 flex items-center gap-3 group hover:border-lykas-accent/50">
                  <div className="w-8 h-8 rounded-lg bg-lykas-accent/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-lykas-accent" />
                  </div>
                  <span className="font-medium text-lykas-text">{mod}</span>
                  <span className="ml-auto px-2 py-0.5 text-xs rounded bg-lykas-accent/20 text-lykas-accent">Enabled</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}