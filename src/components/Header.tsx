"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, User } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getFavorites } from "@/lib/favorites";

export function Header() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const updateCount = () =>
      setFavCount(getFavorites(session?.user.email).length);
    updateCount();
    window.addEventListener("favorites-updated", updateCount);
    return () => window.removeEventListener("favorites-updated", updateCount);
  }, [session?.user.email]);

  async function logout() {
    await authClient.signOut();
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 bg-[#FAF4EE]/95 backdrop-blur border-b border-[#B8292F]/15">
      <div className="max-w-5xl mx-auto px-6 h-16 grid grid-cols-3 items-center">
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#B8292F]/80">
          <Link href="/#desserts" className="hover:text-[#B8292F]">
            Десерты
          </Link>
          <Link href="/#about" className="hover:text-[#B8292F]">
            О нас
          </Link>
          <Link href="/#contacts" className="hover:text-[#B8292F]">
            Контакты
          </Link>
        </nav>

        <div className="md:hidden" />

        <div className="flex justify-center">
          <Link href="/" className="text-2xl font-bold text-[#B8292F]">
            Bite of Bliss
          </Link>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          {session?.user &&
            (session.user as { role?: string }).role === "ADMIN" && (
              <Link
                href="/admin"
                className="hidden sm:inline-block bg-[#B8292F] text-[#FAF4EE] text-xs font-medium px-3 py-1.5 rounded-full"
              >
                Админка
              </Link>
            )}

          {isPending ? (
            <span className="text-xs opacity-50">...</span>
          ) : session ? (
            <div className="flex items-center gap-1.5 bg-[#F5E6D8] border border-[#B8292F]/20 pl-3 pr-1.5 py-1 rounded-full">
              <Link
                href="/profile"
                className="flex items-center gap-1.5 text-xs font-medium hover:underline"
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[85px] truncate">
                  {session.user.name}
                </span>
              </Link>
              <button
                onClick={logout}
                title="Выйти"
                className="p-1 rounded-full hover:bg-[#B8292F] hover:text-white transition"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-medium">
              <Link href="/login" className="px-2 py-1 hover:underline">
                Войти
              </Link>
              <Link
                href="/register"
                className="bg-[#B8292F] text-[#FAF4EE] px-3.5 py-1.5 rounded-full"
              >
                Регистрация
              </Link>
            </div>
          )}

          <Link
            href="/profile"
            title="Избранное"
            className="relative p-2 rounded-full bg-[#F5E6D8] border border-[#B8292F]/20 hover:bg-[#B8292F] hover:text-white transition"
          >
            <Heart className="w-4 h-4" />
            {favCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#B8292F] text-[#FAF4EE] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {favCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
