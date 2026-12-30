import type { Session, CharacterField } from '../generate.js';
import {
  createDefaultCharacterFields,
  createDefaultMetadata,
  type CharacterSessionMetadata,
} from '../character-card/convert.js';
import { cloneJson, isRecord } from '../character-card/parse.js';
import type { CharacterAsset, CharacterBook, CharacterCardV3 } from '../character-card/types.js';

function normalizeFields(value: unknown): Record<string, CharacterField> {
  const fields = createDefaultCharacterFields();
  if (!isRecord(value)) return fields;
  for (const [key, raw] of Object.entries(value)) {
    if (!isRecord(raw)) continue;
    const existing = fields[key];
    const fallbackLabel = existing?.label ?? key;
    fields[key] = {
      value: typeof raw.value === 'string' ? raw.value : '',
      prompt: typeof raw.prompt === 'string' ? raw.prompt : '',
      label: typeof raw.label === 'string' && raw.label.length > 0 ? raw.label : fallbackLabel,
    };
  }
  return fields;
}

function normalizeFieldGroup(value: unknown): Record<string, CharacterField> {
  const fields: Record<string, CharacterField> = {};
  if (!isRecord(value)) return fields;
  for (const [key, raw] of Object.entries(value)) {
    if (!isRecord(raw)) continue;
    fields[key] = {
      value: typeof raw.value === 'string' ? raw.value : '',
      prompt: typeof raw.prompt === 'string' ? raw.prompt : '',
      label: typeof raw.label === 'string' && raw.label.length > 0 ? raw.label : key,
    };
  }
  return fields;
}

function normalizeMetadata(value: unknown): CharacterSessionMetadata {
  const metadata = createDefaultMetadata();
  if (!isRecord(value)) return metadata;
  metadata.creator_notes = typeof value.creator_notes === 'string' ? value.creator_notes : '';
  metadata.creator = typeof value.creator === 'string' ? value.creator : '';
  metadata.character_version = typeof value.character_version === 'string' ? value.character_version : '';
  metadata.nickname = typeof value.nickname === 'string' ? value.nickname : '';
  metadata.system_prompt = typeof value.system_prompt === 'string' ? value.system_prompt : '';
  metadata.post_history_instructions =
    typeof value.post_history_instructions === 'string' ? value.post_history_instructions : '';
  metadata.tags = Array.isArray(value.tags)
    ? value.tags.filter((item): item is string => typeof item === 'string')
    : [];
  metadata.group_only_greetings = Array.isArray(value.group_only_greetings)
    ? value.group_only_greetings.filter((item): item is string => typeof item === 'string')
    : [];
  metadata.source = Array.isArray(value.source)
    ? value.source.filter((item): item is string => typeof item === 'string')
    : [];
  const multilingual: Record<string, string> = {};
  if (isRecord(value.creator_notes_multilingual)) {
    for (const [language, text] of Object.entries(value.creator_notes_multilingual)) {
      if (typeof text === 'string') multilingual[language] = text;
    }
  }
  metadata.creator_notes_multilingual = multilingual;
  return metadata;
}

function normalizeAssets(value: unknown): CharacterAsset[] {
  if (!Array.isArray(value)) return [];
  const assets: CharacterAsset[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    if (
      typeof item.type !== 'string' ||
      typeof item.uri !== 'string' ||
      typeof item.name !== 'string' ||
      typeof item.ext !== 'string'
    ) {
      continue;
    }
    assets.push(cloneJson(item) as CharacterAsset);
  }
  return assets;
}

function normalizeCharxExtras(value: unknown): Record<string, string> | undefined {
  if (!isRecord(value)) return undefined;
  const extras: Record<string, string> = {};
  for (const [path, encoded] of Object.entries(value)) {
    if (typeof encoded === 'string') extras[path] = encoded;
  }
  return Object.keys(extras).length > 0 ? extras : undefined;
}

export function createEmptySession(): Session {
  return {
    selectedCharacterIndexes: [],
    selectedWorldNames: [],
    fields: createDefaultCharacterFields(),
    draftFields: {},
    lastLoadedCharacterId: '',
    metadata: createDefaultMetadata(),
    assets: [],
  };
}

export function normalizeLoadedSession(saved: unknown): Session {
  const session = createEmptySession();
  if (!isRecord(saved)) return session;

  session.fields = normalizeFields(saved.fields);
  session.draftFields = normalizeFieldGroup(saved.draftFields);
  if (Array.isArray(saved.selectedCharacterIndexes)) {
    session.selectedCharacterIndexes = saved.selectedCharacterIndexes.filter(
      (item): item is string => typeof item === 'string',
    );
  }
  if (Array.isArray(saved.selectedWorldNames)) {
    session.selectedWorldNames = saved.selectedWorldNames.filter((item): item is string => typeof item === 'string');
  }
  if (typeof saved.lastLoadedCharacterId === 'string') session.lastLoadedCharacterId = saved.lastLoadedCharacterId;
  if (isRecord(saved.metadata)) session.metadata = normalizeMetadata(saved.metadata);
  if (saved.characterBook === null) session.characterBook = null;
  else if (isRecord(saved.characterBook)) session.characterBook = cloneJson(saved.characterBook) as CharacterBook;
  if (saved.assets !== undefined) session.assets = normalizeAssets(saved.assets);
  if (isRecord(saved.baseCard)) session.baseCard = cloneJson(saved.baseCard) as CharacterCardV3;
  const extras = normalizeCharxExtras(saved.charxExtras);
  if (extras) session.charxExtras = extras;
  if (typeof saved.id === 'string') session.id = saved.id;
  if (typeof saved.name === 'string') session.name = saved.name;
  return session;
}
