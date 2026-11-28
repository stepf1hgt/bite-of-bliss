"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Header } from "@/components/Header";
import { authClient } from "@/lib/auth-client";
import { getFavorites, toggleFavorite } from "@/lib/favorites";

interface Product {
  id: number;
  name: string;
  description: string;
  base_price: number;
  is_new: boolean;
}

const DEFAULT_IMAGES = ["/cake1.png", "/cake2.png", "/cake3.png"];

export default function HomePage() {
  const { data: session } = authClient.useSession();
  const [products, setProducts] = useState<Product[]>([]);
  const [favIds, setFavIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/product")
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const syncFavs = () =>
      setFavIds(getFavorites(session?.user.email).map((f) => f.id));
    syncFavs();
    window.addEventListener("favorites-updated", syncFavs);
    return () => window.removeEventListener("favorites-updated", syncFavs);
  }, [session?.user.email]);

  function handleToggleFav(item: Product, imgSrc: string) {
    const updated = toggleFavorite(
      {
        id: item.id,
        name: item.name,
        description: item.description,
        base_price: item.base_price,
        image: imgSrc,
      },
      session?.user.email,
    );
    setFavIds(updated.map((f) => f.id));
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="bg-[#F5E6D8] py-14 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <span className="inline-block text-xs font-semibold uppercase px-3 py-1 rounded-full bg-[#B8292F]/10 mb-3">
            Новинка сезона
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            «Клубничный поцелуй»
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed opacity-85 mb-6">
            Нежный ванильный бисквит, воздушный сливочный крем и кусочки спелой
            клубники в каждом кусочке.
          </p>
          <img
            src="/hero-cake.png"
            alt="Клубничный поцелуй"
            className="w-52 h-52 object-contain mx-auto"
          />
          <h1 className="text-5xl sm:text-6xl font-bold mt-4">Bite of Bliss</h1>
        </div>
      </section>

      <div className="bg-[#B8292F] text-[#FAF4EE] py-2.5 text-center text-xs font-medium">
        Bite of Bliss • Свежая выпечка каждый день • Натуральные сливки и ягоды
      </div>

      <main id="desserts" className="max-w-4xl w-full mx-auto py-14 px-6 flex-1">
        <div className="flex items-baseline justify-between mb-10 border-b border-[#B8292F]/15 pb-4">
          <h2 className="text-3xl font-bold">Десерты</h2>
          <Link href="/profile" className="text-xs font-medium underline">
            Избранное ({favIds.length}) →
          </Link>
        </div>

        {loading ? (
          <p className="text-sm opacity-70">Загрузка десертов...</p>
        ) : (
          <div className="space-y-8">
            {products.map((item, index) => {
              const imgSrc = DEFAULT_IMAGES[index % DEFAULT_IMAGES.length];
              const isFav = favIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className={`flex flex-col sm:flex-row items-center gap-8 p-6 rounded-3xl bg-[#F5E6D8]/60 border border-[#B8292F]/15 ${
                    index % 2 !== 0 ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full sm:w-1/2 flex justify-center">
                    <img
                      src={imgSrc}
                      alt={item.name}
                      className="w-48 h-48 object-contain"
                    />
                  </div>

                  <div className="w-full sm:w-1/2 space-y-2.5 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <span className="text-sm font-bold opacity-60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.is_new && (
                        <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#B8292F] text-[#FAF4EE]">
                          Новинка
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-bold">{item.name}</h3>
                    <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                      {item.description}
                    </p>

                    <div className="pt-3 flex items-center justify-center sm:justify-start gap-4">
                      <span className="text-xl font-bold">
                        {item.base_price} ₽
                      </span>
                      <button
                        onClick={() => handleToggleFav(item, imgSrc)}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border transition ${
                          isFav
                            ? "bg-[#B8292F] text-[#FAF4EE] border-[#B8292F]"
                            : "bg-[#FAF4EE] text-[#B8292F] border-[#B8292F]/30 hover:border-[#B8292F]"
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${isFav ? "fill-current" : ""}`}
                        />
                        <span>
                          {isFav ? "В избранном" : "В избранное"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <section
        id="about"
        className="py-16 px-6 bg-[#FAF4EE] border-t border-[#B8292F]/15"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="/cafe.png"
            alt="Интерьер Bite of Bliss"
            className="w-full h-72 object-cover rounded-2xl shadow-sm"
          />
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">О нас</h2>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              Bite of Bliss — это маленькая сладкая история, которая началась с
              мечты дарить людям моменты чистого счастья через вкус. Мы создаём
              пирожные, которые не просто радуют вкусовые рецепторы, но и
              пробуждают эмоции.
            </p>
          </div>
        </div>
      </section>

      <footer
        id="contacts"
        className="bg-[#B8292F] text-[#FAF4EE] py-10 px-6 text-xs sm:text-sm"
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-start gap-8">
          <p className="max-w-md leading-relaxed opacity-90">
            Наша миссия — напоминать, что даже в самый обычный день можно найти
            место для маленького чуда.
          </p>
          <nav className="flex flex-col gap-2 font-medium">
            <Link href="#desserts" className="underline">
              Десерты
            </Link>
            <Link href="#about" className="underline">
              О нас
            </Link>
            <Link href="#contacts" className="underline">
              Контакты
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
