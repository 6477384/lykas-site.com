# Lykas Visual — Official Website

Современный сайт для клиента Lykas Visual (Minecraft 1.21.4 Fabric) с регистрацией, UID системой, скачиванием файлов и поддержкой.

## 🚀 Стек

- **Next.js 14** (App Router, Server Components)
- **TypeScript** + **Tailwind CSS**
- **NextAuth.js** (custom credentials + JWT)
- **Vercel KV** (Redis) — база пользователей и сессий
- **bcryptjs** — хеширование паролей
- **jsonwebtoken** — JWT токены
- **lucide-react** — иконки

## ✨ Функции

- 🔐 **Регистрация/Вход** — credentials + JWT в httpOnly cookies
- 🆔 **UID система** — Owner получает 228, остальные инкремент
- 👑 **Роли** — Owner / Admin / User с бейджами
- 📥 **Скачивание** — лаунчер (.exe) и клиент (.jar) только для авторизованных
- 👤 **Профиль** — UID, ник, роль, email, дата регистрации, копирование UID
- 💬 **Поддержка** — кнопки Discord + Telegram @fallenez13
- 📱 **Адаптивный UI** — тёмная тема, glassmorphism, анимации

## 📁 Структура

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts    # Регистрация
│   │   │   ├── login/route.ts       # Вход
│   │   │   ├── me/route.ts          # Текущий пользователь
│   │   │   └── logout/route.ts      # Выход
│   │   └── download/
│   │       ├── launcher/route.ts    # Скачать лаунчер
│   │       └── client/route.ts      # Скачать клиент
│   ├── register/page.tsx            # Страница регистрации
│   ├── login/page.tsx               # Страница входа
│   ├── profile/page.tsx             # Профиль пользователя
│   ├── download/page.tsx            # Страница скачивания
│   ├── features/page.tsx            # Возможности клиента
│   ├── news/page.tsx                # Новости
│   ├── faq/page.tsx                 # FAQ
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Главная
├── components/
│   ├── Navbar.tsx                   # Навигация + user dropdown
│   └── Footer.tsx                   # Подвал
├── lib/
│   ├── auth.ts                      # bcrypt + JWT helpers
│   └── kv.ts                        # Vercel KV operations
├── middleware.ts                    # Auth protection
└── styles/globals.css               # Tailwind + custom styles
```

## 🛠 Локальный запуск

```bash
# 1. Установить зависимости
npm install --legacy-peer-deps

# 2. Создать .env.local из примера
cp .env.example .env.local
# Заполнить JWT_SECRET (openssl rand -base64 32)

# 3. Запустить dev сервер
npm run dev
# Открыть http://localhost:3000
```

## ☁️ Деплой на Vercel

1. **Push в GitHub** (репозиторий должен быть публичным или подключён к Vercel)

2. **Vercel → Add Project → Import**

3. **Environment Variables** (в Settings → Environment Variables):
   ```
   JWT_SECRET=твой_секрет_32_байта_base64
   LAUNCHER_DOWNLOAD_URL=https://твой-хостинг/Lukas Loader.exe
   CLIENT_DOWNLOAD_URL=https://твой-хостинг/lykas-visual-1.1.jar
   NEXT_PUBLIC_SITE_URL=https://lykas-site.vercel.app
   ```

4. **Vercel KV Integration**:
   - Settings → Integrations → Vercel KV → Add
   - Создаст `KV_REST_API_URL`, `KV_REST_API_TOKEN` автоматически

5. **Deploy** — готово!

## 🔧 Команды

```bash
npm run dev          # Dev сервер
npm run build        # Production build
npm run start        # Production сервер
npm run lint         # ESLint
```

## 📋 API Endpoints

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/register` | Регистрация (username, email?, password) |
| POST | `/api/auth/login` | Вход (username, password) → cookies |
| GET | `/api/auth/me` | Текущий пользователь |
| POST | `/api/auth/logout` | Выход → clear cookies |
| GET | `/api/download/launcher` | Скачать лаунчер (auth required) |
| GET | `/api/download/client` | Скачать клиент (auth required) |

## 🎨 Дизайн-система

```css
/* Цвета (Tailwind) */
--lykas-bg: #0D0D11
--lykas-card: #141418
--lykas-border: #222228
--lykas-text: #EAEAEF
--lykas-muted: #888899
--lykas-accent: #96B4FF  (Owner/Primary)
--lykas-gold: #FFD100    (Owner badge)
```

## 🔐 Безопасность

- Пароли: bcrypt (cost 12)
- JWT: HS256, 30 дней, httpOnly + Secure + SameSite=Lax cookies
- Middleware защищает `/profile`, `/download`
- Rate limiting: добавить через Vercel Edge Config или Upstash

## 📦 Файлы для скачивания

Положи файлы в `public/downloads/` или используй внешний хостинг:
- `Lukas Loader.exe` — лаунчер (~52 KB)
- `lykas-visual-1.1.jar` — клиент (~14.8 MB)

В `.env` укажи `LAUNCHER_DOWNLOAD_URL` и `CLIENT_DOWNLOAD_URL`.

## 👑 Owner UID

Первый зарегистрированный пользователь с ником `fallen` получает **UID 228** и роль `owner`. Жёстко задано в `kv.ts`.

## 📝 Лицензия

MIT — свободное использование, модификация, распространение.

---

**Lykas Visual Team** — 2024-2026  
Не аффилировано с Mojang или Microsoft. Minecraft — товарный знак Mojang Studios.