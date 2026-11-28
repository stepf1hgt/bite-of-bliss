import { sql } from "@/db";
import { auth } from "@/lib/auth";

type Context = RouteContext<"/api/categories/[id]">;

export async function PUT(request: Request, context: Context) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session || session.user.role !== "ADMIN") {
    return Response.json({ error: "Нет доступа" }, { status: 403 });
  }

  const { id } = await context.params;

  try {
    const body = await request.json();

    if (!body.name?.trim()) {
      return Response.json(
        { error: "Укажите название категории" },
        { status: 400 },
      );
    }

    await sql`
      UPDATE categories SET name = ${body.name.trim()} WHERE id = ${id}
    `;

    return new Response(null, { status: 204 });
  } catch {
    return Response.json(
      { error: "Не удалось сохранить категорию" },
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
    await sql`DELETE FROM categories WHERE id = ${id}`;
    return new Response(null, { status: 204 });
  } catch {
    return Response.json(
      { error: "Не удалось удалить категорию (в ней есть десерты)" },
      { status: 400 },
    );
  }
}
