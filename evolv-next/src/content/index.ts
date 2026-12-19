import type { Lang } from '@/lib/site';
import { en } from './en';
import { ar } from './ar';
import type { Content } from './types';

export function getContent(lang: Lang): Content {
  return lang === 'ar' ? ar : en;
}

export type { Content } from './types';
