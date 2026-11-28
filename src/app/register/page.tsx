"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function register(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const data = new FormData(e.currentTarget);

    try {
      const { error } = await authClient.signUp.email({
        name: String(data.get("name")),
        email: String(data.get("email")),
        password: String(data.get("password")),
      });
      if (error) setError(error.message || "Ошибка регистрации");
      else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("Ошибка соединения");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-[#F5E6D8] border border-[#B8292F]/15 rounded-3xl p-8">
        <Link
          href="/"
          className="text-2xl font-bold block text-center mb-1"
        >
          Bite of Bliss
        </Link>
        <p className="text-xs text-center opacity-75 mb-6">Регистрация</p>

        <form onSubmit={register} className="space-y-3">
          <input
            name="name"
            placeholder="Ваше имя"
            required
            className="w-full bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl px-4 py-2.5 text-sm"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl px-4 py-2.5 text-sm"
          />
          <input
            name="password"
            type="password"
            placeholder="Пароль (от 8 символов)"
            required
            minLength={8}
            className="w-full bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl px-4 py-2.5 text-sm"
          />
          {error && (
            <p className="text-xs text-red-700 bg-red-100 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}
          <button
            disabled={pending}
            type="submit"
            className="w-full bg-[#B8292F] text-[#FAF4EE] font-medium text-sm py-3 rounded-xl"
          >
            {pending ? "Отправка..." : "Зарегистрироваться"}
          </button>
        </form>

        <p className="text-xs text-center mt-5 opacity-80">
          Уже есть аккаунт?{" "}
          <Link href="/login" className="font-semibold underline">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
