import { useEffect } from 'react';
import { SITE_URL } from '@workspace/content';

/** Keeps <title>, description and canonical in sync during client-side navigation. */
export function useSeo(title: string | undefined, description: string | undefined, path: string, noindex = false) {
  useEffect(() => {
    if (!title) return;
    document.title = title;
    const upsert = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLElement>(selector);
      if (!el) document.head.appendChild((el = create()));
      el.setAttribute(attr, value);
    };
    const meta = (name: string) => () => Object.assign(document.createElement('meta'), { name });
    upsert('meta[name="description"]', meta('description'), 'content', description ?? '');
    upsert('meta[name="robots"]', meta('robots'), 'content', noindex ? 'noindex, nofollow' : 'index, follow');
    upsert('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', SITE_URL + (path === '/' ? '/' : path));
  }, [title, description, path, noindex]);
}
