/** Modèles d'e-mails : version HTML (tables et styles en ligne, compatibles messageries) et version texte. */
export type Mail = { subject: string; html: string; text: string };

const SITE = "https://beaverdatagroup.fr";
const NAVY = "#071526", ELECTRIC = "#245BFF", TEAL = "#00C9B7", INK = "#17212D", STEEL = "#4F6073", MIST = "#F4F7FA", LINE = "#D8E0E9";

export const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Content = { subject: string; title: string; paragraphs: string[]; rows?: [string, string][]; quote?: string; button?: { label: string; url: string }; footnote?: string };

/** Toutes les valeurs passées ici sont du texte brut : l'échappement est fait à cet unique endroit. */
function build(c: Content): Mail {
  const e = escapeHtml;
  const font = "font-family:Manrope,Inter,Segoe UI,Arial,sans-serif;";
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(c.subject)}</title></head>
<body style="margin:0;padding:0;background:${MIST};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${MIST};"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;">
<tr><td style="background:${NAVY};padding:26px 36px;border-bottom:4px solid ${TEAL};${font}font-size:17px;font-weight:800;letter-spacing:1px;color:#FFFFFF;">BEAVER <span style="color:${TEAL};">DATA</span> GROUP</td></tr>
<tr><td style="padding:36px;${font}font-size:16px;line-height:1.65;color:${INK};">
<h1 style="margin:0 0 20px;font-size:24px;line-height:1.25;letter-spacing:-0.5px;color:${NAVY};">${e(c.title)}</h1>
${c.paragraphs.map((p) => `<p style="margin:0 0 16px;">${e(p)}</p>`).join("\n")}
${c.rows?.length ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 20px;border-top:1px solid ${LINE};">${c.rows.map(([k, v]) => `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid ${LINE};color:${STEEL};font-size:14px;width:38%;vertical-align:top;">${e(k)}</td><td style="padding:10px 0;border-bottom:1px solid ${LINE};font-size:15px;font-weight:600;">${e(v)}</td></tr>`).join("")}</table>` : ""}
${c.quote ? `<div style="margin:0 0 20px;padding:14px 18px;background:${MIST};border-left:3px solid ${ELECTRIC};white-space:pre-wrap;">${e(c.quote)}</div>` : ""}
${c.button ? `<p style="margin:24px 0;"><a href="${e(c.button.url)}" style="display:inline-block;background:${ELECTRIC};color:#FFFFFF;text-decoration:none;font-weight:700;padding:14px 26px;">${e(c.button.label)}</a></p>` : ""}
${c.footnote ? `<p style="margin:20px 0 0;font-size:13px;color:${STEEL};">${e(c.footnote)}</p>` : ""}
</td></tr>
<tr><td style="padding:22px 36px;border-top:1px solid ${LINE};${font}font-size:13px;line-height:1.6;color:${STEEL};">Beaver Data Group. Data. Intelligence. Impact.<br><a href="${SITE}" style="color:${ELECTRIC};">beaverdatagroup.fr</a> · <a href="${SITE}/politique-confidentialite" style="color:${ELECTRIC};">Politique de confidentialité</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    c.title, ...c.paragraphs,
    c.rows?.map(([k, v]) => `${k} : ${v}`).join("\n"),
    c.quote, c.button && `${c.button.label} : ${c.button.url}`, c.footnote,
    `Beaver Data Group\nData. Intelligence. Impact.\n${SITE}`,
  ].filter(Boolean).join("\n\n");
  return { subject: c.subject.replace(/[\r\n]+/g, " ").slice(0, 200), html, text };
}

export interface LeadMail { id: number; firstName: string; lastName: string; email: string; company: string; phone: string; expertise: string; budget: string; timeline: string; message: string }

export const newLeadEmail = (l: LeadMail) =>
  build({
    subject: `Nouvelle demande : ${l.company}`, title: "Nouvelle demande de contact",
    paragraphs: [`${l.firstName} ${l.lastName} (${l.company}) a envoyé une demande depuis le site.`],
    rows: [["E-mail", l.email], ["Téléphone", l.phone || "Non précisé"], ["Expertise", l.expertise || "Non précisée"], ["Budget", l.budget || "Non précisé"], ["Échéance", l.timeline || "Non précisée"]],
    quote: l.message, button: { label: `Ouvrir la fiche n°${l.id}`, url: `${SITE}/admin/prospects/${l.id}` },
    footnote: "Répondre à ce message écrit directement au demandeur.",
  });

/** N'inclut pas le message du visiteur : le formulaire ne doit pas servir à relayer du texte vers un tiers. */
export const leadReceiptEmail = () =>
  build({
    subject: "Nous avons bien reçu votre demande", title: "Votre demande est bien arrivée",
    paragraphs: ["Bonjour,", "Nous avons bien reçu votre demande et nous reviendrons vers vous après l'avoir étudiée.", "Si vous souhaitez ajouter une précision, répondez simplement à ce message."],
    footnote: "Vous recevez cet accusé de réception parce que votre adresse a été saisie dans le formulaire de contact de beaverdatagroup.fr. Si ce n'était pas vous, ignorez ce message.",
  });

export const diagnosticEmail = (score: number, level: string, reportUrl: string) =>
  build({
    subject: "Votre diagnostic de maturité Data & IA", title: `Votre score : ${score}/100`,
    paragraphs: ["Bonjour,", `Votre niveau de maturité Data & IA ressort à : ${level}. Le rapport complet, avec le détail par dimension et les recommandations prioritaires, est joint à ce message.`],
    button: { label: "Télécharger le rapport", url: SITE + reportUrl },
    footnote: "Auto-évaluation indicative, fondée uniquement sur vos réponses. Vous recevez ce message parce que votre adresse a été saisie dans le diagnostic de beaverdatagroup.fr.",
  });

export const newDiagnosticLeadEmail = (l: { id: number; company: string; score: number }) =>
  build({
    subject: `Nouveau prospect (diagnostic) : ${l.company}`, title: "Un rapport de diagnostic a été demandé",
    paragraphs: [`Entreprise : ${l.company}. Score obtenu : ${l.score}/100.`],
    button: { label: `Ouvrir la fiche n°${l.id}`, url: `${SITE}/admin/prospects/${l.id}` },
  });

export const passwordResetEmail = (url: string) =>
  build({
    subject: "Réinitialisation de votre mot de passe", title: "Choisissez un nouveau mot de passe",
    paragraphs: ["Une réinitialisation du mot de passe a été demandée pour votre accès à l'administration. Le lien est valable une heure et ne fonctionne qu'une fois."],
    button: { label: "Choisir un nouveau mot de passe", url },
    footnote: "Si vous n'êtes pas à l'origine de cette demande, ignorez ce message : votre mot de passe reste inchangé.",
  });

export const passwordChangedEmail = () =>
  build({
    subject: "Votre mot de passe a été modifié", title: "Votre mot de passe a été modifié",
    paragraphs: ["Le mot de passe de votre accès à l'administration vient d'être modifié. Vos autres sessions ont été fermées."],
    footnote: "Si vous n'êtes pas à l'origine de ce changement, demandez immédiatement une réinitialisation depuis la page de connexion.",
  });

export const accountCreatedEmail = () =>
  build({
    subject: "Votre accès à l'administration", title: "Un accès a été créé pour vous",
    paragraphs: ["Un accès à l'administration du site Beaver Data Group a été créé avec cette adresse. Votre mot de passe temporaire vous est communiqué séparément ; vous le remplacerez à la première connexion."],
    button: { label: "Ouvrir la page de connexion", url: `${SITE}/connexion` },
  });
