import { describe, expect, test } from 'vitest';
import {
  cardToSession,
  createDefaultMetadata,
  greetingValuesFromSession,
  sessionToCard,
} from '../character-card/convert.js';
import { parseCardJsonText, parseCharacterCard } from '../character-card/parse.js';
import type { CharacterCardV3 } from '../character-card/types.js';
import type { Session } from '../generate.js';

function makeCard(): CharacterCardV3 {
  return {
    spec: 'chara_card_v3',
    spec_version: '3.0',
    data: {
      name: 'Alice',
      description: 'Desc',
      personality: 'Kind',
      scenario: 'Castle',
      first_mes: 'Hello',
      mes_example: '<START>',
      creator_notes: 'Notes',
      system_prompt: 'System',
      post_history_instructions: 'Post',
      alternate_greetings: ['Alt'],
      tags: ['tag'],
      creator: 'Author',
      character_version: '1.0',
      extensions: { custom: { keep: true } },
      group_only_greetings: ['Group'],
      source: ['https://example.com/card'],
      creation_date: 100,
      modification_date: 200,
      assets: [{ type: 'icon', uri: 'embeded://assets/icon/main.png', name: 'main', ext: 'png' }],
      character_book: {
        name: 'Book',
        extensions: { keep: true },
        entries: [
          {
            keys: ['key'],
            content: 'Content',
            extensions: {},
            enabled: true,
            insertion_order: 10,
            use_regex: false,
          },
        ],
      },
      future_data: { keep: true },
    },
    future_root: ['keep'],
  };
}

function makeSession(overrides: Partial<Session> = {}): Session {
  return {
    selectedCharacterIndexes: [],
    selectedWorldNames: [],
    fields: {
      name: { label: 'Name', prompt: '', value: 'Alice' },
      description: { label: 'Description', prompt: '', value: 'Desc' },
      personality: { label: 'Personality', prompt: '', value: 'Kind' },
      scenario: { label: 'Scenario', prompt: '', value: 'Castle' },
      first_mes: { label: 'First Message', prompt: '', value: 'Hello' },
      mes_example: { label: 'Example Dialogue', prompt: '', value: '<START>' },
      alternate_greetings_1: { label: 'Alt 1', prompt: '', value: 'Alt' },
    },
    draftFields: {},
    lastLoadedCharacterId: '',
    metadata: { ...createDefaultMetadata(), creator: 'Author', tags: ['tag'] },
    assets: [{ type: 'icon', uri: 'embeded://assets/icon/main.png', name: 'main', ext: 'png' }],
    ...overrides,
  };
}

