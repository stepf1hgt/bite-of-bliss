import { sql } from "@/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const categories = await sql`
    SELECT id, name FROM categories ORDER BY id
  `;

  return Response.json(categories);
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session || session.user.role !== "ADMIN") {
    return Response.json({ error: "Нет доступа" }, { status: 403 });
  }

  try {
    const body = await request.json();

    if (!body.name?.trim()) {
      return Response.json(
        { error: "Укажите название категории" },
        { status: 400 },
      );
    }

    await sql`
      INSERT INTO categories (name) VALUES (${body.name.trim()})
    `;

    return new Response(null, { status: 201 });
  } catch {
    return Response.json(
      { error: "Не удалось добавить категорию" },
      { status: 400 },
    );
  }
}
