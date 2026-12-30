import type { SeedItem } from '../types';
import { articles } from './articles';
import { offers } from './offers';
import { innovation, pages } from './pages';
import { partners } from './partners';
import { sectors } from './sectors';
import { technologies } from './technologies';
import { useCases } from './usecases';

export const SEED_ITEMS: SeedItem[] = [...offers, ...technologies, ...sectors, ...useCases, ...articles, ...pages, ...innovation, ...partners];