describe('CCv3 parser hardening', () => {
  test('normalizes wrong field types without throwing and keeps valid siblings', () => {
    const result = parseCharacterCard({
      spec: 'chara_card_v3',
      spec_version: '3.0',
      data: {
        name: 42,
        description: ['bad'],
        tags: 'not-an-array',
        extensions: 'not-an-object',
        alternate_greetings: [1, 'valid greeting', null],
        nickname: 7,
        source: 'not-an-array',
        creation_date: 'yesterday',
        modification_date: null,
        creator_notes_multilingual: ['bad'],
        assets: [
          null,
          { type: 'icon', uri: 'https://example.com/icon.png', name: 'valid', ext: '.PNG', extra: 'x' },
          { type: 1, uri: 'x', name: 'bad', ext: 'png' },
        ],
        character_book: {
          name: 5,
          scan_depth: 'deep',
          extensions: 'bad',
          entries: [
            null,
            {
              keys: 'not-keys',
              content: 9,
              extensions: 'bad',
              secondary_keys: 'bad',
              position: 'bad',
              case_sensitive: 'yes',
              priority: 'high',
            },
            { keys: ['k'], content: 'Valid', use_regex: true, priority: 3, position: 2 },
          ],
        },
      },
    });
    expect(result.card.data.name).toBe('');
    expect(result.card.data.description).toBe('');
    expect(result.card.data.tags).toEqual([]);
    expect(result.card.data.extensions).toEqual({});
    expect(result.card.data.alternate_greetings).toEqual(['valid greeting']);
    expect(result.card.data.nickname).toBeUndefined();
    expect(result.card.data.source).toEqual([]);
    expect(result.card.data.creation_date).toBeUndefined();
    expect(result.card.data.modification_date).toBeUndefined();
    expect(result.card.data.creator_notes_multilingual).toBeUndefined();
    expect(result.card.data.assets).toHaveLength(1);
    expect(result.card.data.assets?.[0]).toMatchObject({
      name: 'valid',
      ext: 'png',
      extra: 'x',
    });
    const book = result.card.data.character_book;
    expect(book?.name).toBeUndefined();
    expect(book?.scan_depth).toBeUndefined();
    expect(book?.extensions).toEqual({});
    expect(book?.entries).toHaveLength(1);
    expect(book?.entries[0].content).toBe('Valid');
    expect(book?.entries[0].use_regex).toBe(true);
    expect(book?.entries[0].priority).toBe(3);
    expect(book?.entries[0].position).toBe(2);
    expect(result.warnings.length).toBeGreaterThan(5);
  });

  test('ignores malformed assets and character books instead of retaining invalid values', () => {
    const result = parseCharacterCard({
      spec: 'chara_card_v3',
      spec_version: '3.0',
      data: { name: 'X', assets: 'bad', character_book: null },
    });
    expect(result.card.data.assets).toBeUndefined();
    expect(result.card.data.character_book).toBeUndefined();
    expect(result.warnings.some((warning) => warning.includes('assets'))).toBe(true);

    const invalidBook = parseCharacterCard({
      spec: 'chara_card_v3',
      spec_version: '3.0',
      data: { name: 'X', character_book: 'bad' },
    });
    expect(invalidBook.card.data.character_book).toBeUndefined();
    expect(invalidBook.warnings.some((warning) => warning.includes('character_book'))).toBe(true);
  });

  test('handles partial cards with defaults and does not mutate input', () => {
    const input = { spec: 'chara_card_v3', spec_version: '3.0', data: { name: 'Only Name' } };
    const snapshot = JSON.stringify(input);
    const result = parseCharacterCard(input);
    expect(result.card.data.name).toBe('Only Name');
    expect(result.card.data.description).toBe('');
    expect(result.card.data.alternate_greetings).toEqual([]);
    expect(result.card.data.tags).toEqual([]);
    expect(result.card.data.extensions).toEqual({});
    expect(result.card.data.group_only_greetings).toEqual([]);
    expect(result.card.data.assets).toBeUndefined();
    expect(result.card.data.character_book).toBeUndefined();
    expect(JSON.stringify(input)).toBe(snapshot);
  });

  test('prefers data fields and falls back to top-level fields when data is missing', () => {
    const result = parseCharacterCard({
      spec: 'chara_card_v3',
      spec_version: '3.0',
      name: 'Top Name',
      description: 'Top Description',
      data: { name: 'Data Name' },
    });
    expect(result.card.data.name).toBe('Data Name');
    expect(result.card.data.description).toBe('Top Description');
  });

  test('handles spec_version variants deterministically', () => {
    const newer = parseCharacterCard({
      spec: 'chara_card_v3',
      spec_version: '4.0',
      data: { name: 'Newer' },
    });
    expect(newer.warnings.some((warning) => warning.includes('newer than 3.0'))).toBe(true);

    const numeric = parseCharacterCard({
      spec: 'chara_card_v3',
      spec_version: 4,
      data: { name: 'Numeric' },
    });
    expect(numeric.warnings.some((warning) => warning.includes('newer than 3.0'))).toBe(true);

    for (const specVersion of ['3', '3.0', '3.1', ' 3.5 ', '3.x', '3.1.2', 'abc', '']) {
      const result = parseCharacterCard({
        spec: 'chara_card_v3',
        spec_version: specVersion,
        data: { name: 'Version' },
      });
      const warnsNewer = result.warnings.some((warning) => warning.includes('newer than 3.0'));
      expect(warnsNewer).toBe(specVersion.trim() === '3.1' || specVersion.trim() === '3.5');
    }
  });

  test('preserves unknown fields and keeps prototype-pollution keys as own properties', () => {
    const parsed = parseCardJsonText(
      '{"spec":"chara_card_v3","spec_version":"3.0","__proto__":{"polluted":"root"},"data":{"name":"Proto","__proto__":{"polluted":"data"},"extensions":{"__proto__":{"polluted":"ext"},"safe":1},"future":{"keep":true}}}',
    );
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.getPrototypeOf(parsed.card)).toBe(Object.prototype);
    expect(Object.getPrototypeOf(parsed.card.data)).toBe(Object.prototype);
    expect(Object.getPrototypeOf(parsed.card.data.extensions)).toBe(Object.prototype);
    const rootProto = Object.getOwnPropertyDescriptor(parsed.card, '__proto__');
    expect(rootProto?.value).toEqual({ polluted: 'root' });
    const dataProto = Object.getOwnPropertyDescriptor(parsed.card.data, '__proto__');
    expect(dataProto?.value).toEqual({ polluted: 'data' });
    expect(parsed.card.data.extensions['__proto__']).toEqual({ polluted: 'ext' });
    expect(parsed.card.data.extensions.safe).toBe(1);
    expect(parsed.card.data.future).toEqual({ keep: true });
  });
});

