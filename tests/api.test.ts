import { afterAll, beforeAll, describe, it, expect } from "vitest";
import type { AddressInfo } from "node:net";
import { apiServer } from "../apps/api/src/app";
import type {
  Repository,
  Account,
  SavedProject,
} from "../apps/api/src/repository";
import { emptyProject, createLayout, type Project } from "@craftman/core";
class MemoryRepository implements Repository {
  accounts = new Map<string, Account>();
  sessions = new Map<string, { id: string; expires: Date }>();
  projects = new Map<string, SavedProject & { owner: string }>();
  async accountByEmail(email: string) {
    return [...this.accounts.values()].find((a) => a.email === email) ?? null;
  }
  async createAccount(a: Account) {
    if (await this.accountByEmail(a.email)) return false;
    this.accounts.set(a.id, a);
    return true;
  }
  async createSession(hash: string, id: string, expires: Date) {
    this.sessions.set(hash, { id, expires });
  }
  async session(hash: string) {
    const s = this.sessions.get(hash);
    return s && s.expires > new Date()
      ? (this.accounts.get(s.id) ?? null)
      : null;
  }
  async deleteSession(hash: string) {
    this.sessions.delete(hash);
  }
  async list(owner: string) {
    return [...this.projects.values()]
      .filter((p) => p.owner === owner)
      .map((p) => ({ id: p.project.id, name: p.project.name }));
  }
  async get(owner: string, id: string) {
    const p = this.projects.get(id);
    return p?.owner === owner ? p : null;
  }
  async save(
    owner: string,
    p: Project,
    events: unknown[],
    expected: number | null,
  ) {
    const old = this.projects.get(p.id);
    if (
      expected === null
        ? !!old
        : !old ||
          old.owner !== owner ||
          old.project.revision !== expected ||
          p.revision < expected ||
          (p.revision === expected &&
            JSON.stringify(old.project) !== JSON.stringify(p))
    )
      return false;
    this.projects.set(p.id, { owner, project: p, events });
    return true;
  }
}
const repo = new MemoryRepository(),
  server = apiServer(repo, {
    origin: "http://127.0.0.1:4178",
    secureCookies: false,
  });
let base = "";
beforeAll(async () => {
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/v1`;
});
afterAll(() => new Promise<void>((r) => server.close(() => r())));
async function request(
  path: string,
  method = "GET",
  data?: unknown,
  cookie?: string,
  origin?: string,
) {
  return fetch(base + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(cookie ? { Cookie: cookie } : {}),
      ...(origin ? { Origin: origin } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  });
}
async function register(email: string) {
  const r = await request("/register", "POST", {
    email,
    password: "correct-horse-battery-staple",
  });
  expect(r.status).toBe(200);
  expect(r.headers.get("set-cookie")).toContain("HttpOnly");
  return r.headers.get("set-cookie")!.split(";")[0];
}
describe("account API security and persistence contract", () => {
  it("requires authentication", async () =>
    expect((await request("/projects")).status).toBe(401));
  it("supports accounts, save/reload, owner isolation, stale revisions and logout", async () => {
    const a = await register("a@example.test"),
      b = await register("b@example.test");
    const p = emptyProject();
    p.building = createLayout(p, [1, 1, 0.5, 0.5, 0.5, 0.5]);
    expect(
      (
        await request(
          `/projects/${p.id}`,
          "PUT",
          { expectedRevision: null, project: p, events: [] },
          a,
        )
      ).status,
    ).toBe(200);
    expect(
      (await request(`/projects/${p.id}`, "GET", undefined, b)).status,
    ).toBe(404);
    expect(
      await (await request("/projects", "GET", undefined, b)).json(),
    ).toEqual([]);
    expect(
      (
        await request(
          `/projects/${p.id}`,
          "PUT",
          { expectedRevision: 0, project: { ...p, revision: 1 }, events: [] },
          b,
        )
      ).status,
    ).toBe(409);
    expect(
      (
        await request(
          `/projects/${p.id}`,
          "PUT",
          { expectedRevision: 0, project: { ...p, revision: 1 }, events: [] },
          a,
        )
      ).status,
    ).toBe(200);
    expect(
      (
        await request(
          `/projects/${p.id}`,
          "PUT",
          { expectedRevision: 0, project: { ...p, revision: 2 }, events: [] },
          a,
        )
      ).status,
    ).toBe(409);
    expect(
      (await (await request(`/projects/${p.id}`, "GET", undefined, a)).json())
        .project.revision,
    ).toBe(1);
    expect((await request("/session", "DELETE", undefined, a)).status).toBe(
      200,
    );
    expect((await request("/projects", "GET", undefined, a)).status).toBe(401);
  });
  it("rejects unknown origins and malformed data", async () => {
    expect(
      (
        await request(
          "/register",
          "POST",
          { email: "evil@example.test", password: "password123456" },
          undefined,
          "https://evil.test",
        )
      ).status,
    ).toBe(403);
    expect(
      (
        await request("/register", "POST", {
          email: "invalid",
          password: "tiny",
        })
      ).status,
    ).toBe(400);
  });
  it("hashes passwords and authenticates existing accounts", async () => {
    const account = await repo.accountByEmail("a@example.test");
    expect(account?.password_hash).not.toContain("correct-horse");
    expect(
      (
        await request("/login", "POST", {
          email: "a@example.test",
          password: "wrong-password-123",
        })
      ).status,
    ).toBe(401);
    expect(
      (
        await request("/login", "POST", {
          email: "a@example.test",
          password: "correct-horse-battery-staple",
        })
      ).status,
    ).toBe(200);
  });
});
