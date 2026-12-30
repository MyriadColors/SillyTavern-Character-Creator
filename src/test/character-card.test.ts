import { describe, expect, test } from 'vitest';
import {
  cardToSillyTavernExport,
  cardToSession,
  createDefaultMetadata,
  mergeCharacterWithCard,
  sessionToCard,
} from '../character-card/convert.js';
import { parseCharacterCard, CharacterCardParseError } from '../character-card/parse.js';
import type { CharacterCardV3 } from '../character-card/types.js';
import type { Session } from '../generate.js';

const makeSession = (overrides: Partial<Session> = {}): Session => ({
  selectedCharacterIndexes: [],
  selectedWorldNames: [],
  fields: {
    name: { label: 'Name', prompt: '', value: 'Alice' },
    description: { label: 'Description', prompt: '', value: 'Desc' },
    personality: { label: 'Personality', prompt: '', value: 'Kind' },
    scenario: { label: 'Scenario', prompt: '', value: 'Castle' },
    first_mes: { label: 'First Message', prompt: '', value: 'Hello' },
    mes_example: { label: 'Example Dialogue', prompt: '', value: '<START>' },
    alternate_greetings_1: { label: 'Alt 1', prompt: '', value: 'Hi' },
  },
  draftFields: {},
  lastLoadedCharacterId: '',
  metadata: {
    ...createDefaultMetadata(),
    creator: 'Author',
    tags: ['fantasy'],
    system_prompt: 'Be nice',
    post_history_instructions: 'Stay in character',
    creator_notes: 'Notes',
    group_only_greetings: ['Group hello'],
  },
  assets: [{ type: 'icon', uri: 'embeded://assets/icon/main.png', name: 'main', ext: 'png' }],
  characterBook: {
    name: 'Book',
    extensions: {},
    entries: [
      {
        keys: ['sword'],
        content: 'A sword',
        extensions: {},
        enabled: true,
        insertion_order: 10,
        use_regex: false,
      },
    ],
  },
  ...overrides,
});

const makeCard = (): CharacterCardV3 => ({
  spec: 'chara_card_v3',
  spec_version: '3.0',
  future_root: { keep: true },
  data: {
    name: 'Alice',
    description: 'Desc',
    personality: 'Kind',
    scenario: 'Castle',
    first_mes: 'Hello',
    mes_example: '<START>',
    creator_notes: 'Notes',
    system_prompt: 'Be nice',
    post_history_instructions: 'Stay in character',
    alternate_greetings: ['Hi'],
    tags: ['fantasy'],
    creator: 'Author',
    character_version: '1.2',
    extensions: { custom: { value: 1 } },
    group_only_greetings: ['Group hello'],
    future_data: 'keep me',
    source: ['https://example.com/card'],
    creation_date: 100,
    modification_date: 200,
    assets: [{ type: 'icon', uri: 'embeded://assets/icon/main.png', name: 'main', ext: 'png', extra: 'x' }],
    character_book: {
      name: 'Book',
      extensions: {},
      entries: [
        {
          keys: ['sword'],
          content: 'A sword',
          extensions: { keep: true },
          enabled: true,
          insertion_order: 10,
          use_regex: false,
        },
      ],
    },
  },
});

describe('CCv3 parsing', () => {
  test('normalizes CCv3 and preserves unknown fields', () => {
    const result = parseCharacterCard(makeCard());
    expect(result.sourceFormat).toBe('v3');
    expect(result.card.spec).toBe('chara_card_v3');
    expect(result.card.data.future_data).toBe('keep me');
    expect(result.card.future_root).toEqual({ keep: true });
    expect(result.card.data.extensions).toEqual({ custom: { value: 1 } });
    expect(result.card.data.character_book?.entries[0].extensions).toEqual({ keep: true });
    expect(result.warnings).toEqual([]);
  });

  test('upgrades CCv2 and legacy flat shapes with warnings', () => {
    const v2 = parseCharacterCard({
      spec: 'chara_card_v2',
      spec_version: '2.0',
      data: {
        name: 'Bob',
        description: 'V2 desc',
        tags: ['a'],
        alternate_greetings: ['Alt'],
      },
    });
    expect(v2.sourceFormat).toBe('v2');
    expect(v2.card.data.name).toBe('Bob');
    expect(v2.card.data.group_only_greetings).toEqual([]);
    expect(v2.warnings.some((warning) => warning.includes('CCv2'))).toBe(true);

    const flat = parseCharacterCard({
      name: 'Flat',
      description: 'Legacy',
      first_mes: 'Hi',
      creatorcomment: 'Legacy notes',
      tags: ['legacy'],
    });
    expect(flat.sourceFormat).toBe('legacy');
    expect(flat.card.data.name).toBe('Flat');
    expect(flat.card.data.creator_notes).toBe('Legacy notes');
    expect(flat.card.data.tags).toEqual(['legacy']);
  });

  test('warns on newer spec versions without rejecting them', () => {
    const input = makeCard();
    const newer = { ...input, spec_version: '3.5' };
    const result = parseCharacterCard(newer);
    expect(result.warnings.some((warning) => warning.includes('newer than 3.0'))).toBe(true);
    expect(result.card.data.name).toBe('Alice');
  });

  test('reads SillyTavern character objects that keep core fields at top level', () => {
    const result = parseCharacterCard({
      name: 'ST Char',
      description: 'Top level description',
      first_mes: 'Top level greeting',
      data: { alternate_greetings: ['Alt'] },
    });
    expect(result.card.data.name).toBe('ST Char');
    expect(result.card.data.description).toBe('Top level description');
    expect(result.card.data.first_mes).toBe('Top level greeting');
    expect(result.card.data.alternate_greetings).toEqual(['Alt']);
  });

  test('rejects malformed cards', () => {
    expect(() => parseCharacterCard(null)).toThrow(CharacterCardParseError);
    expect(() => parseCharacterCard({ spec: 'chara_card_v3' })).toThrow(CharacterCardParseError);
  });
});

