"use client";

import { useEffect, useState, FormEvent } from "react";

export default function AdminCategoriesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function load() {
    const data = await fetch("/api/categories").then((r) => r.json());
    setItems(Array.isArray(data) ? data : []);
  }

  useEffect(() => {
    load();
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch(
      editId ? `/api/categories/${editId}` : "/api/categories",
      {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      },
    );
    if (!res.ok) return setError((await res.json()).error || "Ошибка");
    setName("");
    setEditId(null);
    load();
  }

  async function del(id: number) {
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (!res.ok) return setError((await res.json()).error || "Ошибка удаления");
    load();
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Категории</h1>
      {error && (
        <p className="text-xs bg-red-100 text-red-800 p-3 rounded-xl">
          {error}
        </p>
      )}

      <form onSubmit={save} className="flex gap-2 bg-[#F5E6D8] p-4 rounded-2xl">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Название категории"
          required
          className="flex-1 bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-full bg-[#B8292F] text-white text-xs"
        >
          {editId ? "Сохранить" : "Добавить"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
            }}
            className="px-3 py-2 rounded-full border border-[#B8292F] text-xs"
          >
            Отмена
          </button>
        )}
      </form>

      <div className="space-y-2">
        {items.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5E6D8]/60 border border-[#B8292F]/15 text-sm"
          >
            <span>
              <b>#{c.id}</b> {c.name}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditId(c.id);
                  setName(c.name);
                }}
                className="px-3 py-1 rounded-full border border-[#B8292F] text-xs"
              >
                Изменить
              </button>
              <button
                onClick={() => del(c.id)}
                className="px-3 py-1 rounded-full bg-red-700 text-white text-xs"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
