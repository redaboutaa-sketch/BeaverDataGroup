// First-party, session-only context attached to a contact request. No cookie, no third party.
const UTM_KEY = 'bdg:utm';
const SOURCE_KEY = 'bdg:source';

export interface Utm { utmSource?: string; utmMedium?: string; utmCampaign?: string; utmTerm?: string; utmContent?: string }

const FIELDS: [keyof Utm, string][] = [
  ['utmSource', 'utm_source'], ['utmMedium', 'utm_medium'], ['utmCampaign', 'utm_campaign'], ['utmTerm', 'utm_term'], ['utmContent', 'utm_content'],
];

export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm: Utm = {};
    for (const [key, name] of FIELDS) {
      const value = params.get(name);
      if (value) utm[key] = value.slice(0, 120);
    }
    if (Object.keys(utm).length) sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {
    // Storage can be blocked by the browser: the form still works without this context.
  }
}

export function rememberSource(path: string) {
  try {
    if (path !== '/contact') sessionStorage.setItem(SOURCE_KEY, path.slice(0, 300));
  } catch {
    // Same as above.
  }
}

export function readContext(): Utm & { sourcePage: string } {
  try {
    return { ...(JSON.parse(sessionStorage.getItem(UTM_KEY) ?? '{}') as Utm), sourcePage: sessionStorage.getItem(SOURCE_KEY) ?? '/contact' };
  } catch {
    return { sourcePage: '/contact' };
  }
}
