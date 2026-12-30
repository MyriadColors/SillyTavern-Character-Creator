import { base64ToBytes, bytesToBase64 } from '../encoding.js';
import { cloneJson } from '../parse.js';
import type { CharacterAsset, CharacterCardV3 } from '../types.js';

export const MAX_CARD_JSON_BYTES = 8 * 1024 * 1024;
export const MAX_PNG_BYTES = 64 * 1024 * 1024;
export const MAX_CHARX_BYTES = 64 * 1024 * 1024;
export const MAX_CHARX_ENTRIES = 500;
export const MAX_ASSET_BYTES = 32 * 1024 * 1024;
export const MAX_TOTAL_ASSET_BYTES = 128 * 1024 * 1024;
export const MAX_ZIP_RATIO = 100;

export type AssetUriKind = 'embedded' | 'data' | 'default' | 'https' | 'unsupported';

export interface AssetUriInfo {
  kind: AssetUriKind;
  reason?: string;
}

export interface DecodedDataUri {
  mime: string;
  bytes: Uint8Array;
}

export function classifyAssetUri(uri: string): AssetUriInfo {
  const lower = uri.toLowerCase();
  if (lower.startsWith('ccdefault:')) return { kind: 'default' };
  if (lower.startsWith('embeded://')) return { kind: 'embedded' };
  if (lower.startsWith('data:')) return { kind: 'data' };
  if (lower.startsWith('https://')) return { kind: 'https' };
  if (lower.startsWith('http://')) return { kind: 'unsupported', reason: 'Insecure HTTP asset URIs are not allowed.' };
  return { kind: 'unsupported', reason: `Unsupported asset URI scheme in "${uri}".` };
}

export function validateAsset(asset: CharacterAsset): string[] {
  const warnings: string[] = [];
  const uriInfo = classifyAssetUri(asset.uri);
  if (uriInfo.kind === 'unsupported') warnings.push(uriInfo.reason ?? `Unsupported asset URI "${asset.uri}".`);
  if (asset.ext !== asset.ext.toLowerCase() || asset.ext.startsWith('.')) {
    warnings.push(`Asset "${asset.name}" extension should be lowercase without a leading dot.`);
  }
  if (asset.type.trim() === '') warnings.push('Asset type must not be empty.');
  if (asset.name.trim() === '') warnings.push('Asset name must not be empty.');
  return warnings;
}

export function mimeFromExtension(ext: string): string {
  const lower = ext.toLowerCase();
  if (lower === 'png') return 'image/png';
  if (lower === 'jpg' || lower === 'jpeg') return 'image/jpeg';
  if (lower === 'webp') return 'image/webp';
  if (lower === 'gif') return 'image/gif';
  if (lower === 'avif') return 'image/avif';
  if (lower === 'svg') return 'image/svg+xml';
  if (lower === 'mp3') return 'audio/mpeg';
  if (lower === 'wav') return 'audio/wav';
  if (lower === 'ogg') return 'audio/ogg';
  if (lower === 'mp4') return 'video/mp4';
  if (lower === 'webm') return 'video/webm';
  if (lower === 'json') return 'application/json';
  if (lower === 'txt') return 'text/plain';
  return 'application/octet-stream';
}

export function extensionFromFileName(fileName: string): string {
  const lastDot = fileName.lastIndexOf('.');
  if (lastDot <= 0 || lastDot === fileName.length - 1) return '';
  return fileName.slice(lastDot + 1).toLowerCase();
}

