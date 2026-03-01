import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  // ① URLからGoogleがくれた「認可コード」を取り出す
  const code = req.nextUrl.searchParams.get('code');

  if (!code) {
    return NextResponse.json({ error: '認可コードがありません' }, { status: 400 });
  }

  // ② 認可コードをGoogleに投げて、本物の「トークン」に交換する
  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI!,
      grant_type: 'authorization_code',
    }),
  });

  const tokens = await tokenRes.json();

  if (!tokenRes.ok) {
    console.error('トークン交換に失敗したわ:', tokens);
    return NextResponse.json({ error: 'トークン交換失敗' }, { status: 500 });
  }

  // ③ zatuさんのAPI（バックエンド）にトークンを送り、DynamoDBに保存する
  const userId = "aotaishi04"; // 青野くんのID [cite: 2025-12-23]
  const expiresAt = Math.floor(Date.now() / 1000) + tokens.expires_in; // 秒単位の数値

  const backendRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: userId,
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token,
      token_type: tokens.token_type,
      scope: tokens.scope,
      expires_at: expiresAt,
      updated_at: new Date().toISOString() // 2026-02-28T12:00:00Z形式
    }),
  });

  if (!backendRes.ok) {
    console.error('DynamoDBへの保存に失敗:', await backendRes.text());
  }

  // 最後にトップページ（/）に無理やり戻す！
  return NextResponse.redirect(new URL('/', req.url));
}