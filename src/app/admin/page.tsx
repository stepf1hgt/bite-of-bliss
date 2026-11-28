"use client";

import { useEffect, useState, FormEvent } from "react";

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({
    category_id: "",
    name: "",
    description: "",
    base_price: "",
    is_new: false,
  });
  const [error, setError] = useState("");

  async function load() {
    const [p, c] = await Promise.all([
      fetch("/api/product").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]);
    setProducts(Array.isArray(p) ? p : []);
    setCategories(Array.isArray(c) ? c : []);
    if (!form.category_id && c?.length) {
      setForm((f) => ({ ...f, category_id: String(c[0].id) }));
    }
  }

  useEffect(() => {
    load();
  }, []);

  function reset() {
    setEditId(null);
    setForm({
      category_id: categories[0] ? String(categories[0].id) : "",
      name: "",
      description: "",
      base_price: "",
      is_new: false,
    });
    setError("");
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch(
      editId ? `/api/product/${editId}` : "/api/product",
      {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          category_id: Number(form.category_id),
          base_price: Number(form.base_price),
        }),
      },
    );
    if (!res.ok) return setError((await res.json()).error || "Ошибка сохранения");
    reset();
    load();
  }

  async function del(id: number) {
    const res = await fetch(`/api/product/${id}`, { method: "DELETE" });
    if (!res.ok) return setError((await res.json()).error || "Ошибка удаления");
    if (editId === id) reset();
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Управление карточками десертов</h1>
      {error && (
        <p className="text-xs bg-red-100 text-red-800 p-3 rounded-xl">
          {error}
        </p>
      )}

      <form
        onSubmit={save}
        className="bg-[#F5E6D8] p-5 rounded-2xl space-y-3 border border-[#B8292F]/15"
      >
        <div className="grid sm:grid-cols-3 gap-3">
          <select
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            required
            className="bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl p-2 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Название"
            required
            className="bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl p-2 text-sm"
          />
          <input
            value={form.base_price}
            onChange={(e) => setForm({ ...form, base_price: e.target.value })}
            type="number"
            placeholder="Цена ₽"
            required
            className="bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl p-2 text-sm"
          />
        </div>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Описание карточки"
          rows={2}
          required
          className="w-full bg-[#FAF4EE] border border-[#B8292F]/25 rounded-xl p-2 text-sm"
        />
        <div className="flex items-center justify-between">
          <label className="text-xs flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.is_new}
              onChange={(e) => setForm({ ...form, is_new: e.target.checked })}
            />{" "}
            Новинка
          </label>
          <div className="flex gap-2">
            {editId && (
              <button
                type="button"
                onClick={reset}
                className="px-4 py-2 rounded-full border border-[#B8292F] text-xs"
              >
                Отмена
              </button>
            )}
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#B8292F] text-white text-xs"
            >
              {editId ? "Сохранить" : "Добавить"}
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-2">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F5E6D8]/60 border border-[#B8292F]/15 text-sm"
          >
            <div>
              <b>{p.name}</b> — {p.base_price} ₽{" "}
              {p.is_new && (
                <span className="text-[10px] bg-[#B8292F] text-white px-2 py-0.5 rounded-full ml-1">
                  Новинка
                </span>
              )}
              <p className="text-xs opacity-75">{p.description}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => {
                  setEditId(p.id);
                  setForm({
                    category_id: String(p.category_id),
                    name: p.name,
                    description: p.description,
                    base_price: String(p.base_price),
                    is_new: p.is_new,
                  });
                }}
                className="px-3 py-1 rounded-full border border-[#B8292F] text-xs"
              >
                Изменить
              </button>
              <button
                onClick={() => del(p.id)}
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
