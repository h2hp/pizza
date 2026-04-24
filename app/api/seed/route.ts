import { NextResponse } from "next/server";
import { db } from "@/db";
import { ensureDatabase } from "@/db/init";
import { products } from "@/db/schema";
import { seedProducts } from "@/db/seed-data";

export async function GET() {
  await ensureDatabase();
  await db.delete(products);
  await db.insert(products).values(seedProducts);

  return NextResponse.json({ message: "Database seeded successfully" });
}