describe('CCv3 conversions', () => {
  test('sessionToCard produces a complete CCv3 card', () => {
    const card = sessionToCard(makeSession(), null, 500);
    expect(card.spec).toBe('chara_card_v3');
    expect(card.spec_version).toBe('3.0');
    expect(card.data.name).toBe('Alice');
    expect(card.data.alternate_greetings).toEqual(['Hi']);
    expect(card.data.creator_notes).toBe('Notes');
    expect(card.data.system_prompt).toBe('Be nice');
    expect(card.data.post_history_instructions).toBe('Stay in character');
    expect(card.data.group_only_greetings).toEqual(['Group hello']);
    expect(card.data.tags).toEqual(['fantasy']);
    expect(card.data.extensions).toEqual({});
    expect(card.data.creation_date).toBe(500);
    expect(card.data.modification_date).toBe(500);
    expect(card.data.character_book?.name).toBe('Book');
    expect(card.data.assets?.[0].uri).toBe('embeded://assets/icon/main.png');
  });

  test('sessionToCard preserves base card extras and updates modification date', () => {
    const base = makeCard();
    const session = makeSession({
      metadata: { ...createDefaultMetadata(), creator_notes: 'Updated notes', tags: ['new'] },
      characterBook: undefined,
    });
    const card = sessionToCard(session, base, 900);
    expect(card.future_root).toEqual({ keep: true });
    expect(card.data.future_data).toBe('keep me');
    expect(card.data.extensions).toEqual({ custom: { value: 1 } });
    expect(card.data.character_book?.entries[0].extensions).toEqual({ keep: true });
    expect(card.data.source).toEqual(['https://example.com/card']);
    expect(card.data.creation_date).toBe(100);
    expect(card.data.modification_date).toBe(900);
    expect(card.data.creator_notes).toBe('Updated notes');
    expect(card.data.tags).toEqual(['new']);
    expect(base.data.modification_date).toBe(200);
  });

  test('explicitly clearing the character book removes it from export', () => {
    const card = sessionToCard(makeSession({ characterBook: null }), makeCard(), 900);
    expect(card.data.character_book).toBeUndefined();
  });

  test('cardToSession restores metadata, greetings, book, assets and base card', () => {
    const loaded = cardToSession(makeCard());
    expect(loaded.fields.name.value).toBe('Alice');
    expect(loaded.fields.alternate_greetings_1.value).toBe('Hi');
    expect(loaded.metadata.tags).toEqual(['fantasy']);
    expect(loaded.metadata.character_version).toBe('1.2');
    expect(loaded.characterBook?.name).toBe('Book');
    expect(loaded.assets).toHaveLength(1);
    expect(loaded.baseCard.data.future_data).toBe('keep me');
  });

  test('SillyTavern export has complete data and legacy top-level fields', () => {
    const exported = cardToSillyTavernExport(makeCard(), 'alice.png');
    expect(exported.name).toBe('Alice');
    expect(exported.creatorcomment).toBe('Notes');
    expect(exported.avatar).toBe('alice.png');
    expect(exported.data.name).toBe('Alice');
    expect(exported.data.system_prompt).toBe('Be nice');
    expect(exported.data.group_only_greetings).toEqual(['Group hello']);
    expect(exported.data.avatar).toBe('alice.png');
  });

  test('mergeCharacterWithCard keeps runtime fields and replaces data', () => {
    const merged = mergeCharacterWithCard(
      { avatar: 'alice.png', name: 'Old', chat: 'chat-id' },
      makeCard(),
    );
    expect(merged.avatar).toBe('alice.png');
    expect(merged.chat).toBe('chat-id');
    expect(merged.data.name).toBe('Alice');
    expect(merged.name).toBe('Alice');
  });
});
