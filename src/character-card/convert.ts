import type { Session, CharacterField } from '../generate.js';
import { CHARACTER_FIELDS, CHARACTER_LABELS } from './fields.js';
import { cloneJson, isRecord, parseCharacterCard } from './parse.js';
import type {
  CharacterAsset,
  CharacterBook,
  CharacterCardV3,
  CharacterData,
  JsonObject,
} from './types.js';

export interface CharacterSessionMetadata {
  creator_notes: string;
  creator: string;
  character_version: string;
  nickname: string;
  tags: string[];
  system_prompt: string;
  post_history_instructions: string;
  group_only_greetings: string[];
  source: string[];
  creator_notes_multilingual: Record<string, string>;
}

export interface CardSessionData {
  fields: Record<string, CharacterField>;
  draftFields: Record<string, CharacterField>;
  metadata: CharacterSessionMetadata;
  characterBook?: CharacterBook | null;
  assets: CharacterAsset[];
  baseCard: CharacterCardV3;
}

export interface SillyTavernCardExport {
  name: string;
  description: string;
  personality: string;
  scenario: string;
  first_mes: string;
  mes_example: string;
  creatorcomment: string;
  tags: string[];
  avatar: string;
  data: CharacterData & { avatar?: string };
  spec: 'chara_card_v3';
  spec_version: '3.0';
  [key: string]: unknown;
}

export function createDefaultMetadata(): CharacterSessionMetadata {
  return {
    creator_notes: '',
    creator: '',
    character_version: '',
    nickname: '',
    tags: [],
    system_prompt: '',
    post_history_instructions: '',
    group_only_greetings: [],
    source: [],
    creator_notes_multilingual: {},
  };
}

export function createDefaultCharacterFields(): Record<string, CharacterField> {
  const fields: Record<string, CharacterField> = {};
  for (const field of CHARACTER_FIELDS) {
    fields[field] = { value: '', prompt: '', label: CHARACTER_LABELS[field] };
  }
  return fields;
}

export function greetingValuesFromSession(session: Pick<Session, 'fields'>): string[] {
  return Object.keys(session.fields)
    .filter((key) => key.startsWith('alternate_greetings_'))
    .sort((a, b) => {
      const aIndex = Number.parseInt(a.split('_')[2] ?? '0', 10);
      const bIndex = Number.parseInt(b.split('_')[2] ?? '0', 10);
      return aIndex - bIndex;
    })
    .map((key) => session.fields[key]?.value ?? '')
    .filter((value) => value.trim() !== '');
}

function emptyData(): CharacterData {
  return {
    name: '',
    description: '',
    personality: '',
    scenario: '',
    first_mes: '',
    mes_example: '',
    creator_notes: '',
    system_prompt: '',
    post_history_instructions: '',
    alternate_greetings: [],
    tags: [],
    creator: '',
    character_version: '',
    extensions: {},
    group_only_greetings: [],
  };
}

function cloneAsset(asset: CharacterAsset): CharacterAsset {
  return cloneJson(asset);
}

function cloneBook(book: CharacterBook): CharacterBook {
  return cloneJson(book);
}

export function sessionToCard(
  session: Session,
  baseCard?: CharacterCardV3 | null,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): CharacterCardV3 {
  const base = baseCard ? cloneJson(baseCard) : null;
  const metadata = { ...createDefaultMetadata(), ...(session.metadata ?? {}) };
  const data: CharacterData = base ? { ...emptyData(), ...base.data } : emptyData();
  if (base?.data.creator_notes_multilingual) {
    data.creator_notes_multilingual = { ...base.data.creator_notes_multilingual };
  }

  data.name = session.fields.name?.value ?? '';
  data.description = session.fields.description?.value ?? '';
  data.personality = session.fields.personality?.value ?? '';
  data.scenario = session.fields.scenario?.value ?? '';
  data.first_mes = session.fields.first_mes?.value ?? '';
  data.mes_example = session.fields.mes_example?.value ?? '';
  data.alternate_greetings = greetingValuesFromSession(session);

  data.creator_notes = metadata.creator_notes;
  data.creator = metadata.creator;
  data.character_version = metadata.character_version;
  data.tags = [...metadata.tags];
  data.system_prompt = metadata.system_prompt;
  data.post_history_instructions = metadata.post_history_instructions;
  data.group_only_greetings = [...metadata.group_only_greetings];
  data.creator_notes_multilingual = { ...metadata.creator_notes_multilingual };

  if (metadata.nickname.trim() !== '') data.nickname = metadata.nickname;
  else delete data.nickname;

  if (base?.data.source !== undefined) {
    data.source = [...base.data.source];
  } else if (metadata.source.length > 0) {
    data.source = [...metadata.source];
  }

  if (session.characterBook !== undefined) {
    if (session.characterBook === null) delete data.character_book;
    else data.character_book = cloneBook(session.characterBook);
  }

  const assets = session.assets ?? base?.data.assets;
  if (assets !== undefined) {
    data.assets = assets.map(cloneAsset);
  }

  if (data.creation_date === undefined) {
    const baseCreation = base?.data.creation_date;
    data.creation_date = typeof baseCreation === 'number' ? baseCreation : nowSeconds;
  }
  data.modification_date = nowSeconds;

  const result: CharacterCardV3 = {
    ...(base ?? {}),
    spec: 'chara_card_v3',
    spec_version: '3.0',
    data,
  };
  return result;
}

