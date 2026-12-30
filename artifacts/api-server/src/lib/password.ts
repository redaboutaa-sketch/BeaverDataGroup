import { randomInt } from "node:crypto";
import { hash, verify } from "@node-rs/argon2";

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 128;

/** Argon2id (valeur 2), paramètres recommandés par l'OWASP : 19 Mio, 2 passes, 1 fil. */
export const hashPassword = (password: string) => hash(password, { algorithm: 2, memoryCost: 19_456, timeCost: 2, parallelism: 1 });

export const verifyPassword = async (encoded: string, password: string) => {
  try {
    return await verify(encoded, password);
  } catch {
    return false; // empreinte illisible : refus
  }
};

/** Mot de passe temporaire sans caractères ambigus (environ 116 bits). */
export function temporaryPassword(length = 20): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  return Array.from({ length }, () => alphabet[randomInt(alphabet.length)]).join("");
}
