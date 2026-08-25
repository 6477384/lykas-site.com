'use node';

export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { hashPassword } from '@/lib/auth';
import { createUser, getUserByUsername, getNextUid } from '@/lib/kv';

export async function POST(request: NextRequest) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Никнейм и пароль обязательны' }, { status: 400 });
    }

    if (username.length < 3 || username.length > 16) {
      return NextResponse.json({ error: 'Никнейм должен быть от 3 до 16 символов' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Пароль должен быть минимум 6 символов' }, { status: 400 });
    }

    const existingUser = await getUserByUsername(username);
    if (existingUser) {
      return NextResponse.json({ error: 'Этот никнейм уже занят' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    
    // Owner gets UID 228
    const isOwner = username.toLowerCase() === 'fallen';
    
    const user = await createUser({
      username,
      email,
      passwordHash,
      role: isOwner ? 'owner' : 'user',
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}