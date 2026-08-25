'use node';

export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getTokenFromCookie } from '@/lib/auth';
import { deleteSession } from '@/lib/kv';

export async function POST(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get('cookie');
    const token = getTokenFromCookie(cookieHeader);
    
    if (token) {
      await deleteSession(token);
    }

    const response = NextResponse.json({ success: true });
    response.cookies.delete('lykas_token');
    response.cookies.delete('lykas_jwt');
    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}