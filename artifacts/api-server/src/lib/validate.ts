export function validateContent(
  c: { type: string; slug: string; title: string; status: string; data: Record<string, unknown> },
  types: readonly string[],
): string | null {
  if (!types.includes(c.type)) return "Type de contenu inconnu";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug)) return "Slug invalide : minuscules, chiffres et tirets uniquement";
  if (!c.title.trim()) return "Titre obligatoire";
  if (!["draft", "published"].includes(c.status)) return "Statut invalide";
  if (c.type === "partner") {
    const relationship = String(c.data.relationship ?? "maitrisee");
    if (!["maitrisee", "partenaire-confirme", "partenaire-certifie"].includes(relationship)) return "Statut partenaire invalide";
    if (relationship !== "maitrisee" && !String(c.data.documentation ?? "").trim()) return "Un statut partenaire exige une référence documentaire";
  }
  return null;
}

export function validateSettings(s: { contactEmail: string; linkedinUrl: string; bookingUrl: string; founderPhotoUrl: string; retentionMonths: number }): string | null {
  if (s.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.contactEmail)) return "E-mail de contact invalide";
  for (const url of [s.linkedinUrl, s.bookingUrl]) if (url && !/^https:\/\//.test(url)) return "Les liens doivent commencer par https://";
  if (s.founderPhotoUrl && !/^(https:\/\/|\/)/.test(s.founderPhotoUrl)) return "Adresse de photo invalide";
  if (!Number.isInteger(s.retentionMonths) || s.retentionMonths < 0 || s.retentionMonths > 120) return "Durée de conservation : 0 à 120 mois";
  return null;
}
