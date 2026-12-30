import nodemailer from "nodemailer";
import { logger } from "./logger";
import type { Mail } from "./mail-templates";

/** `disabled` : messagerie non configurée. L'état est inscrit dans l'historique du prospect. */
export type MailStatus = "sent" | "disabled" | "failed";
export const MAIL_STATUS_LABEL: Record<MailStatus, string> = {
  sent: "envoyé", disabled: "non envoyé (messagerie non configurée)", failed: "échec de l'envoi",
};

export function smtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return null;
  const port = Number(SMTP_PORT || 465);
  const secure = SMTP_SECURE ? SMTP_SECURE === "true" : port === 465;
  return {
    from: { name: "Beaver Data Group", address: SMTP_FROM || SMTP_USER },
    transport: {
      host: SMTP_HOST, port, secure,
      // Chiffrement obligatoire ; seule la pile de test (capture locale) le désactive.
      requireTLS: !secure && process.env.SMTP_ALLOW_PLAINTEXT !== "true",
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
    },
  };
}

export type SendOptions = { replyTo?: string; attachments?: { filename: string; content: Buffer; contentType: string }[] };

/** Ne lève jamais d'erreur : un envoi impossible ne doit pas faire perdre une demande déjà enregistrée. */
export async function sendMail(to: string, mail: Mail, options: SendOptions = {}): Promise<MailStatus> {
  const config = smtpConfig();
  if (!config || !to) return "disabled";
  try {
    await nodemailer.createTransport(config.transport).sendMail({ from: config.from, to, ...mail, ...options });
    return "sent";
  } catch (err) {
    logger.warn({ code: (err as { code?: string }).code }, "email delivery failed");
    return "failed";
  }
}

export async function verifySmtp(): Promise<{ ok: boolean; message: string }> {
  const config = smtpConfig();
  if (!config) return { ok: false, message: "Messagerie non configurée : renseignez SMTP_HOST, SMTP_USER et SMTP_PASSWORD dans le fichier .env du serveur." };
  try {
    await nodemailer.createTransport(config.transport).verify();
    return { ok: true, message: "Connexion SMTP et authentification réussies (aucun e-mail envoyé)." };
  } catch (err) {
    return { ok: false, message: `Échec de la connexion SMTP (${(err as { code?: string }).code ?? "erreur"}).` };
  }
}
