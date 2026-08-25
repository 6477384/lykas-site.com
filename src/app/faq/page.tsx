'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronDown, ChevronUp, Shield, Zap, Heart, Download, MessageCircle, Wrench, Cpu, Globe } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    category: 'Общее',
    icon: Shield,
    questions: [
      {
        q: 'Банят ли за этот клиент?',
        a: 'Нет. В Lykas Visual нет запрещённых функций (kill-aura, ESP, автокриты и т.п.). Клиент включает только визуальные улучшения, оптимизации и QoL — он разрешён на большинстве серверов включая Hypixel, 2b2t и прочие. Но всегда проверяй правила конкретного сервера.',
      },
      {
        q: 'Это бесплатно?',
        a: 'Да, полностью бесплатно. Мы не берём деньги, не показываем рекламу и не майним крипту. Поддержать проект можно доном — за это дадут косметику в игре (в будущем).',
      },
      {
        q: 'Кто разрабатывает клиент?',
        a: 'Lykas Visual разрабатывается командой Lykas Visual Team. Основной разработчик — @fallenez13 (Telegram). Клиент открыт для вклада — PR приветствуются.',
      },
      {
        q: 'Есть ли исходный код?',
        a: 'Да, клиент open source. Репозиторий будет опубликован после стабилизации 1.1.x. Лаунчер тоже будет открыт.',
      },
    ],
  },
  {
    category: 'Техническое',
    icon: Cpu,
    questions: [
      {
        q: 'На каких ПК работает?',
        a: 'Клиент специально оптимизирован для слабых ПК: на многих конфигурациях даёт +50–100 FPS. Минимум: Java 21, 2 ГБ RAM (рекомендуется 4+), Windows 10/11. Linux/macOS — через Prism Launcher или вручную.',
      },
      {
        q: 'Какая версия Minecraft?',
        a: 'Только Fabric 1.21.4. Поддержка других версий планируется через ViaFabric (в разработке).',
      },
      {
        q: 'Нужен ли отдельный лаунчер?',
        a: 'Да, мы предоставляем свой Lukas Loader.exe — он автоматически ставит Fabric, качает клиент, моды (Sodium, ViaFabric, PlasmoVoice) и запускает игру в один клик. Можно ставить и вручную через любой Fabric лаунчер.',
      },
      {
        q: 'Конфликтует ли с другими модами?',
        a: 'Совместим с Sodium, Lithium, Starlight, Iris/Oculus, ViaFabric, PlasmoVoice, WorldEdit, MiniHUD и большинством Fabric модов. Не совместим с OptiFine (используй Iris + Sodium).',
      },
    ],
  },
  {
    category: 'Установка',
    icon: Download,
    questions: [
      {
        q: 'Как установить?',
        a: '1) Зарегистрируйся на сайте. 2) Скачай Lukas Loader.exe. 3) Запусти лаунчер — он сам скачает Fabric, клиент и моды. 4) Нажми "Играть". Готово!',
      },
      {
        q: 'Можно ли установить вручную?',
        a: 'Да. Скачай lykas-visual-1.1.jar, кинь в папку mods своего Fabric 1.21.4 профиля. Также рекомендую добавить Sodium, ViaFabric, PlasmoVoice.',
      },
      {
        q: 'Лаунчер не запускается / ошибка Java',
        a: 'Убедись, что в настройках лаунчера указан правильный путь к java.exe (обычно: C:\\Users\\%USERNAME%\\.tlauncher\\legacy\\Minecraft\\jre\\x64\\bin\\java.exe). Если ошибка остаётся — скинь launch_log.txt в Discord @fallenez13.',
      },
      {
        q: 'Чёрный экран / краш при запуске',
        a: 'Попробуй: обновить драйверы видеокарты, выделить 4+ ГБ RAM в настройках, удалить старые версии клиента из mods, проверить launch_log.txt.',
      },
    ],
  },
  {
    category: 'Функции',
    icon: Zap,
    questions: [
      {
        q: 'Какие модули в клиенте?',
        a: 'ItemScroller, AutoSwap, AutoTotem, TpsSync, AutoSprint, ElytraRecast, AutoTool, AutoArmor, NoDelay, NoPush, LevitationControl, ServerHelper, ElytraHelper, ClickAction, NoInteract, AutoAccept, AutoRespawn, NameProtect, ScoreboardHealth, CrystalOptimizer, FakePlayer, ChatHelper + HUD модули (Watermark, ArrayList, TargetHUD, Dynamic Island, Music Player, Profile Card, Client Status, Keybinds, Potions, Notifications). Читов (Aura, ESP, Speed, Fly) — НЕТ.',
      },
      {
        q: 'Что такое Dynamic Island?',
        a: 'Это капсула вверху экрана (стиль Apple Dynamic Island / Rockstar Games): показывает FPS, пинг, время, сигнал. При наведении — расширяется с аватаркой, UID, сервером. В режиме музыки — обложка трека, прогресс, кнопки ⏮▶⏭, эквалайзер. Музыка грузится с Modrinth.',
      },
      {
        q: 'Как работает пасхалка "любимый овнер"?',
        a: 'В главном меню (когда не в мире) внизу слева появляется виджет: твоя аватарка (если положил фото в assets/avatar/me.png и пересобрал клиент) + пульсирующее сердечко ♥ + надпись "любимый овнер". UID овнера жёстко задан как 228.',
      },
      {
        q: 'Есть ли смена ника в игре?',
        a: 'В разработке (AltManager). Пока можно сменить ник только через лаунчер или перезапуск.',
      },
    ],
  },
  {
    category: 'Поддержка',
    icon: MessageCircle,
    questions: [
      {
        q: 'Где получить помощь?',
        a: 'Discord: https://discord.gg/x6WF3BRbS — там всегда онлайн команда. Telegram: @fallenez13 — для личных вопросов и баг-репортов.',
      },
      {
        q: 'Как сообщить о баге?',
        a: 'В Discord в канале #баг-репорты или в TG @fallenez13. Обязательно приложи: launch_log.txt, версию клиента, что делал перед крашем, скриншот ошибки.',
      },
      {
        q: 'Могу ли я предложить фичу?',
        a: 'Да! В Discord канале #предложения или в TG. Мы читаем всё и часто внедряем идеи сообщества.',
      },
      {
        q: 'Планируется ли платная подписка?',
        a: 'Базовый клиент всегда будет бесплатным. В будущем может появиться опциональная подписка за косметику (мантлы, партиклы, темы HUD, кастомные звуки) — никакого P2W, только визуал.',
      },
    ],
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-12">
          <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Частые вопросы
            </h1>
            <p className="text-lg text-lykas-muted">
              Не нашёл ответ? Заходи на <a href="https://discord.gg/x6WF3BRbS" className="text-lykas-accent hover:underline">Discord</a> — всегда на связи.
            </p>
          </header>

          {faqs.map((cat, catIdx) => (
            <section key={cat.category} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${catIdx * 150}ms` }}>
              <div className="flex items-center gap-3 mb-6">
                <cat.icon className="w-8 h-8 text-lykas-accent" />
                <h2 className="text-2xl font-bold">{cat.category}</h2>
              </div>
              <div className="space-y-3">
                {cat.questions.map((faq, qIdx) => (
                  <details 
                    key={faq.q}
                    className="card group"
                    open={openIndex === catIdx * 100 + qIdx}
                    onToggle={() => setOpenIndex(openIndex === catIdx * 100 + qIdx ? null : catIdx * 100 + qIdx)}
                  >
                    <summary className="flex items-center justify-between cursor-pointer list-none p-1">
                      <span className="font-medium text-lykas-text pr-8">{faq.q}</span>
                      <span className="flex-shrink-0 transition-transform duration-200 group-open:rotate-180">
                        {openIndex === catIdx * 100 + qIdx ? <ChevronUp className="w-5 h-5 text-lykas-muted" /> : <ChevronDown className="w-5 h-5 text-lykas-muted" />}
                      </span>
                    </summary>
                    <div className="pt-2 pb-1 text-lykas-muted leading-relaxed animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}

          {/* CTA */}
          <div className="card border-lykas-gold/30 bg-gradient-to-r from-lykas-gold/5 via-transparent to-transparent text-center py-12">
            <h3 className="text-xl font-semibold mb-2">Остались вопросы?</h3>
            <p className="text-lykas-muted mb-6 max-w-md mx-auto">
              Не нашёл ответ? Напиши нам — ответим за минуты.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://discord.gg/x6WF3BRbS" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Discord поддержка
              </a>
              <a 
                href="https://t.me/fallenez13" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Telegram @fallenez13
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}