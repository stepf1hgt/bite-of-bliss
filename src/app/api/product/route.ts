import { sql } from "@/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const products = await sql`
    SELECT id, category_id, name, description, base_price, is_new
    FROM products
    ORDER BY id
  `;

  return Response.json(products);
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session || session.user.role !== "ADMIN") {
    return Response.json({ error: "Нет доступа" }, { status: 403 });
  }

  try {
    const body = await request.json();

    if (!body.name?.trim() || !body.description?.trim()) {
      return Response.json({ error: "Заполните все поля" }, { status: 400 });
    }

    if (!Number.isInteger(Number(body.base_price))) {
      return Response.json({ error: "Укажите цену" }, { status: 400 });
    }

    if (!Number.isInteger(Number(body.category_id))) {
      return Response.json({ error: "Выберите категорию" }, { status: 400 });
    }

    await sql`
      INSERT INTO products (category_id, name, description, base_price, is_new)
      VALUES (
        ${Number(body.category_id)},
        ${body.name.trim()},
        ${body.description.trim()},
        ${Number(body.base_price)},
        ${Boolean(body.is_new)}
      )
    `;

    return new Response(null, { status: 201 });
  } catch {
    return Response.json(
      { error: "Не удалось добавить десерт" },
      { status: 400 },
    );
  }
}
