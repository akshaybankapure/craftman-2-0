# Security

The account service uses scrypt password hashing with random salts, random session tokens whose hashes alone are stored in PostgreSQL, HttpOnly SameSite=Strict cookies (Secure in production), strict origin checks, a 2 MB request cap, schema validation, and parameterized owner-scoped queries. Optimistic revision checks prevent blind overwrite. Authentication attempts are bounded per process and source address. Secrets stay in server environment; .env files are ignored.

Local-only projects are stored in browser localStorage. This is not account isolation or encrypted-at-rest storage. Device users can read this data. Export is a portable user action, not an automatic upload.

Production prerequisites: TLS, managed database encryption and backups, shared rate limiter, verified email/password recovery, authorization roles, hardened deployment migrations, server-generated tamper-evident event history, content security policy, dependency updates and incident monitoring. The demo has no file parser for PDFs, macros or meshes and no arbitrary external-provider execution.

Observability: API replies carry X-Request-Id; failures log only trace identifier and generic event, never project geometry or credentials. Full OpenTelemetry spans are a later integration.
