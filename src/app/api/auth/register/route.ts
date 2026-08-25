import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export const dynamic = 'force-dynamic';

export async function GET() {
  const env = {
    KV_REST_API_URL: !!process.env.KV_REST_API_URL,
    KV_REST_API_TOKEN: !!process.env.KV_REST_API_TOKEN,
    UPSTASH_REDIS_REST_URL: !!process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: !!process.env.UPSTASH_REDIS_REST_TOKEN,
    REDIS_URL: !!process.env.REDIS_URL,
    JWT_SECRET: !!process.env.JWT_SECRET,
  };

  const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;

  let kvTest: string;
  try {
    if (!kvUrl) {
      kvTest = 'FAIL: нет URL переменной — база не подключена к проекту';
    } else {
      await kv.set('lykas:health', 'ok', { ex: 60 });
      const val = await kv.get('lykas:health');
      kvTest = val === 'ok' ? 'OK: база работает!' : `FAIL: записалось '${val}'`;
    }
  } catch (e: any) {
    kvTest = 'FAIL: ' + (e?.message || String(e)).slice(0, 200);
  }

  return NextResponse.json({
    status: kvTest.startsWith('OK') ? 'healthy' : 'broken',
    env,
    kvTest,
    hint: kvUrl
      ? null
      : 'Иди в Vercel → Storage → твоя база Redis → убедись что она подключена (Connected) к проекту lykas-site-com, потом Redeploy',
  });
}
