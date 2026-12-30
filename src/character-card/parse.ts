import type {
  CharacterAsset,
  CharacterBook,
  CharacterCardParseResult,
  CharacterCardV3,
  CharacterData,
  JsonObject,
  JsonValue,
  LorebookEntry,
  LorebookPosition,
} from './types.js';

export class CharacterCardParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CharacterCardParseError';
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function setOwnProperty(target: Record<string, unknown>, key: string, value: unknown): void {
  Object.defineProperty(target, key, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}

export function cloneJson<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => cloneJson(item)) as T;
  }
  if (isRecord(value)) {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      if (item === undefined) continue;
      setOwnProperty(result, key, cloneJson(item));
    }
    return result as T;
  }
  return value;
}

function asFiniteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function asStringArray(value: unknown, fieldName: string, warnings: string[]): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) {
    warnings.push(`Expected "${fieldName}" to be an array of strings; using an empty array.`);
    return [];
  }
  const result: string[] = [];
  for (const item of value) {
    if (typeof item === 'string') result.push(item);
  }
  if (result.length !== value.length) {
    warnings.push(`Some entries in "${fieldName}" were not strings and were ignored.`);
  }
  return result;
}

function asJsonObject(value: unknown, fieldName: string, warnings: string[]): JsonObject {
  if (value === undefined || value === null) return {};
  if (!isRecord(value)) {
    warnings.push(`Expected "${fieldName}" to be an object; using an empty object.`);
    return {};
  }
  return cloneJson(value) as JsonObject;
}

function parseStringMap(value: unknown, fieldName: string, warnings: string[]): Record<string, string> | undefined {
  if (value === undefined || value === null) return undefined;
  if (!isRecord(value)) {
    warnings.push(`Expected "${fieldName}" to be an object of strings; ignoring it.`);
    return undefined;
  }
  const result: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === 'string') {
      Object.defineProperty(result, key, {
        value: item,
        enumerable: true,
        writable: true,
        configurable: true,
      });
    } else {
      warnings.push(`Ignored non-string "${fieldName}.${key}".`);
    }
  }
  return result;
}

function normalizePosition(value: unknown): LorebookPosition | undefined {
  if (value === 'before_char' || value === 'after_char') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  return undefined;
}

function normalizeAsset(value: unknown, index: number, warnings: string[]): CharacterAsset | null {
  if (!isRecord(value)) {
    warnings.push(`Asset at index ${index} is not an object and was ignored.`);
    return null;
  }
  if (
    typeof value.type !== 'string' ||
    typeof value.uri !== 'string' ||
    typeof value.name !== 'string' ||
    typeof value.ext !== 'string'
  ) {
    warnings.push(`Asset at index ${index} is missing required string fields and was ignored.`);
    return null;
  }
  const lowerExt = value.ext.toLowerCase();
  return {
    ...cloneJson(value),
    type: value.type,
    uri: value.uri,
    name: value.name,
    ext: lowerExt.startsWith('.') ? lowerExt.slice(1) : lowerExt,
  };
}

function normalizeBookEntry(value: unknown, index: number, warnings: string[]): LorebookEntry | null {
  if (!isRecord(value)) {
    warnings.push(`Character book entry ${index} is not an object and was ignored.`);
    return null;
  }
  if (typeof value.content !== 'string') {
    warnings.push(`Character book entry ${index} is missing string content and was ignored.`);
    return null;
  }
  const keys = asStringArray(value.keys, `character_book.entries[${index}].keys`, warnings);
  const content = value.content;
  const insertionOrder = asFiniteNumber(value.insertion_order) ?? 100;
  const entry: LorebookEntry = {
    ...cloneJson(value),
    keys,
    content,
    extensions: asJsonObject(value.extensions, `character_book.entries[${index}].extensions`, warnings),
    enabled: typeof value.enabled === 'boolean' ? value.enabled : true,
    insertion_order: insertionOrder,
    use_regex: typeof value.use_regex === 'boolean' ? value.use_regex : false,
  };
  if (typeof value.case_sensitive === 'boolean') entry.case_sensitive = value.case_sensitive;
  else delete entry.case_sensitive;
  if (typeof value.constant === 'boolean') entry.constant = value.constant;
  else delete entry.constant;
  if (typeof value.name === 'string') entry.name = value.name;
  else delete entry.name;
  if (typeof value.comment === 'string') entry.comment = value.comment;
  else delete entry.comment;
  if (typeof value.selective === 'boolean') entry.selective = value.selective;
  else delete entry.selective;
  const priority = asFiniteNumber(value.priority);
  if (priority !== undefined) entry.priority = priority;
  else delete entry.priority;
  const id = asFiniteNumber(value.id);
  if (id !== undefined) entry.id = id;
  else delete entry.id;
  if (Array.isArray(value.secondary_keys)) {
    entry.secondary_keys = asStringArray(
      value.secondary_keys,
      `character_book.entries[${index}].secondary_keys`,
      warnings,
    );
  } else {
    delete entry.secondary_keys;
    if (value.secondary_keys !== undefined && value.secondary_keys !== null) {
      warnings.push(`Expected "character_book.entries[${index}].secondary_keys" to be an array; ignoring it.`);
    }
  }
  const position = normalizePosition(value.position);
  if (position !== undefined) entry.position = position;
  else delete entry.position;
  return entry;
}

