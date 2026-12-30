import { cloneJson, isRecord } from './parse.js';
import type { CharacterBook, JsonObject, LorebookEntry, LorebookPosition } from './types.js';

export interface WorldInfoEntryLike {
  uid?: number;
  key?: string[];
  keysecondary?: string[];
  content?: string;
  comment?: string;
  disable?: boolean;
  order?: number;
  position?: number | string;
  selective?: boolean;
  constant?: boolean;
  caseSensitive?: boolean;
  useRegex?: boolean;
  probability?: number;
  useProbability?: boolean;
  depth?: number;
  group?: string;
  lowerKeys?: string[];
  lowerSecondary?: string[];
}

export interface WorldInfoEntryResult extends WorldInfoEntryLike {
  [key: string]: unknown;
}

export interface CharacterBookMeta {
  name?: string;
  description?: string;
  scan_depth?: number;
  token_budget?: number;
  recursive_scanning?: boolean;
  extensions?: JsonObject;
}

const CCV3_COMPAT_KEY = 'st_world_info_compat';

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function positionFromWorldInfo(value: unknown): LorebookPosition {
  if (value === 'before_char' || value === 'after_char') return value;
  if (typeof value === 'number' && value === 0) return 'before_char';
  if (typeof value === 'number' && value === 1) return 'after_char';
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const numeric = Number(value);
    if (Number.isFinite(numeric)) return numeric === 0 ? 'before_char' : numeric === 1 ? 'after_char' : numeric;
  }
  return 'after_char';
}

function worldInfoPositionFromEntry(position: LorebookPosition | undefined): number {
  if (position === 'before_char') return 0;
  if (position === 'after_char') return 1;
  if (typeof position === 'number' && Number.isFinite(position)) return position;
  return 1;
}

export function worldInfoToCharacterBook(
  entries: WorldInfoEntryLike[],
  meta: CharacterBookMeta = {},
): CharacterBook {
  const bookEntries: LorebookEntry[] = entries.map((entry, index) => {
    const stExtras: JsonObject = {};
    for (const [key, value] of Object.entries(entry)) {
      if (
        key === 'uid' ||
        key === 'key' ||
        key === 'keysecondary' ||
        key === 'content' ||
        key === 'comment' ||
        key === 'disable' ||
        key === 'order' ||
        key === 'position' ||
        key === 'selective' ||
        key === 'constant' ||
        key === 'caseSensitive' ||
        key === 'useRegex'
      ) {
        continue;
      }
      if (
        value === null ||
        typeof value === 'string' ||
        typeof value === 'number' ||
        typeof value === 'boolean' ||
        Array.isArray(value) ||
        isRecord(value)
      ) {
        stExtras[key] = cloneJson(value) as JsonObject[string];
      }
    }

    const order = typeof entry.order === 'number' ? entry.order : 100;
    const secondaryKeys = stringArray(entry.keysecondary);
    const normalized: LorebookEntry = {
      keys: [...stringArray(entry.key)],
      content: typeof entry.content === 'string' ? entry.content : '',
      extensions: {
        [CCV3_COMPAT_KEY]: stExtras,
      },
      enabled: !entry.disable,
      insertion_order: order,
      use_regex: entry.useRegex === true,
      case_sensitive: entry.caseSensitive === true,
      constant: entry.constant === true,
      selective: entry.selective === true,
      secondary_keys: secondaryKeys,
      position: positionFromWorldInfo(entry.position),
      priority: order,
      id: typeof entry.uid === 'number' ? entry.uid : index,
      name: typeof entry.comment === 'string' ? entry.comment : '',
      comment: typeof entry.comment === 'string' ? entry.comment : '',
    };
    return normalized;
  });

  return {
    name: meta.name ?? '',
    description: meta.description ?? '',
    scan_depth: meta.scan_depth ?? 4,
    token_budget: meta.token_budget ?? 512,
    recursive_scanning: meta.recursive_scanning ?? false,
    extensions: cloneJson(meta.extensions ?? {}),
    entries: bookEntries,
  };
}

export function characterBookToWorldInfo(book: CharacterBook): WorldInfoEntryResult[] {
  return book.entries.map((entry, index) => {
    const compatValue = entry.extensions ? entry.extensions[CCV3_COMPAT_KEY] : undefined;
    const compat = isRecord(compatValue) ? cloneJson(compatValue) : {};
    const lowerKeys = entry.keys.map((key) => key.toLowerCase());
    const lowerSecondary = (entry.secondary_keys ?? []).map((key) => key.toLowerCase());
    const result: WorldInfoEntryResult = {
      ...compat,
      uid: entry.id ?? index,
      key: [...entry.keys],
      keysecondary: [...(entry.secondary_keys ?? [])],
      content: entry.content,
      comment: entry.comment ?? entry.name ?? '',
      disable: !entry.enabled,
      order: entry.insertion_order,
      position: worldInfoPositionFromEntry(entry.position),
      selective: entry.selective === true || (entry.secondary_keys?.length ?? 0) > 0,
      constant: entry.constant === true,
      caseSensitive: entry.case_sensitive === true,
      useRegex: entry.use_regex === true,
      lowerKeys,
      lowerSecondary,
    };
    return result;
  });
}

export function countEnabledBookEntries(book: CharacterBook | null | undefined): number {
  if (!book) return 0;
  return book.entries.filter((entry) => entry.enabled).length;
}
