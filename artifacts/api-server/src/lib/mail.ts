import nodemailer from "nodemailer";
import { logger } from "./logger";

export function smtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return null;
  const port = Number(SMTP_PORT || 465);
  return {
    from: SMTP_FROM || SMTP_USER,
    transport: { host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: { user: SMTP_USER, pass: SMTP_PASSWORD }, connectionTimeout: 8000 },
  };
}

/** Returns false (never throws) when email is not configured or delivery fails. */
export async function sendMail(to: string, subject: string, text: string, replyTo?: string): Promise<boolean> {
  const config = smtpConfig();
  if (!config || !to) return false;
  try {
    await nodemailer.createTransport(config.transport).sendMail({ from: config.from, to, subject: subject.replace(/[\r\n]+/g, " "), text, replyTo });
    return true;
  } catch (err) {
    logger.warn({ code: (err as { code?: string }).code }, "email delivery failed");
    return false;
  }
}

export async function verifySmtp(): Promise<{ ok: boolean; message: string }> {
  const config = smtpConfig();
  if (!config) return { ok: false, message: "SMTP non configuré : renseignez SMTP_HOST, SMTP_USER et SMTP_PASSWORD dans les Secrets." };
  try {
    await nodemailer.createTransport(config.transport).verify();
    return { ok: true, message: "Connexion SMTP et authentification réussies (aucun e-mail envoyé)." };
  } catch (err) {
    return { ok: false, message: `Échec de la connexion SMTP (${(err as { code?: string }).code ?? "erreur"}).` };
  }
}
