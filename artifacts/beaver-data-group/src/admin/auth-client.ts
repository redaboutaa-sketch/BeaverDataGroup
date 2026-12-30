/** Appels d'authentification. La session vit dans un cookie HttpOnly : rien n'est conservé ici. */
export interface AuthResult { ok: true; twoFactorRequired?: boolean; totpURI?: string; backupCodes?: string[] }

export async function authPost(path: string, body: Record<string, string> = {}): Promise<AuthResult> {
  const res = await fetch(`/api/auth${path}`, {
    method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => null)) as (AuthResult & { error?: string }) | null;
  if (!res.ok || !data) throw new Error(data?.error || 'Service momentanément indisponible. Réessayez.');
  return data;
}
