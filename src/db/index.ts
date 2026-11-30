import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Do not fail during static/build-time imports. Database access is checked by API routes at runtime.
const databaseUrl = process.env.DATABASE_URL;
const globalForDb = globalThis as typeof globalThis & { __rangreejPostgresPool?: Pool };
export const pool = globalForDb.__rangreejPostgresPool ?? new Pool({
  connectionString: databaseUrl || "postgres://placeholder:placeholder@127.0.0.1:5432/rangreej",
  max: 5,
  connectionTimeoutMillis: 5000,
});
if (process.env.NODE_ENV !== "production") globalForDb.__rangreejPostgresPool = pool;
export const db = drizzle(pool);
export const isDatabaseConfigured = Boolean(databaseUrl);