export function cardToSession(cardInput: CharacterCardV3): CardSessionData {
  const card = cloneJson(cardInput);
  const fields = createDefaultCharacterFields();

  for (const field of CHARACTER_FIELDS) {
    const value = card.data[field] ?? card[field];
    fields[field] = {
      value: typeof value === 'string' ? value : '',
      prompt: '',
      label: CHARACTER_LABELS[field],
    };
  }

  const greetings = Array.isArray(card.data.alternate_greetings) ? card.data.alternate_greetings : [];
  greetings.forEach((value, index) => {
    const key = `alternate_greetings_${index + 1}`;
    fields[key] = { value, prompt: '', label: `Alternate Greeting ${index + 1}` };
  });

  const metadata: CharacterSessionMetadata = {
    creator_notes: typeof card.data.creator_notes === 'string' ? card.data.creator_notes : '',
    creator: typeof card.data.creator === 'string' ? card.data.creator : '',
    character_version: typeof card.data.character_version === 'string' ? card.data.character_version : '',
    nickname: typeof card.data.nickname === 'string' ? card.data.nickname : '',
    tags: Array.isArray(card.data.tags) ? [...card.data.tags] : [],
    system_prompt: typeof card.data.system_prompt === 'string' ? card.data.system_prompt : '',
    post_history_instructions:
      typeof card.data.post_history_instructions === 'string' ? card.data.post_history_instructions : '',
    group_only_greetings: Array.isArray(card.data.group_only_greetings)
      ? [...card.data.group_only_greetings]
      : [],
    source: Array.isArray(card.data.source) ? [...card.data.source] : [],
    creator_notes_multilingual:
      isRecord(card.data.creator_notes_multilingual) && card.data.creator_notes_multilingual !== null
        ? { ...card.data.creator_notes_multilingual }
        : {},
  };

  const assets = Array.isArray(card.data.assets) ? card.data.assets.map(cloneAsset) : [];
  const characterBook = card.data.character_book ? cloneBook(card.data.character_book) : undefined;

  return {
    fields,
    draftFields: {},
    metadata,
    characterBook,
    assets,
    baseCard: card,
  };
}

export function cardToSillyTavernExport(card: CharacterCardV3, avatar = 'none'): SillyTavernCardExport {
  const cloned = cloneJson(card);
  return {
    ...cloned,
    name: cloned.data.name,
    description: cloned.data.description,
    personality: cloned.data.personality,
    scenario: cloned.data.scenario,
    first_mes: cloned.data.first_mes,
    mes_example: cloned.data.mes_example,
    creatorcomment: cloned.data.creator_notes,
    tags: [...cloned.data.tags],
    avatar,
    data: {
      ...cloned.data,
      avatar,
      extensions: { ...cloned.data.extensions } as JsonObject,
    },
    spec: 'chara_card_v3',
    spec_version: '3.0',
  };
}

export function mergeCharacterWithCard<T extends { avatar?: string }>(
  loadedCharacter: T,
  card: CharacterCardV3,
): SillyTavernCardExport & T {
  const avatar = typeof loadedCharacter.avatar === 'string' ? loadedCharacter.avatar : 'none';
  return {
    ...cloneJson(loadedCharacter),
    ...cardToSillyTavernExport(card, avatar),
  };
}

export function normalizeCardForSillyTavern(input: unknown): CharacterCardV3 {
  return parseCharacterCard(input).card;
}
