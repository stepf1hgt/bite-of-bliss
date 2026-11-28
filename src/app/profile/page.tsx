"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Trash2, User } from "lucide-react";
import { Header } from "@/components/Header";
import { authClient } from "@/lib/auth-client";
import { FavoriteItem, getFavorites, toggleFavorite } from "@/lib/favorites";

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    setFavorites(getFavorites(session?.user.email));
  }, [session?.user.email]);

  function handleRemove(item: FavoriteItem) {
    setFavorites(toggleFavorite(item, session?.user.email));
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="max-w-4xl w-full mx-auto py-12 px-6 flex-1 space-y-10">
        <section className="p-6 rounded-3xl bg-[#F5E6D8] border border-[#B8292F]/15 flex items-center justify-between gap-4">
          {isPending ? (
            <p className="text-sm opacity-70">Загрузка...</p>
          ) : session ? (
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B8292F] text-[#FAF4EE] flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">
                  {session.user.name}{" "}
                  <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#B8292F]/15 ml-1">
                    {(session.user as { role?: string }).role || "USER"}
                  </span>
                </h1>
                <p className="text-xs opacity-75">{session.user.email}</p>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="text-lg font-bold">Гостевой режим</h1>
              <Link href="/login" className="text-xs underline">
                Войти в аккаунт
              </Link>
            </div>
          )}
          <Link href="/#desserts" className="text-xs underline">
            ← В меню
          </Link>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Heart className="w-5 h-5 fill-[#B8292F]" />
            <span>Избранные десерты ({favorites.length})</span>
          </h2>

          {favorites.length === 0 ? (
            <p className="text-sm opacity-75">Список избранного пока пуст.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-3xl bg-[#F5E6D8]/70 border border-[#B8292F]/15 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-contain"
                    />
                    <div>
                      <h3 className="font-bold text-base">{item.name}</h3>
                      <p className="text-xs opacity-75 line-clamp-2 my-1">
                        {item.description}
                      </p>
                      <p className="font-bold text-sm">
                        {item.base_price} ₽
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemove(item)}
                    className="p-2 rounded-full bg-[#FAF4EE] hover:bg-red-700 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
