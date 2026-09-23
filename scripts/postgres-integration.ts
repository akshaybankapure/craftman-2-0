import { execFileSync } from "node:child_process";
import { randomUUID, randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import pg from "pg";
import { PostgresRepository } from "../apps/api/src/repository";
import { emptyProject, createLayout } from "@craftman/core";
const name = `craftman-verify-${randomUUID().slice(0, 8)}`,
  password = randomBytes(24).toString("hex");
let pool: pg.Pool | undefined;
const docker = (args: string[]) =>
  execFileSync("docker", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
try {
  docker([
    "run",
    "-d",
    "--rm",
    "--name",
    name,
    "-e",
    `POSTGRES_PASSWORD=${password}`,
    "-e",
    "POSTGRES_DB=craftman",
    "-p",
    "127.0.0.1::5432",
    "postgres:17.11",
  ]);
  let ready = false;
  for (let i = 0; i < 30; i++) {
    try {
      docker(["exec", name, "pg_isready", "-U", "postgres"]);
      ready = true;
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  assert.ok(ready, "Database readiness timeout");
  const port = Number(docker(["port", name, "5432/tcp"]).split(":").at(-1));
  pool = new pg.Pool({
    host: "127.0.0.1",
    port,
    user: "postgres",
    password,
    database: "craftman",
    max: 4,
  });
  const sql = await readFile(
    new URL("../apps/api/migrations/001_initial.sql", import.meta.url),
    "utf8",
  );
  await pool.query(sql);
  await pool.query(sql);
  const repo = new PostgresRepository(pool),
    owner = randomUUID(),
    other = randomUUID();
  await repo.createAccount({
    id: owner,
    email: "owner@example.test",
    password_hash: "test-only",
  });
  await repo.createAccount({
    id: other,
    email: "other@example.test",
    password_hash: "test-only",
  });
  const p = emptyProject();
  p.building = createLayout(p, [1, 1, 0.5, 0.5, 0.5, 0.5]);
  assert.equal(await repo.save(owner, p, [], null), true);
  assert.deepEqual((await repo.get(owner, p.id))?.project, p);
  assert.equal(await repo.get(other, p.id), null);
  assert.equal(await repo.save(other, { ...p, revision: 1 }, [], 0), false);
  const race = await Promise.all([
    repo.save(owner, { ...p, revision: 1, name: "A" }, [], 0),
    repo.save(owner, { ...p, revision: 1, name: "B" }, [], 0),
  ]);
  assert.equal(race.filter(Boolean).length, 1);
  assert.equal(await repo.save(owner, { ...p, revision: 0 }, [], 1), false);
  const reloaded = await repo.get(owner, p.id);
  assert.equal(reloaded?.project.revision, 1);
  assert.equal((await repo.list(owner)).length, 1);
  assert.equal((await repo.list(other)).length, 0);
  await repo.createSession("test-hash", owner, new Date(Date.now() + 60000));
  assert.equal((await repo.session("test-hash"))?.id, owner);
  await repo.deleteSession("test-hash");
  assert.equal(await repo.session("test-hash"), null);
  console.log(
    "PostgreSQL integration passed: migration, persistence, tenant isolation, concurrent revision conflict, session lifecycle.",
  );
} finally {
  await pool?.end();
  try {
    docker(["rm", "-f", name]);
  } catch {
    /* Container may have exited already. */
  }
}
