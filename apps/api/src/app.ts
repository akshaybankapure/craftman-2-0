import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import {
  randomUUID,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { promisify } from "node:util";
import { z } from "zod";
import { CommandBus, ProjectSchema } from "@craftman/core";
import type { Repository } from "./repository";
const scrypt = promisify(scryptCallback),
  credentials = z.object({
    email: z
      .email()
      .max(254)
      .transform((s) => s.toLowerCase()),
    password: z.string().min(12).max(128),
  });
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");
export async function passwordHash(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${((await scrypt(password, salt, 64)) as Buffer).toString("hex")}`;
}
async function passwordMatches(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return timingSafeEqual(derived, Buffer.from(hash, "hex"));
}
function cookie(req: IncomingMessage) {
  return (
    (req.headers.cookie ?? "")
      .split(";")
      .map((x) => x.trim())
      .find((x) => x.startsWith("craftman_session="))
      ?.slice(17) ?? ""
  );
}
async function body(req: IncomingMessage) {
  if (!req.headers["content-type"]?.startsWith("application/json"))
    throw new HttpError(415, "Use application/json.");
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 2_000_000) throw new HttpError(413, "Request exceeds 2 MB.");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Malformed JSON.");
  }
}
class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}
export function apiServer(
  repo: Repository,
  options: { origin: string; secureCookies: boolean },
) {
  const attempts = new Map<string, { count: number; until: number }>();
  const respond = (res: ServerResponse, status: number, data: unknown) => {
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(JSON.stringify(data));
  };
  return createServer(async (req, res) => {
    const trace = randomUUID();
    res.setHeader("X-Request-Id", trace);
    try {
      const path = new URL(req.url ?? "/", `http://${req.headers.host}`)
        .pathname;
      if (req.headers.origin && req.headers.origin !== options.origin)
        throw new HttpError(403, "Origin not allowed.");
      if (req.method === "GET" && path === "/api/v1/health") {
        respond(res, 200, { status: "ok", version: 1 });
        return;
      }
      if (
        req.method === "POST" &&
        (path === "/api/v1/register" || path === "/api/v1/login")
      ) {
        const ip = req.socket.remoteAddress ?? "unknown",
          now = Date.now();
        for (const [k, v] of attempts) if (v.until < now) attempts.delete(k);
        const rate = attempts.get(ip) ?? { count: 0, until: now + 60000 };
        if (++rate.count > 15)
          throw new HttpError(429, "Too many attempts. Try again in a minute.");
        attempts.set(ip, rate);
        const data = credentials.parse(await body(req));
        let a = await repo.accountByEmail(data.email);
        if (path.endsWith("register")) {
          if (a) throw new HttpError(409, "Unable to create this account.");
          const created = {
            id: randomUUID(),
            email: data.email,
            password_hash: await passwordHash(data.password),
          };
          if (!(await repo.createAccount(created)))
            throw new HttpError(409, "Unable to create this account.");
          a = created;
        } else if (
          !a ||
          !(await passwordMatches(data.password, a.password_hash))
        )
          throw new HttpError(401, "Invalid email or password.");
        const token = randomBytes(32).toString("hex");
        await repo.createSession(
          hashToken(token),
          a!.id,
          new Date(Date.now() + 7 * 86400000),
        );
        res.setHeader(
          "Set-Cookie",
          `craftman_session=${token}; HttpOnly; SameSite=Strict; Path=/api/v1; Max-Age=604800${options.secureCookies ? "; Secure" : ""}`,
        );
        respond(res, 200, { email: a!.email });
        return;
      }
      const token = cookie(req),
        a = token ? await repo.session(hashToken(token)) : null;
      if (!a) throw new HttpError(401, "Sign in to access account projects.");
      if (path === "/api/v1/session" && req.method === "GET") {
        respond(res, 200, { email: a.email });
        return;
      }
      if (path === "/api/v1/session" && req.method === "DELETE") {
        await repo.deleteSession(hashToken(token));
        res.setHeader(
          "Set-Cookie",
          "craftman_session=; HttpOnly; SameSite=Strict; Path=/api/v1; Max-Age=0",
        );
        respond(res, 200, { ok: true });
        return;
      }
      if (path === "/api/v1/projects" && req.method === "GET") {
        respond(res, 200, await repo.list(a.id));
        return;
      }
      const match = path.match(/^\/api\/v1\/projects\/([a-f0-9-]{36})$/i);
      if (match) {
        const id = z.uuid().parse(match[1]);
        if (req.method === "GET") {
          const p = await repo.get(a.id, id);
          if (!p) throw new HttpError(404, "Project not found.");
          respond(res, 200, p);
          return;
        }
        if (req.method === "PUT") {
          const data = z
            .object({
              expectedRevision: z.number().int().nonnegative().nullable(),
              project: ProjectSchema,
              events: z
                .array(
                  z.object({
                    id: z.string(),
                    revision: z.number().int().nonnegative(),
                    type: z.string().max(80),
                    actor: z.string().max(80),
                    reason: z.string().max(1000),
                    affectedIds: z.array(z.string()).max(500),
                    invalidated: z.array(z.string()).max(20),
                    timestamp: z.iso.datetime(),
                  }),
                )
                .max(250),
            })
            .parse(await body(req));
          if (data.project.id !== id)
            throw new HttpError(400, "Project identifier mismatch.");
          new CommandBus(data.project);
          if (
            !(await repo.save(
              a.id,
              data.project,
              data.events,
              data.expectedRevision,
            ))
          )
            throw new HttpError(
              409,
              "Project was changed elsewhere or belongs to another account. Reload before saving.",
            );
          respond(res, 200, { revision: data.project.revision });
          return;
        }
      }
      throw new HttpError(404, "Endpoint not found.");
    } catch (error) {
      if (error instanceof HttpError)
        respond(res, error.status, { error: error.message, trace });
      else if (error instanceof z.ZodError)
        respond(res, 400, {
          error: "Invalid request schema.",
          issues: error.issues.map((i) => ({
            path: i.path,
            message: i.message,
          })),
          trace,
        });
      else if (error instanceof Error && !("code" in error))
        respond(res, 400, { error: error.message, trace });
      else {
        console.error(JSON.stringify({ trace, event: "request_failed" }));
        respond(res, 503, { error: "Storage temporarily unavailable.", trace });
      }
    }
  });
}
