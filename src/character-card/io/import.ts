import type { CharacterCardV3 } from '../types.js';
import {
  MAX_CARD_JSON_BYTES,
  MAX_CHARX_BYTES,
  MAX_PNG_BYTES,
  attachImportedPngAsIcon,
  extensionFromFileName,
  extractDataUriAssets,
} from './assets.js';
import { parseCharx } from './charx.js';
import { parseCardJson } from './json.js';
import { parsePngCard } from './png.js';

export interface ImportableCardFile {
  name: string;
  size: number;
  text(): Promise<string>;
  arrayBuffer(): Promise<ArrayBuffer>;
}

export interface ImportedCardFile {
  card: CharacterCardV3;
  warnings: string[];
  assetBytesByUri: Record<string, Uint8Array>;
  extraFiles: Record<string, Uint8Array>;
  format: 'json' | 'png' | 'charx';
  suggestedName: string;
}

export function stripExtension(fileName: string): string {
  const lastDot = fileName.lastIndexOf('.');
  return lastDot > 0 ? fileName.slice(0, lastDot) : fileName;
}

export async function importCardFile(file: ImportableCardFile): Promise<ImportedCardFile> {
  const ext = extensionFromFileName(file.name);
  if (ext !== 'json' && ext !== 'png' && ext !== 'charx') {
    throw new Error('Unsupported card file type. Choose a .json, .png, or .charx file.');
  }
  if (ext === 'json' && file.size > MAX_CARD_JSON_BYTES) throw new Error('Card JSON file is too large.');
  if (ext === 'png' && file.size > MAX_PNG_BYTES) throw new Error('PNG file is too large.');
  if (ext === 'charx' && file.size > MAX_CHARX_BYTES) throw new Error('CHARX file is too large.');

  const warnings: string[] = [];
  let card: CharacterCardV3;
  let assetBytesByUri: Record<string, Uint8Array> = {};
  let extraFiles: Record<string, Uint8Array> = {};

  if (ext === 'json') {
    const text = await file.text();
    const parsed = parseCardJson(text);
    card = parsed.card;
    warnings.push(...parsed.warnings);
    const extracted = extractDataUriAssets(card);
    card = extracted.card;
    warnings.push(...extracted.warnings);
    for (const asset of extracted.assets) {
      assetBytesByUri[asset.uri] = asset.bytes;
    }
  } else if (ext === 'png') {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const parsed = parsePngCard(bytes);
    warnings.push(...parsed.warnings);
    const attached = attachImportedPngAsIcon(parsed.card, bytes);
    card = attached.card;
    assetBytesByUri[attached.asset.uri] = attached.asset.bytes;
    const extracted = extractDataUriAssets(card);
    card = extracted.card;
    warnings.push(...extracted.warnings);
    for (const asset of extracted.assets) {
      assetBytesByUri[asset.uri] = asset.bytes;
    }
  } else {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const parsed = parseCharx(bytes);
    card = parsed.card;
    warnings.push(...parsed.warnings);
    assetBytesByUri = { ...parsed.assetBytesByUri };
    extraFiles = { ...parsed.extraFiles };
  }

  return {
    card,
    warnings,
    assetBytesByUri,
    extraFiles,
    format: ext,
    suggestedName: card.data.name.trim() || stripExtension(file.name) || 'Imported Card',
  };
}
