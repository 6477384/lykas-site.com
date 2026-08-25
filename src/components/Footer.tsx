import Link from 'next/link';
import { MessageCircle, Send, Heart, Shield, Zap, Box } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-lykas-border bg-lykas-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lykas-accent to-lykas-gold flex items-center justify-center">
                <span className="text-lykas-bg font-bold text-xl">Л</span>
              </div>
              <span className="font-bold text-2xl gradient-text">Lykas Visual</span>
            </Link>
            <p className="text-lykas-muted text-base mb-6 max-w-md">
              Современный Fabric клиент для Minecraft 1.21.4 с лучшей оптимизацией FPS, 
              красивыми визуалами и удобными QoL функциями. Бесплатно и без читов.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://discord.gg/x6WF3BRbS" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lykas-muted hover:text-lykas-accent transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Discord
              </a>
              <a 
                href="https://t.me/fallenez13" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lykas-muted hover:text-lykas-accent transition-colors"
              >
                <Send className="w-5 h-5" />
                Telegram
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lykas-text mb-4">Навигация</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-lykas-muted hover:text-lykas-text transition-colors">Главная</Link>
              <Link href="/download" className="text-lykas-muted hover:text-lykas-text transition-colors">Скачать</Link>
              <Link href="/features" className="text-lykas-muted hover:text-lykas-text transition-colors">Возможности</Link>
              <Link href="/news" className="text-lykas-muted hover:text-lykas-text transition-colors">Новости</Link>
              <Link href="/faq" className="text-lykas-muted hover:text-lykas-text transition-colors">FAQ</Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-lykas-text mb-4">Особенности</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 text-lykas-muted">
                <Zap className="w-4 h-4 text-lykas-accent" />
                <span>+100 FPS на слабых ПК</span>
              </li>
              <li className="flex items-center gap-2 text-lykas-muted">
                <Heart className="w-4 h-4 text-lykas-gold" />
                <span>Кастомные визуалы и HUD</span>
              </li>
              <li className="flex items-center gap-2 text-lykas-muted">
                <Shield className="w-4 h-4 text-lykas-accent" />
                <span>Без читов — безопасно</span>
              </li>
              <li className="flex items-center gap-2 text-lykas-muted">
                <Box className="w-4 h-4 text-lykas-gold" />
                <span>Fabric 1.21.4</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-lykas-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-lykas-muted text-sm">
            © {currentYear} Lykas Visual. Не аффилировано с Mojang или Microsoft.
          </p>
          <p className="text-lykas-muted text-sm">
            Minecraft — товарный знак Mojang Studios. Lykas Visual — честный клиент.
          </p>
        </div>
      </div>
    </footer>
  );
}