export function sanitizeAssetSegment(value: string, fallback: string): string {
  let output = '';
  for (const char of value.trim()) {
    const code = char.charCodeAt(0);
    const isAlpha = (code >= 48 && code <= 57) || (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
    const isAllowed = isAlpha || char === '-' || char === '_' || char === '.';
    if (isAllowed) output += char;
    else if (char === ' ') output += '_';
  }
  let cleaned = output;
  while (cleaned.startsWith('.')) cleaned = cleaned.slice(1);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function embeddedAssetUri(type: string, name: string, ext: string): string {
  const safeType = sanitizeAssetSegment(type, 'asset');
  const safeName = sanitizeAssetSegment(name, 'asset');
  const lowerExt = ext.toLowerCase();
  const cleanExt = lowerExt.startsWith('.') ? lowerExt.slice(1) : lowerExt;
  return `embeded://assets/${safeType}/${safeName}.${sanitizeAssetSegment(cleanExt, 'bin')}`;
}

export function uniqueEmbeddedAssetUri(
  assets: CharacterAsset[],
  type: string,
  name: string,
  ext: string,
  ignoreUri?: string,
): string {
  let candidate = embeddedAssetUri(type, name, ext);
  let suffix = 2;
  while (assets.some((asset) => asset.uri === candidate && asset.uri !== ignoreUri)) {
    candidate = embeddedAssetUri(type, `${name}-${suffix}`, ext);
    suffix += 1;
  }
  return candidate;
}

export function decodeDataUri(uri: string): DecodedDataUri {
  if (!uri.toLowerCase().startsWith('data:')) {
    throw new Error('Not a data URI.');
  }
  const commaIndex = uri.indexOf(',');
  if (commaIndex < 0) throw new Error('Malformed data URI: missing comma.');
  const metadata = uri.slice(5, commaIndex);
  const payload = uri.slice(commaIndex + 1);
  const parts = metadata.split(';');
  const mime = parts.length > 0 && parts[0].length > 0 ? parts[0] : 'application/octet-stream';
  const isBase64 = parts.slice(1).some((part) => part.toLowerCase() === 'base64');
  let bytes: Uint8Array;
  if (isBase64) {
    if (payload.trim().length === 0) throw new Error('Malformed data URI: empty base64 payload.');
    bytes = base64ToBytes(payload);
  } else {
    try {
      bytes = new TextEncoder().encode(decodeURIComponent(payload));
    } catch {
      bytes = new TextEncoder().encode(payload);
    }
  }
  if (bytes.length > MAX_ASSET_BYTES) {
    throw new Error(`Data URI asset exceeds the ${MAX_ASSET_BYTES} byte limit.`);
  }
  return { mime, bytes };
}

export function encodeDataUri(mime: string, bytes: Uint8Array): string {
  return `data:${mime};base64,${bytesToBase64(bytes)}`;
}

export interface EmbeddedAssetBytes {
  uri: string;
  bytes: Uint8Array;
  mime: string;
}

export function extractDataUriAssets(card: CharacterCardV3): {
  card: CharacterCardV3;
  assets: EmbeddedAssetBytes[];
  warnings: string[];
} {
  const cloned = cloneJson(card);
  const extracted: EmbeddedAssetBytes[] = [];
  const warnings: string[] = [];
  if (!cloned.data.assets) return { card: cloned, assets: extracted, warnings };

  cloned.data.assets.forEach((asset) => {
    const info = classifyAssetUri(asset.uri);
    if (info.kind === 'data') {
      try {
        const decoded = decodeDataUri(asset.uri);
        extracted.push({ uri: asset.uri, bytes: decoded.bytes, mime: decoded.mime });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        warnings.push(`Could not decode data URI for asset "${asset.name}": ${message}`);
      }
    } else if (info.kind === 'unsupported') {
      warnings.push(info.reason ?? `Unsupported asset URI "${asset.uri}".`);
    }
  });
  return { card: cloned, assets: extracted, warnings };
}

export function attachImportedPngAsIcon(
  card: CharacterCardV3,
  pngBytes: Uint8Array,
): { card: CharacterCardV3; asset: EmbeddedAssetBytes } {
  const cloned = cloneJson(card);
  const assets = cloned.data.assets ? [...cloned.data.assets] : [];
  let iconIndex = assets.findIndex((asset) => asset.type === 'icon' && asset.name === 'main');
  if (iconIndex < 0) iconIndex = assets.findIndex((asset) => asset.type === 'icon');
  const uri = embeddedAssetUri('icon', 'main', 'png');
  if (iconIndex >= 0) {
    assets[iconIndex] = { ...assets[iconIndex], uri, ext: 'png' };
  } else {
    assets.unshift({ type: 'icon', uri, name: 'main', ext: 'png' });
  }
  if (!assets.some((asset) => asset.type === 'icon')) {
    assets.unshift({ type: 'icon', uri, name: 'main', ext: 'png' });
  }
  cloned.data.assets = assets;
  return { card: cloned, asset: { uri, bytes: pngBytes, mime: 'image/png' } };
}

export function isPngBytes(bytes: Uint8Array): boolean {
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  if (bytes.length < signature.length) return false;
  for (let index = 0; index < signature.length; index += 1) {
    if (bytes[index] !== signature[index]) return false;
  }
  return true;
}
