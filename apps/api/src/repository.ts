import pg from "pg";
import type { Project } from "@craftman/core";
export interface Account {
  id: string;
  email: string;
  password_hash: string;
}
export interface SavedProject {
  project: Project;
  events: unknown[];
}
export interface Repository {
  accountByEmail(email: string): Promise<Account | null>;
  createAccount(account: Account): Promise<boolean>;
  createSession(hash: string, accountId: string, expires: Date): Promise<void>;
  session(hash: string): Promise<Account | null>;
  deleteSession(hash: string): Promise<void>;
  list(owner: string): Promise<{ id: string; name: string }[]>;
  get(owner: string, id: string): Promise<SavedProject | null>;
  save(
    owner: string,
    project: Project,
    events: unknown[],
    expected: number | null,
  ): Promise<boolean>;
}
export class PostgresRepository implements Repository {
  constructor(readonly pool: pg.Pool) {}
  async accountByEmail(email: string) {
    return (
      (
        await this.pool.query<Account>(
          "SELECT * FROM accounts WHERE email=$1",
          [email],
        )
      ).rows[0] ?? null
    );
  }
  async createAccount(a: Account) {
    const r = await this.pool.query(
      "INSERT INTO accounts(id,email,password_hash) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING RETURNING id",
      [a.id, a.email, a.password_hash],
    );
    return r.rowCount === 1;
  }
  async createSession(hash: string, id: string, expires: Date) {
    await this.pool.query(
      "INSERT INTO sessions(token_hash,account_id,expires_at) VALUES($1,$2,$3)",
      [hash, id, expires],
    );
    await this.pool.query("DELETE FROM sessions WHERE expires_at<now()");
  }
  async session(hash: string) {
    return (
      (
        await this.pool.query<Account>(
          "SELECT a.* FROM accounts a JOIN sessions s ON s.account_id=a.id WHERE s.token_hash=$1 AND s.expires_at>now()",
          [hash],
        )
      ).rows[0] ?? null
    );
  }
  async deleteSession(hash: string) {
    await this.pool.query("DELETE FROM sessions WHERE token_hash=$1", [hash]);
  }
  async list(owner: string) {
    return (
      await this.pool.query<{ id: string; name: string }>(
        "SELECT id,document->>'name' as name FROM projects WHERE owner_id=$1 ORDER BY updated_at DESC",
        [owner],
      )
    ).rows;
  }
  async get(owner: string, id: string) {
    const r = await this.pool.query(
      "SELECT document,events FROM projects WHERE owner_id=$1 AND id=$2",
      [owner, id],
    );
    return r.rows[0]
      ? { project: r.rows[0].document, events: r.rows[0].events }
      : null;
  }
  async save(
    owner: string,
    p: Project,
    events: unknown[],
    expected: number | null,
  ) {
    if (expected === null) {
      const r = await this.pool.query(
        "INSERT INTO projects(id,owner_id,revision,document,events) VALUES($1,$2,$3,$4,$5) ON CONFLICT(id) DO NOTHING RETURNING id",
        [p.id, owner, p.revision, JSON.stringify(p), JSON.stringify(events)],
      );
      return r.rowCount === 1;
    }
    if (p.revision < expected) return false;
    const r = await this.pool.query(
      "UPDATE projects SET revision=$3,document=$4,events=$5,updated_at=now() WHERE id=$1 AND owner_id=$2 AND revision=$6 AND ($3>revision OR document=$4::jsonb) RETURNING id",
      [
        p.id,
        owner,
        p.revision,
        JSON.stringify(p),
        JSON.stringify(events),
        expected,
      ],
    );
    return r.rowCount === 1;
  }
}
