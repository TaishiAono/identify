// lib/google-auth.ts

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';

export function getGoogleAuthURL(): string {
  const params = new URLSearchParams({
    client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
    redirect_uri: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI!,
    response_type: 'code',
    scope: 'https://www.googleapis.com/auth/calendar.events',
    access_type: 'offline',   // リフレッシュトークン取得に必須
    prompt: 'consent',        // 毎回同意画面を出して確実にトークンを更新する
  });

  return `${GOOGLE_AUTH_URL}?${params.toString()}`;
}