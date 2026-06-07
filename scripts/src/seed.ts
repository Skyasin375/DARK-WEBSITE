import bcrypt from "bcryptjs";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "../../lib/db/src/schema/index.js";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

async function seed() {
  const hash = await bcrypt.hash("RockyBhai7", 10);

  // Upsert admin user
  await db
    .insert(schema.usersTable)
    .values({
      username: "RockyBhai7",
      email: "rockybhai7@gmail.com",
      passwordHash: hash,
      role: "admin",
      balance: "0",
      referralCode: "ROCKYADMIN",
      referredBy: null,
      isBanned: false,
    })
    .onConflictDoUpdate({
      target: schema.usersTable.email,
      set: { passwordHash: hash, role: "admin" },
    });

  console.log("Admin user seeded: rockybhai7@gmail.com / RockyBhai7");
  await pool.end();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
