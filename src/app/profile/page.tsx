'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  User, Mail, Shield, Crown, Download, Settings, 
  LogOut, Copy, Check, CheckCircle, Loader2, ExternalLink, MessageCircle 
} from 'lucide-react';

interface UserData {
  id: number;
  username: string;
  email?: string;
  role: string;
  avatarUrl?: string;
  createdAt: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  async function fetchUser() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      } else {
        router.push('/login');
      }
    } catch (error) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Logout failed');
    } finally {
      setLoggingOut(false);
    }
  }

  async function copyUid() {
    if (!user) return;
    await navigator.clipboard.writeText(user.id.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function downloadLauncher() {
    window.location.href = '/api/download/launcher';
  }

  async function downloadClient() {
    window.location.href = '/api/download/client';
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'owner':
        return { label: 'Owner', icon: Crown, className: 'bg-lykas-gold/20 text-lykas-gold border-lykas-gold/30' };
      case 'admin':
        return { label: 'Admin', icon: Shield, className: 'bg-lykas-accent/20 text-lykas-accent border-lykas-accent/30' };
      default:
        return { label: 'User', icon: User, className: 'bg-lykas-border text-lykas-muted' };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-lykas-accent animate-spin" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) return null;

  const roleInfo = getRoleBadge(user.role);
  const RoleIcon = roleInfo.icon;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header */}
          <div className="card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-lykas-accent/10 via-transparent to-lykas-gold/10" />
            <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6 p-2 sm:p-0">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-lykas-accent to-lykas-gold flex items-center justify-center">
                  {user.avatarUrl ? (
                    <img 
                      src={user.avatarUrl} 
                      alt={user.username} 
                      className="w-full h-full rounded-2xl object-cover" 
                    />
                  ) : (
                    <span className="text-lykas-bg font-bold text-4xl">
                      {user.username.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                {user.role === 'owner' && (
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-lykas-gold flex items-center justify-center border-4 border-lykas-card shadow-lg">
                    <Crown className="w-5 h-5 text-lykas-bg" />
                  </div>
                )}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-2 flex-wrap">
                  <h1 className="text-3xl font-bold">{user.username}</h1>
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-medium ${roleInfo.className}`}>
                    <RoleIcon className="w-4 h-4" />
                    {roleInfo.label}
                  </div>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-4 text-lykas-muted text-sm mb-4 flex-wrap">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Shield className="w-4 h-4" />
                    UID: <span className="text-lykas-text font-bold">{user.id}</span>
                  </span>
                  {user.email && (
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </span>
                  )}
                </div>
                <p className="text-lykas-muted text-sm">
                  Зарегистрирован: {new Date(user.createdAt).toLocaleDateString('ru-RU', { 
                    year: 'numeric', month: 'long', day: 'numeric' 
                  })}
                </p>
              </div>
              <button 
                onClick={copyUid}
                className="btn-secondary flex items-center gap-2 px-4 py-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Скопировано!' : 'Копировать UID'}
              </button>
            </div>
          </div>

          {/* Download Section */}
          <div className="grid md:grid-cols-2 gap-6">
            <Link 
              href="/api/download/launcher"
              className="card-hover flex items-center gap-4 p-6 group"
              onClick={(e) => { e.preventDefault(); downloadLauncher(); }}
            >
              <div className="w-14 h-14 rounded-xl bg-lykas-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Download className="w-7 h-7 text-lykas-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Lukas Loader</h3>
                <p className="text-lykas-muted text-sm">Лаунчер для запуска клиента • 52 KB</p>
              </div>
              <ExternalLink className="ml-auto w-5 h-5 text-lykas-muted group-hover:text-lykas-accent transition-colors" />
            </Link>

            <Link 
              href="/api/download/client"
              className="card-hover flex items-center gap-4 p-6 group"
              onClick={(e) => { e.preventDefault(); downloadClient(); }}
            >
              <div className="w-14 h-14 rounded-xl bg-lykas-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <User className="w-7 h-7 text-lykas-gold" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Lykas Visual Client</h3>
                <p className="text-lykas-muted text-sm">Fabric 1.21.4 мод • 14.8 MB</p>
              </div>
              <ExternalLink className="ml-auto w-5 h-5 text-lykas-muted group-hover:text-lykas-accent transition-colors" />
            </Link>
          </div>

          {/* Account Info */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-lykas-accent" />
              Информация об аккаунте
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-lykas-bg border border-lykas-border">
                <p className="text-lykas-muted text-sm mb-1">Никнейм</p>
                <p className="font-medium text-lykas-text">{user.username}</p>
              </div>
              <div className="p-4 rounded-lg bg-lykas-bg border border-lykas-border">
                <p className="text-lykas-muted text-sm mb-1">UID</p>
                <p className="font-mono font-bold text-lykas-text">{user.id}</p>
              </div>
              <div className="p-4 rounded-lg bg-lykas-bg border border-lykas-border">
                <p className="text-lykas-muted text-sm mb-1">Роль</p>
                <p className="font-medium text-lykas-text capitalize">{user.role}</p>
              </div>
              <div className="p-4 rounded-lg bg-lykas-bg border border-lykas-border">
                <p className="text-lykas-muted text-sm mb-1">Email</p>
                <p className="font-medium text-lykas-text">{user.email || 'Не указан'}</p>
              </div>
              <div className="p-4 rounded-lg bg-lykas-bg border border-lykas-border">
                <p className="text-lykas-muted text-sm mb-1">Дата регистрации</p>
                <p className="font-medium text-lykas-text">
                  {new Date(user.createdAt).toLocaleString('ru-RU')}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-lykas-bg border border-lykas-border">
                <p className="text-lykas-muted text-sm mb-1">Статус</p>
                <p className="font-medium text-green-400 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Активен
                </p>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="card border-lykas-gold/30 bg-gradient-to-r from-lykas-gold/5 via-transparent to-transparent">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Crown className="w-5 h-5 text-lykas-gold" />
              Поддержка проекта
            </h2>
            <p className="text-lykas-muted mb-4">
              Lykas Visual — бесплатный проект с открытым исходным кодом. 
              Если хочешь поддержать разработку — пиши в Telegram.
            </p>
            <a 
              href="https://t.me/fallenez13" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2 w-fit"
            >
              <MessageCircle className="w-4 h-4" />
              Написать @fallenez13
            </a>
          </div>

          {/* Logout */}
          <div className="card border-red-500/30">
            <button 
              onClick={handleLogout}
              disabled={loggingOut}
              className="btn-secondary w-full flex items-center justify-center gap-2 text-red-400 border-red-500/30 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4" />
              {loggingOut ? 'Выход...' : 'Выйти из аккаунта'}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}