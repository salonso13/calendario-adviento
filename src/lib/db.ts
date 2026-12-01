import { createClient, type Client } from "@libsql/client";

export interface DayProgress {
  day_number: number;
  is_opened: boolean;
  opened_at: string | null;
  is_redeemed: boolean;
  redeemed_at: string | null;
  reminder_sent: boolean;
}

let clientInstance: Client | null = null;
let initPromise: Promise<void> | null = null;

export function getDbClient(): Client {
  if (!clientInstance) {
    const url = process.env.TURSO_DATABASE_URL;
    const authToken = process.env.TURSO_AUTH_TOKEN;

    if (!url) {
      throw new Error("Missing TURSO_DATABASE_URL environment variable");
    }

    clientInstance = createClient({
      url,
      authToken,
    });
  }
  return clientInstance;
}

export async function ensureDatabaseInitialized(): Promise<void> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const db = getDbClient();

    await db.execute(`
      CREATE TABLE IF NOT EXISTS days_progress (
        day_number INTEGER PRIMARY KEY,
        is_opened BOOLEAN DEFAULT FALSE,
        opened_at TEXT,
        is_redeemed BOOLEAN DEFAULT FALSE,
        redeemed_at TEXT,
        reminder_sent BOOLEAN DEFAULT FALSE
      )
    `);

    const countResult = await db.execute(
      `SELECT COUNT(*) as total FROM days_progress`
    );
    const total = Number(countResult.rows[0]?.total ?? 0);

    if (total < 31) {
      const statements = Array.from({ length: 31 }, (_, i) => ({
        sql: `INSERT OR IGNORE INTO days_progress (day_number, is_opened, is_redeemed, reminder_sent) VALUES (?, FALSE, FALSE, FALSE)`,
        args: [i + 1],
      }));
      await db.batch(statements, "write");
    }
  })().catch((err) => {
    initPromise = null;
    throw err;
  });

  return initPromise;
}

export async function getAllDaysProgress(): Promise<DayProgress[]> {
  await ensureDatabaseInitialized();
  const db = getDbClient();
  const res = await db.execute(
    `SELECT day_number, is_opened, opened_at, is_redeemed, redeemed_at, reminder_sent
     FROM days_progress
     ORDER BY day_number ASC`
  );

  return res.rows.map((row) => ({
    day_number: Number(row.day_number),
    is_opened: Boolean(row.is_opened),
    opened_at: row.opened_at ? String(row.opened_at) : null,
    is_redeemed: Boolean(row.is_redeemed),
    redeemed_at: row.redeemed_at ? String(row.redeemed_at) : null,
    reminder_sent: Boolean(row.reminder_sent),
  }));
}
