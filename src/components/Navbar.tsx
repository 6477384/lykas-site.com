'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User, LogOut, Download, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';

interface UserData {
  id: number;
  username: string;
  role: string;
  avatarUrl?: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  async function fetchUser() {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) setUser(data.user);
    } catch (e) {
      console.error('Failed to fetch user');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setDropdownOpen(false);
      window.location.href = '/';
    } catch (e) {
      console.error('Logout failed');
    }
  }

  const navLinks = [
    { href: '/', label: 'Главная' },
    { href: '/download', label: 'Скачать' },
    { href: '/features', label: 'Возможности' },
    { href: '/news', label: 'Новости' },
  ];

  if (loading) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-lykas-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-lykas-accent to-lykas-gold flex items-center justify-center">
                <span className="text-lykas-bg font-bold text-lg">Л</span>
              </div>
              <span className="font-bold text-xl gradient-text">Lykas Visual</span>
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-lykas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-lykas-accent to-lykas-gold flex items-center justify-center">
              <span className="text-lykas-bg font-bold text-lg">Л</span>
            </div>
            <span className="font-bold text-xl gradient-text hidden sm:block">Lykas Visual</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-lykas-accent'
                    : 'text-lykas-muted hover:text-lykas-text'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-lykas-border transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-lykas-accent to-lykas-gold flex items-center justify-center">
                    <span className="text-lykas-bg font-bold text-sm">
                      {user.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-lykas-text">{user.username}</span>
                  <span className={`px-1.5 py-0.5 text-xs rounded-full font-medium ${
                    user.role === 'owner' ? 'bg-lykas-gold/20 text-lykas-gold' :
                    user.role === 'admin' ? 'bg-lykas-accent/20 text-lykas-accent' :
                    'bg-lykas-border text-lykas-muted'
                  }`}>
                    {user.role === 'owner' ? 'Owner' : user.role === 'admin' ? 'Admin' : 'User'}
                  </span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 card-hover rounded-lg shadow-lg py-1 animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-4 py-2 border-b border-lykas-border">
                      <p className="text-xs text-lykas-muted">UID: <span className="text-lykas-text font-mono">{user.id}</span></p>
                    </div>
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-lykas-text hover:bg-lykas-border" onClick={() => setDropdownOpen(false)}>
                      <User className="w-4 h-4" />
                      Профиль
                    </Link>
                    <Link href="/download" className="flex items-center gap-2 px-4 py-2 text-sm text-lykas-text hover:bg-lykas-border" onClick={() => setDropdownOpen(false)}>
                      <Download className="w-4 h-4" />
                      Скачать
                    </Link>
                    <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2 text-sm text-lykas-text hover:bg-lykas-border">
                      <LogOut className="w-4 h-4" />
                      Выйти
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="btn-secondary text-sm">
                  Войти
                </Link>
                <Link href="/register" className="btn-primary text-sm">
                  Регистрация
                </Link>
              </div>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-lykas-border transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-lykas-border animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-lykas-accent/20 text-lykas-accent'
                      : 'text-lykas-muted hover:text-lykas-text hover:bg-lykas-border'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-lykas-border flex flex-col gap-2">
                {user ? (
                  <>
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-lykas-text hover:bg-lykas-border" onClick={() => setMobileMenuOpen(false)}>
                      <User className="w-4 h-4" />
                      Профиль (UID: {user.id})
                    </Link>
                    <Link href="/download" className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-lykas-text hover:bg-lykas-border" onClick={() => setMobileMenuOpen(false)}>
                      <Download className="w-4 h-4" />
                      Скачать
                    </Link>
                    <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-lykas-text hover:bg-lykas-border w-full text-left">
                      <LogOut className="w-4 h-4" />
                      Выйти
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="btn-secondary text-center" onClick={() => setMobileMenuOpen(false)}>Войти</Link>
                    <Link href="/register" className="btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>Регистрация</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}