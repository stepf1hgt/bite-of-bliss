import { sql } from "@/db";
import { auth } from "@/lib/auth";

type Context = RouteContext<"/api/product/[id]">;

export async function PUT(request: Request, context: Context) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session || session.user.role !== "ADMIN") {
    return Response.json({ error: "Нет доступа" }, { status: 403 });
  }

  const { id } = await context.params;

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
      UPDATE products SET
        category_id = ${Number(body.category_id)},
        name = ${body.name.trim()},
        description = ${body.description.trim()},
        base_price = ${Number(body.base_price)},
        is_new = ${Boolean(body.is_new)}
      WHERE id = ${id}
    `;

    return new Response(null, { status: 204 });
  } catch {
    return Response.json(
      { error: "Не удалось сохранить десерт" },
      { status: 400 },
    );
  }
}

export async function DELETE(request: Request, context: Context) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session || session.user.role !== "ADMIN") {
    return Response.json({ error: "Нет доступа" }, { status: 403 });
  }

  const { id } = await context.params;

  try {
    await sql`DELETE FROM products WHERE id = ${id}`;
    return new Response(null, { status: 204 });
  } catch {
    return Response.json(
      { error: "Не удалось удалить десерт" },
      { status: 400 },
    );
  }
}
