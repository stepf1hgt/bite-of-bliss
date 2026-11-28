import postgres from "postgres";

try {
  process.loadEnvFile();
} catch {
  // .env может отсутствовать
}

const sql = postgres(process.env.DATABASE_URL!, { max: 1 });

const [existed] = await sql`
  SELECT id FROM categories WHERE name = 'Десерты' LIMIT 1
`;

if (!existed) {
  await sql`INSERT INTO categories (name) VALUES ('Десерты')`;
}

const [category] = await sql`
  SELECT id FROM categories WHERE name = 'Десерты' ORDER BY id ASC LIMIT 1
`;

const products = [
  {
    name: "Клубничный Поцелуй",
    description:
      "Воздушный ванильный бисквит, сливочный крем-чиз и прослойка из сочной свежей клубники.",
    base_price: 780,
    is_new: true,
  },
  {
    name: "Клубничная нежность",
    description:
      "Мягкие молочные коржи с лёгким кремом на основе натуральных сливок и спелых ягод.",
    base_price: 560,
    is_new: false,
  },
  {
    name: "Сливочная ягодка",
    description:
      "Рассыпчатая песочная корзинка с заварным ванильным кремом и отборной клубникой.",
    base_price: 350,
    is_new: false,
  },
];

const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM products`;

if (count === 0) {
  for (const product of products) {
    await sql`
      INSERT INTO products (category_id, name, description, base_price, is_new)
      VALUES (
        ${category.id}, ${product.name}, ${product.description},
        ${product.base_price}, ${product.is_new}
      )
    `;
  }
}

const email = process.env.MAIN_ADMIN_EMAIL!;
const password = process.env.MAIN_ADMIN_PASSWORD!;
const { auth } = await import("../src/lib/auth");

const [user] = await sql`SELECT id FROM "user" WHERE email = ${email}`;

if (!user) {
  await auth.api.signUpEmail({
    body: { name: "Администратор", email, password },
  });
}

await sql`UPDATE "user" SET role = 'ADMIN' WHERE email = ${email}`;

console.log("Готово: категория, десерты и администратор созданы.");
await sql.end();
process.exit(0);
