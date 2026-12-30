import type { Response } from "express";

type Schema<T> = { safeParse(v: unknown): { success: true; data: T } | { success: false; error: { issues: { path: PropertyKey[]; message: string }[] } } };

/** Validates input; replies 400 and returns null when invalid. */
export function parse<T>(res: Response, schema: Schema<T>, value: unknown): T | null {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  const fields = [...new Set(result.error.issues.map((i) => i.path.join(".")))].join(", ");
  res.status(400).json({ error: `Données invalides : ${fields}` });
  return null;
}

export const fail = (res: Response, status: number, error: string) => void res.status(status).json({ error });