describe('CCv3 conversion hardening', () => {
  test('orders more than nine alternate greetings numerically', () => {
    const fields: Session['fields'] = {
      name: { label: 'Name', prompt: '', value: 'Alice' },
    };
    for (let index = 1; index <= 12; index += 1) {
      fields[`alternate_greetings_${index}`] = {
        label: `Alt ${index}`,
        prompt: '',
        value: `greeting-${index}`,
      };
    }
    const values = greetingValuesFromSession({ fields });
    expect(values[0]).toBe('greeting-1');
    expect(values[1]).toBe('greeting-2');
    expect(values[9]).toBe('greeting-10');
    expect(values[11]).toBe('greeting-12');
  });

  test('removing all assets does not resurrect base card assets', () => {
    const base = makeCard();
    const card = sessionToCard(makeSession({ assets: [] }), base, 500);
    expect(card.data.assets).toEqual([]);
    expect(base.data.assets).toHaveLength(1);
  });

  test('clearing metadata does not clear unrelated card data or mutate base', () => {
    const base = makeCard();
    const before = JSON.stringify(base);
    const card = sessionToCard(
      makeSession({
        metadata: { ...createDefaultMetadata(), creator_notes: 'New' },
        characterBook: undefined,
        assets: undefined,
      }),
      base,
      600,
    );
    expect(card.data.creator_notes).toBe('New');
    expect(card.data.system_prompt).toBe('');
    expect(card.data.extensions).toEqual({ custom: { keep: true } });
    expect(card.data.future_data).toEqual({ keep: true });
    expect(card.data.character_book?.entries[0].content).toBe('Content');
    expect(card.data.assets).toHaveLength(1);
    expect(card.data.creation_date).toBe(100);
    expect(card.data.modification_date).toBe(600);
    expect(card.future_root).toEqual(['keep']);
    expect(JSON.stringify(base)).toBe(before);
  });

  test('cardToSession does not mutate its input and defaults missing optional arrays', () => {
    const input = makeCard();
    const snapshot = JSON.stringify(input);
    const session = cardToSession(input);
    expect(session.metadata.tags).toEqual(['tag']);
    expect(session.metadata.group_only_greetings).toEqual(['Group']);
    expect(session.assets).toHaveLength(1);
    expect(JSON.stringify(input)).toBe(snapshot);
    session.assets?.push({ type: 'x', uri: 'x', name: 'x', ext: 'png' });
    expect(input.data.assets).toHaveLength(1);
  });
});
