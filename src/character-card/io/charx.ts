import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { cloneJson, parseCardJsonText } from '../parse.js';
import type { CharacterCardV3 } from '../types.js';
import {
  MAX_ASSET_BYTES,
  MAX_CHARX_BYTES,
  MAX_CHARX_ENTRIES,
  MAX_ZIP_RATIO,
  classifyAssetUri,
  decodeDataUri,
} from './assets.js';
import { serializeCardJson } from './json.js';

export interface CharxParseResult {
  card: CharacterCardV3;
  warnings: string[];
  assetBytesByUri: Record<string, Uint8Array>;
  extraFiles: Record<string, Uint8Array>;
}

export interface CharxWriteOptions {
  extraFiles?: Record<string, Uint8Array>;
}

function isValidArchivePath(path: string): boolean {
  if (path.length === 0 || path.startsWith('/') || path.includes('\\') || path.includes('\0')) return false;
  if (path.length >= 2 && path.charCodeAt(1) === 58) return false;
  const segments = path.split('/');
  for (const segment of segments) {
    if (segment === '' || segment === '.' || segment === '..') return false;
  }
  return true;
}

function assertSafePath(path: string): void {
  if (!isValidArchivePath(path)) {
    throw new Error(`Unsafe archive path "${path}" was rejected.`);
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export function parseCharx(input: Uint8Array): CharxParseResult {
  if (input.length > MAX_CHARX_BYTES) {
    throw new Error(`CHARX archive exceeds the ${MAX_CHARX_BYTES} byte limit.`);
  }
  let entryCount = 0;
  let declaredTotal = 0;
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(input, {
      filter: (file) => {
        if (file.name.endsWith('/')) return false;
        assertSafePath(file.name);
        entryCount += 1;
        if (entryCount > MAX_CHARX_ENTRIES) {
          throw new Error(`CHARX archive has more than ${MAX_CHARX_ENTRIES} entries.`);
        }
        if (file.originalSize > MAX_ASSET_BYTES && file.name !== 'card.json') {
          throw new Error(`Archive entry "${file.name}" exceeds the per-asset size limit.`);
        }
        if (file.name === 'card.json' && file.originalSize > MAX_CHARX_BYTES) {
          throw new Error('card.json in the archive exceeds the size limit.');
        }
        const compressed = Math.max(1, file.size);
        if (file.originalSize / compressed > MAX_ZIP_RATIO && file.originalSize > 1024 * 1024) {
          throw new Error(`Archive entry "${file.name}" has a suspicious compression ratio.`);
        }
        declaredTotal += file.originalSize;
        if (declaredTotal > MAX_CHARX_BYTES) {
          throw new Error('CHARX archive expands beyond the configured size limit.');
        }
        return true;
      },
    });
  } catch (error) {
    throw new Error(`Could not read CHARX archive: ${errorMessage(error)}`);
  }

  const cardFile = files['card.json'];
  if (!cardFile) throw new Error('CHARX archive is missing the root "card.json" file.');
  let cardText: string;
  try {
    cardText = strFromU8(cardFile);
  } catch (error) {
    throw new Error(`Could not decode card.json as UTF-8: ${errorMessage(error)}`);
  }
  const parsed = parseCardJsonText(cardText);
  const card = cloneJson(parsed.card);
  const warnings = [...parsed.warnings];
  const assetBytesByUri: Record<string, Uint8Array> = {};
  const referencedPaths = new Set<string>();
  const assets = card.data.assets ?? [];

  for (const asset of assets) {
    const info = classifyAssetUri(asset.uri);
    if (info.kind === 'embedded') {
      const archivePath = asset.uri.slice('embeded://'.length);
      if (!isValidArchivePath(archivePath)) {
        warnings.push(`Ignored unsafe embedded asset path in "${asset.uri}".`);
        continue;
      }
      referencedPaths.add(archivePath);
      const bytes = files[archivePath];
      if (!bytes) {
        warnings.push(`CHARX archive is missing embedded asset "${archivePath}".`);
        continue;
      }
      if (bytes.length > MAX_ASSET_BYTES) {
        warnings.push(`Embedded asset "${archivePath}" exceeds the per-asset size limit and was ignored.`);
        continue;
      }
      assetBytesByUri[asset.uri] = bytes;
    } else if (info.kind === 'data') {
      try {
        const decoded = decodeDataUri(asset.uri);
        assetBytesByUri[asset.uri] = decoded.bytes;
      } catch (error) {
        warnings.push(`Could not decode data URI asset "${asset.name}": ${errorMessage(error)}`);
      }
    } else if (info.kind === 'unsupported') {
      warnings.push(info.reason ?? `Unsupported asset URI "${asset.uri}".`);
    }
  }

  const extraFiles: Record<string, Uint8Array> = {};
  for (const [path, bytes] of Object.entries(files)) {
    if (path === 'card.json') continue;
    if (referencedPaths.has(path)) continue;
    if (path.startsWith('assets/')) continue;
    assertSafePath(path);
    extraFiles[path] = bytes;
  }

  return { card, warnings, assetBytesByUri, extraFiles };
}

export function writeCharx(
  cardInput: CharacterCardV3,
  assetBytesByUri: Record<string, Uint8Array>,
  options: CharxWriteOptions = {},
): { bytes: Uint8Array; warnings: string[] } {
  const card = cloneJson(cardInput);
  const warnings: string[] = [];
  const entries: Record<string, Uint8Array> = {};

  for (const [path, bytes] of Object.entries(options.extraFiles ?? {})) {
    if (path === 'card.json' || path.startsWith('assets/')) continue;
    if (!isValidArchivePath(path)) {
      warnings.push(`Ignored unsafe extra archive path "${path}".`);
      continue;
    }
    if (bytes.length > MAX_ASSET_BYTES) {
      warnings.push(`Ignored oversized extra archive file "${path}".`);
      continue;
    }
    entries[path] = bytes;
  }

  for (const asset of card.data.assets ?? []) {
    const info = classifyAssetUri(asset.uri);
    if (info.kind === 'unsupported') {
      warnings.push(info.reason ?? `Unsupported asset URI "${asset.uri}".`);
      continue;
    }
    if (info.kind !== 'embedded') continue;
    const archivePath = asset.uri.slice('embeded://'.length);
    if (!isValidArchivePath(archivePath)) {
      warnings.push(`Ignored unsafe embedded asset path "${asset.uri}".`);
      continue;
    }
    const bytes = assetBytesByUri[asset.uri];
    if (!bytes) {
      warnings.push(`No bytes available for embedded asset "${asset.uri}"; it was not written to the archive.`);
      continue;
    }
    if (bytes.length > MAX_ASSET_BYTES) {
      warnings.push(`Asset "${asset.uri}" exceeds the per-asset size limit and was not written.`);
      continue;
    }
    entries[archivePath] = bytes;
  }

  entries['card.json'] = strToU8(serializeCardJson(card));
  let compressed: Uint8Array;
  try {
    compressed = zipSync(entries, { level: 6 });
  } catch (error) {
    throw new Error(`Could not create CHARX archive: ${errorMessage(error)}`);
  }
  if (compressed.length > MAX_CHARX_BYTES) {
    throw new Error(`Generated CHARX archive exceeds the ${MAX_CHARX_BYTES} byte limit.`);
  }
  return { bytes: compressed, warnings };
}
