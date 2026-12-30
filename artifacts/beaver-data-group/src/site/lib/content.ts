import { useMemo } from 'react';
import {
  getGetContentQueryKey, useGetContent, useGetSite, useListContent, type ContentItem, type ContentSummary,
} from '@workspace/api-client-react';
import type { ContentType } from '@workspace/content';

export interface Meta {
  number?: string;
  shortTitle?: string;
  image?: string;
  sectors?: string[];
  functions?: string[];
  technologies?: string[];
  solutionType?: string;
  category?: string;
  publishedAt?: string;
  readingMinutes?: number;
  vendor?: string;
  group?: string;
  relationship?: string;
  solutions?: string[];
}

export type Item = Omit<ContentSummary, 'meta'> & { meta: Meta };
/** Detail item whose optional fields may be absent when an editor left them empty. */
export type Detail<D> = Omit<ContentItem, 'data'> & { data: Partial<D> };

export function useAllItems() {
  const query = useListContent();
  const items = useMemo(() => (query.data ?? []) as unknown as Item[], [query.data]);
  return { items, isLoading: query.isLoading, isError: query.isError, refetch: query.refetch };
}

export function useItems(type: ContentType) {
  const all = useAllItems();
  const items = useMemo(() => {
    const list = all.items.filter((i) => i.type === type);
    if (type === 'article') return list.sort((a, b) => (b.meta.publishedAt ?? '').localeCompare(a.meta.publishedAt ?? ''));
    return list.sort((a, b) => a.position - b.position);
  }, [all.items, type]);
  return { ...all, items };
}

/** Keeps the order of the slugs and drops the ones that are not published. */
export function pick(items: Item[], type: ContentType, slugs: string[] | undefined): Item[] {
  return (slugs ?? []).flatMap((s) => items.find((i) => i.type === type && i.slug === s) ?? []);
}

export function useDetail<D>(type: ContentType, slug: string) {
  const query = useGetContent(type, slug, { query: { enabled: slug !== '', queryKey: getGetContentQueryKey(type, slug) } });
  const status = (query.error as { status?: number } | null)?.status;
  return {
    item: query.data as unknown as Detail<D> | undefined,
    isLoading: query.isLoading,
    isMissing: slug === '' || status === 404,
    isError: query.isError,
    refetch: query.refetch,
  };
}

export function useSite() {
  return useGetSite().data;
}

export const labelOf = (i: Item) => i.meta.shortTitle || i.title;

export function asset(path: string): string {
  if (/^(https?:|data:)/.test(path) || path.startsWith('/api/')) return path;
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
/** Formats YYYY-MM-DD without Date, so server and browser time zones cannot disagree. */
export function frDate(iso: string | undefined): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? '');
  if (!m) return '';
  const day = Number(m[3]);
  return `${day === 1 ? '1er' : day} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}
