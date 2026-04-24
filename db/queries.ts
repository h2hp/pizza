import { count } from "drizzle-orm";
import { db } from "./index";
import { ensureDatabase } from "./init";
import { products } from "./schema";

export async function getProducts(page = 1, pageSize = 6) {
  await ensureDatabase();

  const offset = (page - 1) * pageSize;

  const items = await db.select().from(products).limit(pageSize).offset(offset);
  const totalResult = await db.select({ count: count() }).from(products);

  const total = totalResult[0]?.count ?? 0;
  const totalPages = Math.ceil(total / pageSize);

  return {
    items,
    total,
    totalPages,
    currentPage: page,
  };
}
