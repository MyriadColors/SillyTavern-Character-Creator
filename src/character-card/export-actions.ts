import type { Session } from '../generate.js';
import { base64ToBytes } from './encoding.js';
import { mergeCharacterWithCard, sessionToCard, type SillyTavernCardExport } from './convert.js';
import { isPngBytes } from './io/assets.js';
import { finalizeCardForExport, type ExportCardResult } from './io/json.js';
import { placeholderPng } from './io/png.js';
import type { CharacterAsset, CharacterCardV3 } from './types.js';

export interface AssetBytes {
  bytes: Uint8Array;
  mime: string;
}

export type AssetReader = (asset: CharacterAsset) => Promise<AssetBytes | null>;

export function buildExportCardFromSession(
  session: Session,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): ExportCardResult {
  const card = sessionToCard(session, session.baseCard, nowSeconds);
  return finalizeCardForExport(card, nowSeconds);
}

export function findPngIconAsset(card: CharacterCardV3): CharacterAsset | undefined {
  const assets = card.data.assets ?? [];
  return (
    assets.find((asset) => asset.type === 'icon' && asset.name === 'main') ??
    assets.find((asset) => asset.type === 'icon')
  );
}

export async function selectPngBaseForCard(
  card: CharacterCardV3,
  readAsset: AssetReader,
): Promise<{ bytes: Uint8Array; warnings: string[] }> {
  const warnings: string[] = [];
  const icon = findPngIconAsset(card);
  if (icon) {
    const stored = await readAsset(icon);
    if (stored && isPngBytes(stored.bytes)) return { bytes: stored.bytes, warnings };
    if (stored) warnings.push(`Icon asset "${icon.name}" is not a PNG; using a placeholder image instead.`);
  }
  warnings.push('No PNG icon asset was available; exported PNG uses a 1x1 placeholder image.');
  return { bytes: placeholderPng(), warnings };
}

export async function collectCharxAssetBytes(
  card: CharacterCardV3,
  readAsset: AssetReader,
): Promise<Record<string, Uint8Array>> {
  const assetBytesByUri: Record<string, Uint8Array> = {};
  for (const asset of card.data.assets ?? []) {
    const stored = await readAsset(asset);
    if (stored) assetBytesByUri[asset.uri] = stored.bytes;
  }
  return assetBytesByUri;
}

export function decodeCharxExtras(
  session: Pick<Session, 'charxExtras'>,
): { extraFiles: Record<string, Uint8Array>; warnings: string[] } {
  const extraFiles: Record<string, Uint8Array> = {};
  const warnings: string[] = [];
  for (const [path, base64] of Object.entries(session.charxExtras ?? {})) {
    try {
      extraFiles[path] = base64ToBytes(base64);
    } catch {
      warnings.push(`Could not decode preserved archive file "${path}".`);
    }
  }
  return { extraFiles, warnings };
}

export function buildOverrideCharacter<T extends { avatar?: string }>(
  loadedCharacter: T,
  card: CharacterCardV3,
): SillyTavernCardExport & T {
  return mergeCharacterWithCard(loadedCharacter, card);
}
