import pg from "pg";
import { readFile } from "node:fs/promises";
import { PostgresRepository } from "./repository";
import { apiServer } from "./app";
if (!process.env.DATABASE_URL)
  throw new Error(
    "DATABASE_URL is required for the account API. See .env.example.",
  );
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  connectionTimeoutMillis: 5000,
});
await pool.query(
  await readFile(
    new URL("../migrations/001_initial.sql", import.meta.url),
    "utf8",
  ),
);
const server = apiServer(new PostgresRepository(pool), {
  origin: process.env.APP_ORIGIN ?? "http://127.0.0.1:4178",
  secureCookies: process.env.NODE_ENV === "production",
});
const port = Number(process.env.PORT ?? 3018);
server.listen(port, "127.0.0.1", () =>
  console.log(`Craftman account API: http://127.0.0.1:${port}`),
);
process.on("SIGTERM", () => server.close(() => void pool.end()));
