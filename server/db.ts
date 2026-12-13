import { count, eq, inArray, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, siteVisitStats, userVisitStats, users } from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch {
      console.warn("[Database] Failed to connect");
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user");
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getHomeVisitCount(): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select({ visits: siteVisitStats.visits })
    .from(siteVisitStats)
    .where(eq(siteVisitStats.id, "homepage"))
    .limit(1);

  return result[0]?.visits ?? 0;
}

export async function recordHomeVisit(): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;

  await db
    .insert(siteVisitStats)
    .values({ id: "homepage", visits: 1 })
    .onDuplicateKeyUpdate({
      set: { visits: sql`${siteVisitStats.visits} + 1` },
    });

  return getHomeVisitCount();
}

export async function getLoginCount(): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select({ visits: siteVisitStats.visits })
    .from(siteVisitStats)
    .where(eq(siteVisitStats.id, "logins"))
    .limit(1);

  return result[0]?.visits ?? 0;
}

export type LoginActivityStats = {
  lastLoginAt: Date | null;
  today: number;
  last7Days: number;
  last30Days: number;
};

function taipeiDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function shiftDateKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
}

export async function getLoginActivityStats(): Promise<LoginActivityStats | null> {
  const db = await getDb();
  if (!db) return null;

  const todayKey = taipeiDateKey(new Date());
  const dayIds = Array.from(
    { length: 30 },
    (_, offset) => `login-day-${shiftDateKey(todayKey, -offset)}`,
  );

  const [latest] = await db
    .select({ lastLoginAt: siteVisitStats.updatedAt })
    .from(siteVisitStats)
    .where(eq(siteVisitStats.id, "logins"))
    .limit(1);
  const dailyRows = await db
    .select({ id: siteVisitStats.id, visits: siteVisitStats.visits })
    .from(siteVisitStats)
    .where(inArray(siteVisitStats.id, dayIds));
  const counts = new Map(dailyRows.map((row) => [row.id, row.visits]));

  return {
    lastLoginAt: latest?.lastLoginAt ?? null,
    today: counts.get(dayIds[0]) ?? 0,
    last7Days: dayIds
      .slice(0, 7)
      .reduce((total, dayId) => total + (counts.get(dayId) ?? 0), 0),
    last30Days: dayIds.reduce(
      (total, dayId) => total + (counts.get(dayId) ?? 0),
      0,
    ),
  };
}

export async function recordSuccessfulLogin(): Promise<void> {
  const db = await getDb();
  if (!db) return;

  const dayId = `login-day-${taipeiDateKey(new Date())}`;

  await db.transaction(async (tx) => {
    await tx
      .insert(siteVisitStats)
      .values({ id: "logins", visits: 1 })
      .onDuplicateKeyUpdate({
        set: { visits: sql`${siteVisitStats.visits} + 1` },
      });
    await tx
      .insert(siteVisitStats)
      .values({ id: dayId, visits: 1 })
      .onDuplicateKeyUpdate({
        set: { visits: sql`${siteVisitStats.visits} + 1` },
      });
  });

}

export async function recordAuthenticatedVisit(userId: number): Promise<void> {
  const db = await getDb();
  if (!db || userId <= 0) return;

  await db
    .insert(userVisitStats)
    .values({ userId, visits: 1 })
    .onDuplicateKeyUpdate({
      set: {
        visits: sql`${userVisitStats.visits} + 1`,
        lastVisitedAt: new Date(),
      },
    });
}

export async function getUniqueVisitorCount(): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;

  const [result] = await db.select({ visitors: count() }).from(userVisitStats);
  return Number(result?.visitors ?? 0);
}

// TODO: add feature queries here as your schema grows.
