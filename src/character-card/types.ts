export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export interface JsonObject {
  [key: string]: JsonValue;
}

export interface CharacterAsset {
  type: string;
  uri: string;
  name: string;
  ext: string;
  [key: string]: unknown;
}

export type LorebookPosition = 'before_char' | 'after_char' | number;

export interface LorebookEntry {
  keys: string[];
  content: string;
  extensions: JsonObject;
  enabled: boolean;
  insertion_order: number;
  use_regex: boolean;
  case_sensitive?: boolean;
  constant?: boolean;
  name?: string;
  priority?: number;
  id?: number;
  comment?: string;
  selective?: boolean;
  secondary_keys?: string[];
  position?: LorebookPosition;
  [key: string]: unknown;
}

export interface CharacterBook {
  name?: string;
  description?: string;
  scan_depth?: number;
  token_budget?: number;
  recursive_scanning?: boolean;
  extensions: JsonObject;
  entries: LorebookEntry[];
  [key: string]: unknown;
}

export interface CharacterData {
  name: string;
  description: string;
  personality: string;
  scenario: string;
  first_mes: string;
  mes_example: string;
  creator_notes: string;
  system_prompt: string;
  post_history_instructions: string;
  alternate_greetings: string[];
  tags: string[];
  creator: string;
  character_version: string;
  extensions: JsonObject;
  group_only_greetings: string[];
  character_book?: CharacterBook;
  nickname?: string;
  source?: string[];
  assets?: CharacterAsset[];
  creation_date?: number;
  modification_date?: number;
  creator_notes_multilingual?: Record<string, string>;
  [key: string]: unknown;
}

export interface CharacterCardV3 {
  spec: 'chara_card_v3';
  spec_version: '3.0';
  data: CharacterData;
  [key: string]: unknown;
}

export interface CharacterCardParseResult {
  card: CharacterCardV3;
  warnings: string[];
  sourceFormat: 'v3' | 'v2' | 'legacy';
}
