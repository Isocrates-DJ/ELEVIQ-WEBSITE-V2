import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function fileFor(name: string) {
  return path.join(DATA_DIR, `${name}.jsonl`);
}

export async function appendRecord<T extends Record<string, unknown>>(
  name: string,
  record: T,
): Promise<void> {
  await ensureDir();
  const line = JSON.stringify({ ...record, createdAt: new Date().toISOString() }) + "\n";
  await fs.appendFile(fileFor(name), line, "utf8");
}

export async function readRecords<T = Record<string, unknown>>(
  name: string,
): Promise<Array<T & { createdAt: string }>> {
  await ensureDir();
  try {
    const raw = await fs.readFile(fileFor(name), "utf8");
    return raw
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .map((line) => JSON.parse(line) as T & { createdAt: string });
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

export async function countRecords(name: string): Promise<number> {
  const records = await readRecords(name);
  return records.length;
}

export function isEmail(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function nonEmpty(value: unknown, max = 500): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
}
