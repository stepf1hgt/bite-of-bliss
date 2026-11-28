import fs from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

try {
  process.loadEnvFile();
} catch {
  
}

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error(
    "DATABASE_URL не задан. Скопируйте .env.example в .env и укажите строку подключения.",
  );
  process.exit(1);
}

const sql = postgres(connectionString, { max: 1, onnotice: () => {} });
const migrationsDir = path.join(process.cwd(), "migrations");

await sql`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    filename TEXT PRIMARY KEY,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

const applied = new Set(
  (await sql`SELECT filename FROM schema_migrations`).map(
    (row) => row.filename,
  ),
);

const files = (await fs.readdir(migrationsDir))
  .filter((file) => file.endsWith(".up.sql"))
  .sort();

let count = 0;

for (const file of files) {
  if (applied.has(file)) {
    console.log(`— уже применена: ${file}`);
    continue;
  }

  const content = await fs.readFile(path.join(migrationsDir, file), "utf8");

  await sql.begin(async (tx) => {
    await tx.unsafe(content);
    await tx`INSERT INTO schema_migrations (filename) VALUES (${file})`;
  });

  console.log(`+ применена: ${file}`);
  count += 1;
}

await sql.end();
console.log(
  count === 0
    ? "База данных уже актуальна."
    : `Готово: применено миграций — ${count}.`,
);
