import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/");

  return (
    <div className="min-h-screen bg-[#FAF4EE] text-[#B8292F]">
      <header className="bg-[#F5E6D8] border-b border-[#B8292F]/20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/admin" className="text-lg font-bold mr-2">
            Bite of Bliss • Админка
          </Link>
          <Link href="/admin" className="px-3 py-1 rounded-full bg-[#FAF4EE]">
            Десерты
          </Link>
          <Link
            href="/admin/categories"
            className="px-3 py-1 rounded-full bg-[#FAF4EE]"
          >
            Категории
          </Link>
        </div>
        <Link href="/" className="text-xs underline">
          ← На сайт
        </Link>
      </header>
      <main className="max-w-4xl mx-auto p-6">{children}</main>
    </div>
  );
}