function normalizeBook(value: unknown, warnings: string[]): CharacterBook | undefined {
  if (value === undefined || value === null) return undefined;
  if (!isRecord(value)) {
    warnings.push('Expected "character_book" to be an object; ignoring it.');
    return undefined;
  }
  const entries: LorebookEntry[] = [];
  if (Array.isArray(value.entries)) {
    value.entries.forEach((rawEntry, index) => {
      const entry = normalizeBookEntry(rawEntry, index, warnings);
      if (entry) entries.push(entry);
    });
  } else if (value.entries !== undefined) {
    warnings.push('Expected "character_book.entries" to be an array; using an empty list.');
  }
  const book: CharacterBook = {
    ...cloneJson(value),
    extensions: asJsonObject(value.extensions, 'character_book.extensions', warnings),
    entries,
  };
  if (typeof value.name === 'string') book.name = value.name;
  else delete book.name;
  if (typeof value.description === 'string') book.description = value.description;
  else delete book.description;
  const scanDepth = asFiniteNumber(value.scan_depth);
  if (scanDepth !== undefined) book.scan_depth = scanDepth;
  else delete book.scan_depth;
  const tokenBudget = asFiniteNumber(value.token_budget);
  if (tokenBudget !== undefined) book.token_budget = tokenBudget;
  else delete book.token_budget;
  if (typeof value.recursive_scanning === 'boolean') book.recursive_scanning = value.recursive_scanning;
  else delete book.recursive_scanning;
  return book;
}

