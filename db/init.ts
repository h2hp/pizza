import { count, sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { seedProducts } from "@/db/seed-data";

let initPromise: Promise<void> | null = null;

async function initializeDatabase() {
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price INTEGER NOT NULL,
      image TEXT NOT NULL,
      category TEXT NOT NULL
    )
  `);

  const [{ count: total }] = await db.select({ count: count() }).from(products);

  if (total === 0) {
    await db.insert(products).values(seedProducts);
  }
}

export async function ensureDatabase() {
  if (!initPromise) {
    initPromise = initializeDatabase().catch((error) => {
      initPromise = null;
      throw error;
    });
  }

  await initPromise;
}
