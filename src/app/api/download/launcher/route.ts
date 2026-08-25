'use node';

export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getTokenFromCookie, verifyToken } from '@/lib/auth';
import { getUserById } from '@/lib/kv';

export async function GET(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get('cookie');
    const token = getTokenFromCookie(cookieHeader);
    
    if (!token) {
      return NextResponse.json({ error: 'Требуется авторизация' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Недействительный токен' }, { status: 401 });
    }

    const user = await getUserById(decoded.userId);
    if (!user) {
      return NextResponse.json({ error: 'Пользователь не найден' }, { status: 404 });
    }

    const launcherPath = process.env.LAUNCHER_FILE_PATH || 'public/downloads/Lukas Loader.exe';
    
    // In production, serve from Vercel Blob or CDN
    // For now, redirect to a hosted URL
    const downloadUrl = process.env.LAUNCHER_DOWNLOAD_URL || 'https://easysend.co/d/11863';
    
    return NextResponse.redirect(downloadUrl);
  } catch (error) {
    console.error('Launcher download error:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}