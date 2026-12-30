import { cloneJson } from '../parse.js';
import type { CharacterCardV3 } from '../types.js';
import { parseCardJsonText } from '../parse.js';
import { MAX_CARD_JSON_BYTES } from './assets.js';
import { defaultAsset } from './defaults.js';

export interface ExportCardResult {
  card: CharacterCardV3;
  warnings: string[];
}

export function parseCardJson(text: string): { card: CharacterCardV3; warnings: string[] } {
  if (new TextEncoder().encode(text).length > MAX_CARD_JSON_BYTES) {
    throw new Error(`Card JSON exceeds the ${MAX_CARD_JSON_BYTES} byte limit.`);
  }
  const result = parseCardJsonText(text);
  return { card: result.card, warnings: result.warnings };
}

export function finalizeCardForExport(
  input: CharacterCardV3,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): ExportCardResult {
  const card = cloneJson(input);
  const warnings: string[] = [];

  if (card.data.name.trim() === '') warnings.push('Character name is empty.');
  if (!Array.isArray(card.data.tags)) {
    card.data.tags = [];
    warnings.push('Filled missing tags with an empty array.');
  }
  if (!Array.isArray(card.data.alternate_greetings)) {
    card.data.alternate_greetings = [];
    warnings.push('Filled missing alternate greetings with an empty array.');
  }
  if (!Array.isArray(card.data.group_only_greetings)) {
    card.data.group_only_greetings = [];
    warnings.push('Filled missing group_only_greetings with an empty array.');
  }
  if (typeof card.data.extensions !== 'object' || card.data.extensions === null || Array.isArray(card.data.extensions)) {
    card.data.extensions = {};
    warnings.push('Filled missing extensions with an empty object.');
  }
  if (!Array.isArray(card.data.assets) || card.data.assets.length === 0) {
    card.data.assets = [defaultAsset()];
    warnings.push('Added the default icon asset because no assets were specified.');
  }
  if (typeof card.data.creation_date !== 'number') {
    card.data.creation_date = nowSeconds;
    warnings.push('Filled missing creation_date.');
  }
  card.data.modification_date = nowSeconds;
  card.spec = 'chara_card_v3';
  card.spec_version = '3.0';
  return { card, warnings };
}

export function serializeCardJson(card: CharacterCardV3): string {
  return JSON.stringify(card, null, 2);
}
