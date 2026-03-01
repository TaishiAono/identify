// app/app/page.tsx
import Image from "next/image";
import { LoginButton } from "../components/LoginButton";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center gap-12 py-32 px-16 bg-white shadow-xl rounded-2xl dark:bg-zinc-900 text-center">
        
        {/* ロゴ */}
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={24}
          priority
        />

        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            Mokomoku Calendar
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Google カレンダーと連携して、スマートに予定を管理しよう。
          </p>
        </div>

        {/* 認証の入り口：Step 2-1 */}
        <div className="flex flex-col items-center gap-4 w-full">
          <LoginButton />
          <p className="text-xs text-zinc-500">
            ※ 認証には Google アカウントが必要です。
          </p>
        </div>

      </main>
    </div>
  );
}