function parseSpecVersion(version: unknown): number | null {
  if (typeof version === 'number' && Number.isFinite(version)) return version;
  if (typeof version !== 'string') return null;
  const trimmed = version.trim();
  if (trimmed.length === 0) return null;
  let digits = 0;
  let dots = 0;
  for (let index = 0; index < trimmed.length; index += 1) {
    const code = trimmed.charCodeAt(index);
    if (code >= 48 && code <= 57) {
      digits += 1;
    } else if (code === 46) {
      dots += 1;
      if (dots > 1) return null;
    } else {
      return null;
    }
  }
  if (digits === 0) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

function normalizeData(
  rawData: Record<string, unknown>,
  legacyRoot: Record<string, unknown>,
  warnings: string[],
): CharacterData {
  const source = cloneJson(rawData) as Record<string, unknown>;
  const stringFrom = (key: string, legacyKey = key): string => {
    if (typeof source[key] === 'string') return source[key];
    if (typeof legacyRoot[legacyKey] === 'string') return legacyRoot[legacyKey];
    if (key === 'creator_notes' && typeof legacyRoot.creatorcomment === 'string') return legacyRoot.creatorcomment;
    return '';
  };

  const data: CharacterData = {
    ...(source as Partial<CharacterData>),
    name: stringFrom('name'),
    description: stringFrom('description'),
    personality: stringFrom('personality'),
    scenario: stringFrom('scenario'),
    first_mes: stringFrom('first_mes'),
    mes_example: stringFrom('mes_example'),
    creator_notes: stringFrom('creator_notes'),
    system_prompt: stringFrom('system_prompt'),
    post_history_instructions: stringFrom('post_history_instructions'),
    alternate_greetings: asStringArray(
      source.alternate_greetings ?? legacyRoot.alternate_greetings,
      'alternate_greetings',
      warnings,
    ),
    tags: asStringArray(source.tags ?? legacyRoot.tags, 'tags', warnings),
    creator: stringFrom('creator'),
    character_version: stringFrom('character_version'),
    extensions: asJsonObject(source.extensions ?? legacyRoot.extensions, 'extensions', warnings),
    group_only_greetings: asStringArray(source.group_only_greetings, 'group_only_greetings', warnings),
  };

  if (typeof source.nickname === 'string') data.nickname = source.nickname;
  else delete data.nickname;
  if (source.source !== undefined) {
    data.source = asStringArray(source.source, 'source', warnings);
  } else {
    delete data.source;
  }
  const creationDate = asFiniteNumber(source.creation_date);
  if (creationDate !== undefined) data.creation_date = creationDate;
  else delete data.creation_date;
  const modificationDate = asFiniteNumber(source.modification_date);
  if (modificationDate !== undefined) data.modification_date = modificationDate;
  else delete data.modification_date;

  const multilingual = parseStringMap(source.creator_notes_multilingual, 'creator_notes_multilingual', warnings);
  if (multilingual !== undefined) data.creator_notes_multilingual = multilingual;
  else delete data.creator_notes_multilingual;

  const assetsValue = source.assets;
  if (assetsValue !== undefined) {
    if (!Array.isArray(assetsValue)) {
      warnings.push('Expected "assets" to be an array; ignoring it.');
      delete data.assets;
    } else {
      const assets: CharacterAsset[] = [];
      assetsValue.forEach((rawAsset, index) => {
        const asset = normalizeAsset(rawAsset, index, warnings);
        if (asset) assets.push(asset);
      });
      data.assets = assets;
    }
  }

  const book = normalizeBook(source.character_book ?? legacyRoot.character_book, warnings);
  if (book) data.character_book = book;
  else delete data.character_book;

  return data;
}

export function parseCharacterCard(input: unknown): CharacterCardParseResult {
  if (!isRecord(input)) {
    throw new CharacterCardParseError('Character card must be a JSON object.');
  }
  const warnings: string[] = [];
  const spec = typeof input.spec === 'string' ? input.spec : '';
  const hasDataObject = isRecord(input.data);
  let sourceFormat: 'v3' | 'v2' | 'legacy' = 'legacy';
  let rawData: Record<string, unknown>;
  let cardRoot: Record<string, unknown>;

  if (spec === 'chara_card_v3') {
    sourceFormat = 'v3';
    if (!hasDataObject) throw new CharacterCardParseError('CCv3 card is missing its "data" object.');
    rawData = input.data as Record<string, unknown>;
    cardRoot = input;
  } else if (spec === 'chara_card_v2') {
    sourceFormat = 'v2';
    if (!hasDataObject) throw new CharacterCardParseError('CCv2 card is missing its "data" object.');
    rawData = input.data as Record<string, unknown>;
    cardRoot = input;
    warnings.push('Imported a CCv2 card and upgraded it to CCv3.');
  } else if (hasDataObject && (typeof input.data === 'object' || typeof input.name === 'string')) {
    sourceFormat = 'v2';
    rawData = input.data as Record<string, unknown>;
    cardRoot = input;
    warnings.push('Imported a legacy structured card and upgraded it to CCv3.');
  } else {
    sourceFormat = 'legacy';
    rawData = input;
    cardRoot = {};
  }

  const versionNumber = parseSpecVersion(cardRoot.spec_version ?? input.spec_version);
  if (versionNumber !== null && versionNumber > 3) {
    warnings.push(`Card spec_version "${String(cardRoot.spec_version)}" is newer than 3.0; unknown data was preserved.`);
  }
  if (spec !== '' && spec !== 'chara_card_v3' && spec !== 'chara_card_v2') {
    warnings.push(`Unrecognized card spec "${spec}"; imported as a legacy card.`);
  }

  const data = normalizeData(rawData, input, warnings);
  const card: CharacterCardV3 = {
    ...(cloneJson(cardRoot) as Record<string, unknown>),
    spec: 'chara_card_v3',
    spec_version: '3.0',
    data,
  };
  return { card, warnings, sourceFormat };
}

export function parseCardJsonText(text: string): CharacterCardParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new CharacterCardParseError(`Invalid card JSON: ${message}`);
  }
  return parseCharacterCard(parsed);
}

export function jsonValueToObject(value: JsonValue): JsonObject {
  if (!isRecord(value)) return {};
  return value as JsonObject;
}
