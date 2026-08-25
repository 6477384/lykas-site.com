'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Lock, User, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'Никнейм обязателен';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Минимум 3 символа';
    } else if (formData.username.length > 16) {
      newErrors.username = 'Максимум 16 символов';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = 'Только буквы, цифры и _';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Неверный формат email';
    }

    if (!formData.password) {
      newErrors.password = 'Пароль обязателен';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Минимум 6 символов';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username.trim(),
          email: formData.email.trim() || undefined,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setGeneralError(data.error || 'Ошибка регистрации');
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push('/login?registered=true'), 2000);
    } catch (error) {
      setGeneralError('Ошибка сети. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <div className="max-w-md w-full card text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-lykas-gold/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-lykas-gold" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Регистрация успешна!</h1>
            <p className="text-lykas-muted mb-6">Перенаправляем на вход...</p>
            <Loader2 className="w-8 h-8 mx-auto text-lykas-accent animate-spin" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full card animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lykas-accent to-lykas-gold flex items-center justify-center">
                <span className="text-lykas-bg font-bold text-xl">Л</span>
              </div>
              <span className="font-bold text-2xl gradient-text">Lykas Visual</span>
            </Link>
            <h1 className="text-2xl font-bold mb-2">Создать аккаунт</h1>
            <p className="text-lykas-muted">Присоединяйся к сообществу Lykas Visual</p>
          </div>

          {generalError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 mb-6 animate-in shake" role="alert">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{generalError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-lykas-text mb-1.5">
                Никнейм
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-lykas-muted" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.username ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  placeholder="fallen"
                  disabled={loading}
                />
              </div>
              {errors.username && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.username}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-lykas-text mb-1.5">
                Email (необязательно)
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-lykas-muted" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.email ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  placeholder="you@example.com"
                  disabled={loading}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-lykas-text mb-1.5">
                Пароль
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-lykas-muted" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.password ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  placeholder="••••••••"
                  disabled={loading}
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-lykas-text mb-1.5">
                Подтвердите пароль
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-lykas-muted" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`input-field pl-10 ${errors.confirmPassword ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  placeholder="••••••••"
                  disabled={loading}
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-lg gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Регистрация...
                </>
              ) : (
                <>
                  <User className="w-5 h-5" />
                  Создать аккаунт
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-lykas-muted text-sm">
            Уже есть аккаунт?{' '}
            <Link href="/login" className="text-lykas-accent hover:underline font-medium">
              Войти
            </Link>
          </p>

          <div className="mt-6 p-4 rounded-lg bg-lykas-bg border border-lykas-border">
            <h4 className="font-medium text-sm text-lykas-text mb-2 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-lykas-gold" />
              Что даёт аккаунт:
            </h4>
            <ul className="text-sm text-lykas-muted space-y-1">
              <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-lykas-accent" /> Уникальный UID (228 для овнера)</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-lykas-accent" /> Скачивание лаунчера и клиента</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-lykas-accent" /> Профиль с историей и аватаркой</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-lykas-accent" /> Доступ к будущим фичам (AltManager, подписка)</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}