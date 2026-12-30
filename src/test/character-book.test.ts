import { describe, expect, test } from 'vitest';
import {
  characterBookToWorldInfo,
  countEnabledBookEntries,
  worldInfoToCharacterBook,
  type WorldInfoEntryLike,
} from '../character-card/character-book.js';

const entries: WorldInfoEntryLike[] = [
  {
    uid: 7,
    key: ['Dragon', 'Wyrm'],
    keysecondary: ['fire'],
    content: 'Dragons breathe fire.',
    comment: 'Dragon entry',
    disable: false,
    order: 50,
    position: 0,
    selective: true,
    constant: false,
    caseSensitive: true,
    useRegex: false,
    probability: 100,
    group: 'lore',
  },
  {
    uid: 8,
    key: ['Castle'],
    keysecondary: [],
    content: 'A castle.',
    comment: 'Castle entry',
    disable: true,
    order: 20,
    position: 1,
  },
];

describe('character book conversion', () => {
  test('creates a one-way CCv3 snapshot without mutating source entries', () => {
    const original = JSON.stringify(entries);
    const book = worldInfoToCharacterBook(entries, { name: 'My World' });
    expect(JSON.stringify(entries)).toBe(original);
    expect(book.name).toBe('My World');
    expect(book.entries).toHaveLength(2);
    expect(book.entries[0].keys).toEqual(['Dragon', 'Wyrm']);
    expect(book.entries[0].secondary_keys).toEqual(['fire']);
    expect(book.entries[0].enabled).toBe(true);
    expect(book.entries[0].insertion_order).toBe(50);
    expect(book.entries[0].position).toBe('before_char');
    expect(book.entries[0].case_sensitive).toBe(true);
    expect(book.entries[0].use_regex).toBe(false);
    expect(book.entries[0].extensions.st_world_info_compat).toMatchObject({
      probability: 100,
      group: 'lore',
    });
    expect(book.entries[1].enabled).toBe(false);
    expect(book.entries[1].position).toBe('after_char');
  });

  test('converts back to SillyTavern-style entries with ST compatibility fields', () => {
    const book = worldInfoToCharacterBook(entries, { name: 'My World' });
    const restored = characterBookToWorldInfo(book);
    expect(restored[0].uid).toBe(7);
    expect(restored[0].key).toEqual(['Dragon', 'Wyrm']);
    expect(restored[0].keysecondary).toEqual(['fire']);
    expect(restored[0].disable).toBe(false);
    expect(restored[0].order).toBe(50);
    expect(restored[0].position).toBe(0);
    expect(restored[0].caseSensitive).toBe(true);
    expect(restored[0].useRegex).toBe(false);
    expect(restored[0].group).toBe('lore');
    expect(restored[1].disable).toBe(true);
    expect(restored[1].position).toBe(1);
  });

  test('counts enabled entries', () => {
    const book = worldInfoToCharacterBook(entries);
    expect(countEnabledBookEntries(book)).toBe(1);
    expect(countEnabledBookEntries(null)).toBe(0);
  });

  test('handles missing fields, string positions and convenience flags', () => {
    const source: WorldInfoEntryLike[] = [
      { position: '0', disable: true, useRegex: true, caseSensitive: true, constant: true },
      { position: '1', content: 'Only content', uid: 4 },
      { position: 42, content: 'Numeric position', uid: 4 },
    ];
    const snapshot = JSON.stringify(source);
    const book = worldInfoToCharacterBook(source);
    expect(book.entries[0]).toMatchObject({
      keys: [],
      content: '',
      enabled: false,
      position: 'before_char',
      use_regex: true,
      case_sensitive: true,
      constant: true,
      name: '',
      comment: '',
    });
    expect(book.entries[1].position).toBe('after_char');
    expect(book.entries[1].keys).toEqual([]);
    expect(book.entries[2].position).toBe(42);
    expect(book.entries[1].id).toBe(4);
    expect(book.entries[2].id).toBe(4);
    expect(JSON.stringify(source)).toBe(snapshot);
  });

  test('preserves unknown ST fields through the compatibility extension', () => {
    type ExtendedWorldInfoEntry = WorldInfoEntryLike & {
      customNested?: { mode: string; count: number };
      customList?: string[];
    };
    const source: ExtendedWorldInfoEntry[] = [
      {
        uid: 1,
        key: ['alpha'],
        content: 'Alpha',
        customNested: { mode: 'keep', count: 2 },
        customList: ['a', 'b'],
        probability: 75,
      },
    ];
    const snapshot = JSON.stringify(source);
    const book = worldInfoToCharacterBook(source);
    const compat = book.entries[0].extensions.st_world_info_compat;
    expect(compat).toMatchObject({
      customNested: { mode: 'keep', count: 2 },
      customList: ['a', 'b'],
      probability: 75,
    });
    const restored = characterBookToWorldInfo(book);
    expect(restored[0].customNested).toEqual({ mode: 'keep', count: 2 });
    expect(restored[0].customList).toEqual(['a', 'b']);
    expect(restored[0].probability).toBe(75);
    expect(JSON.stringify(source)).toBe(snapshot);
  });
});
