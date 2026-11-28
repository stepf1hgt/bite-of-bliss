export interface FavoriteItem {
  id: number;
  name: string;
  description: string;
  base_price: number;
  image: string;
}

function getKey(email?: string | null) {
  return `bite_of_bliss_fav_${email || "guest"}`;
}

export function getFavorites(email?: string | null): FavoriteItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(getKey(email)) || "[]");
  } catch {
    return [];
  }
}

export function toggleFavorite(
  item: FavoriteItem,
  email?: string | null,
): FavoriteItem[] {
  const list = getFavorites(email);
  const exists = list.some((f) => f.id === item.id);
  const next = exists ? list.filter((f) => f.id !== item.id) : [...list, item];

  localStorage.setItem(getKey(email), JSON.stringify(next));
  window.dispatchEvent(new Event("favorites-updated"));
  return next;
}
