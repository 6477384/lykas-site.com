import { kv } from '@vercel/kv';

export const KV_KEYS = {
  USERS: 'lykas:users',
  USER_BY_USERNAME: (username: string) => `lykas:user:${username.toLowerCase()}`,
  USER_BY_ID: (id: number) => `lykas:user:id:${id}`,
  UID_COUNTER: 'lykas:uid_counter',
  SESSIONS: 'lykas:sessions',
};

export interface User {
  id: number;
  username: string;
  email?: string;
  passwordHash: string;
  avatarUrl?: string;
  role: 'owner' | 'admin' | 'user';
  createdAt: string;
  lastLoginAt?: string;
}

export interface Session {
  token: string;
  userId: number;
  expiresAt: number;
}

export async function getNextUid(): Promise<number> {
  const current = await kv.get(KV_KEYS.UID_COUNTER);
  const next = (current as number || 227) + 1;
  await kv.set(KV_KEYS.UID_COUNTER, next);
  return next;
}

export async function createUser(data: {
  username: string;
  email?: string;
  passwordHash: string;
  role?: 'owner' | 'admin' | 'user';
}): Promise<User> {
  const uid = data.username.toLowerCase() === 'fallen' || data.username.toLowerCase() === 'fallen' ? 228 : await getNextUid();
  
  const user: User = {
    id: uid,
    username: data.username,
    email: data.email,
    passwordHash: data.passwordHash,
    role: data.role || 'user',
    createdAt: new Date().toISOString(),
  };

  await kv.hset(KV_KEYS.USERS, { [uid.toString()]: JSON.stringify(user) });
  await kv.set(KV_KEYS.USER_BY_USERNAME(data.username), uid.toString());
  await kv.set(KV_KEYS.USER_BY_ID(uid), JSON.stringify(user));
  
  return user;
}

export async function getUserByUsername(username: string): Promise<User | null> {
  const uid = await kv.get(KV_KEYS.USER_BY_USERNAME(username));
  if (!uid) return null;
  const userData = await kv.hget(KV_KEYS.USERS, uid as string);
  return userData ? JSON.parse(userData as string) : null;
}

export async function getUserById(id: number): Promise<User | null> {
  const userData = await kv.get(KV_KEYS.USER_BY_ID(id));
  return userData ? JSON.parse(userData as string) : null;
}

export async function createSession(userId: number): Promise<string> {
  const token = crypto.randomUUID();
  const expiresAt = Date.now() + 30 * 24 * 60 * 60 * 1000; // 30 days
  
  const session: Session = { token, userId, expiresAt };
  await kv.hset(KV_KEYS.SESSIONS, { [token]: JSON.stringify(session) });
  return token;
}

export async function getSession(token: string): Promise<Session | null> {
  const sessionData = await kv.hget(KV_KEYS.SESSIONS, token);
  if (!sessionData) return null;
  
  const session = JSON.parse(sessionData as string) as Session;
  if (session.expiresAt < Date.now()) {
    await kv.hdel(KV_KEYS.SESSIONS, token);
    return null;
  }
  return session;
}

export async function deleteSession(token: string): Promise<void> {
  await kv.hdel(KV_KEYS.SESSIONS, token);
}

export async function updateUser(user: User): Promise<void> {
  await kv.hset(KV_KEYS.USERS, { [user.id.toString()]: JSON.stringify(user) });
  await kv.set(KV_KEYS.USER_BY_ID(user.id), JSON.stringify(user));
}