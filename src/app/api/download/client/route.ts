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

    const downloadUrl = process.env.CLIENT_DOWNLOAD_URL || 'https://easysend.co/d/11864';
    
    return NextResponse.redirect(downloadUrl);
  } catch (error) {
    console.error('Client download error:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}