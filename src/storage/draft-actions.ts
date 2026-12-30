import type { Session } from '../generate.js';
import { cardToSession } from '../character-card/convert.js';
import { bytesToBase64 } from '../character-card/encoding.js';
import { classifyAssetUri, extensionFromFileName, mimeFromExtension, uniqueEmbeddedAssetUri } from '../character-card/io/assets.js';
import type { ImportedCardFile } from '../character-card/io/import.js';
import type { CharacterAsset } from '../character-card/types.js';
import { newId } from './draft-store.js';
import type { DraftSummary, StoredAsset, StoredDraft } from './draft-store.js';
import { assetKey } from './draft-store.js';
import { createEmptySession, normalizeLoadedSession } from './session.js';

export interface DraftStoreLike {
  listDrafts(): Promise<DraftSummary[]>;
  getDraft(id: string): Promise<StoredDraft | null>;
  saveDraft(draft: StoredDraft): Promise<void>;
  deleteDraft(id: string): Promise<void>;
  getActiveDraftId(): Promise<string | null>;
  setActiveDraftId(id: string): Promise<void>;
  putAsset(asset: StoredAsset): Promise<void>;
  getAsset(draftId: string, uri: string): Promise<StoredAsset | null>;
  listAssets(draftId: string): Promise<StoredAsset[]>;
  deleteAsset(draftId: string, uri: string): Promise<void>;
  deleteAssetsExcept(draftId: string, keepUris: string[]): Promise<void>;
  putAssetFromBytes(
    draftId: string,
    asset: CharacterAsset,
    bytes: Uint8Array,
    mime: string,
  ): Promise<StoredAsset>;
}

export class SerialTaskQueue {
  private tail: Promise<void> = Promise.resolve();

  enqueue<T>(task: () => Promise<T>): Promise<T> {
    const result = this.tail.then(task, task);
    this.tail = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  wait(): Promise<void> {
    return this.tail;
  }
}

export function buildStoredDraft(
  session: Session,
  id: string,
  name: string,
  createdAt: number,
  updatedAt: number,
): StoredDraft {
  return {
    id,
    name,
    createdAt,
    updatedAt,
    session: { ...session, id, name },
  };
}

export function buildImportedDraft(
  imported: ImportedCardFile,
  draftId: string,
  now: number,
): StoredDraft {
  const baseSession = createEmptySession();
  const cardSession = cardToSession(imported.card);
  const charxExtras: Record<string, string> = {};
  for (const [path, bytes] of Object.entries(imported.extraFiles)) {
    charxExtras[path] = bytesToBase64(bytes);
  }
  const draftName = imported.suggestedName;
  const newSession: Session = {
    ...baseSession,
    id: draftId,
    name: draftName,
    fields: cardSession.fields,
    metadata: cardSession.metadata,
    characterBook: cardSession.characterBook,
    assets: cardSession.assets,
    baseCard: cardSession.baseCard,
    charxExtras: Object.keys(charxExtras).length > 0 ? charxExtras : undefined,
    lastLoadedCharacterId: '',
  };
  return {
    id: draftId,
    name: draftName,
    createdAt: now,
    updatedAt: now,
    session: newSession,
  };
}

export async function persistImportedDraft(
  store: DraftStoreLike,
  imported: ImportedCardFile,
  draftId: string = newId('draft'),
  now: number = Date.now(),
): Promise<{ draft: StoredDraft; list: DraftSummary[] }> {
  const draft = buildImportedDraft(imported, draftId, now);
  await store.saveDraft(draft);
  try {
    for (const asset of draft.session.assets ?? []) {
      const bytes = imported.assetBytesByUri[asset.uri];
      if (!bytes) continue;
      const uriInfo = classifyAssetUri(asset.uri);
      if (uriInfo.kind === 'unsupported') continue;
      await store.putAssetFromBytes(
        draftId,
        asset,
        bytes,
        mimeFromExtension(asset.ext) || 'application/octet-stream',
      );
    }
    await store.setActiveDraftId(draftId);
  } catch (error) {
    try {
      await store.deleteDraft(draftId);
    } catch {
      // Preserve the original persistence error.
    }
    throw error;
  }
  return { draft, list: await store.listDrafts() };
}

export async function migrateLegacySession(
  store: DraftStoreLike,
  legacyValue: unknown,
  now: number = Date.now(),
  draftId: string = newId('draft'),
): Promise<{ draft: StoredDraft; session: Session; list: DraftSummary[] } | null> {
  const existing = await store.listDrafts();
  if (existing.length > 0) return null;
  const loadedSession = normalizeLoadedSession(legacyValue);
  const name = loadedSession.fields.name?.value?.trim() || 'Default Draft';
  const draft = buildStoredDraft(loadedSession, draftId, name, now, now);
  await store.saveDraft(draft);
  await store.setActiveDraftId(draftId);
  const session: Session = { ...draft.session, id: draft.id, name: draft.name };
  return { draft, session, list: await store.listDrafts() };
}

export async function initializeDraftLibrary(
  store: DraftStoreLike,
  loadLegacyValue: () => Promise<unknown>,
  now: number = Date.now(),
): Promise<{ session: Session; activeDraftId: string; list: DraftSummary[]; migrated: boolean }> {
  let list = await store.listDrafts();
  if (list.length === 0) {
    const legacyValue = await loadLegacyValue();
    const migrated = await migrateLegacySession(store, legacyValue, now);
    if (migrated) {
      return {
        session: migrated.session,
        activeDraftId: migrated.draft.id,
        list: migrated.list,
        migrated: true,
      };
    }
    list = await store.listDrafts();
  }
  const active = await store.getActiveDraftId();
  const chosen = list.find((draft) => draft.id === active) ?? list[0];
  const loaded = await loadDraftForSwitch(store, chosen.id);
  return {
    session: loaded.session,
    activeDraftId: chosen.id,
    list: await store.listDrafts(),
    migrated: false,
  };
}

export async function loadDraftForSwitch(
  store: DraftStoreLike,
  draftId: string,
): Promise<{ session: Session; name: string }> {
  const stored = await store.getDraft(draftId);
  if (!stored) throw new Error('Draft not found.');
  const loadedSession = normalizeLoadedSession(stored.session);
  loadedSession.id = draftId;
  loadedSession.name = stored.name;
  await store.setActiveDraftId(draftId);
  return { session: loadedSession, name: stored.name };
}

export async function renameDraft(
  store: DraftStoreLike,
  draftId: string,
  name: string,
  now: number = Date.now(),
): Promise<DraftSummary[]> {
  const trimmed = name.trim();
  if (!trimmed) throw new Error('Draft name must not be empty.');
  const stored = await store.getDraft(draftId);
  if (!stored) throw new Error('Draft not found.');
  stored.name = trimmed;
  stored.updatedAt = now;
  stored.session = { ...stored.session, id: draftId, name: trimmed };
  await store.saveDraft(stored);
  return store.listDrafts();
}

export async function createEmptyDraft(
  store: DraftStoreLike,
  name: string,
  draftId: string = newId('draft'),
  now: number = Date.now(),
): Promise<{ draft: StoredDraft; list: DraftSummary[] }> {
  const trimmed = name.trim();
  if (!trimmed) throw new Error('Draft name must not be empty.');
  const session = createEmptySession();
  const draft = buildStoredDraft(session, draftId, trimmed, now, now);
  await store.saveDraft(draft);
  await store.setActiveDraftId(draftId);
  return { draft, list: await store.listDrafts() };
}

export async function deleteDraftAndSelectNext(
  store: DraftStoreLike,
  activeDraftId: string,
  summaries: DraftSummary[],
  now: number = Date.now(),
): Promise<{
  nextDraft: StoredDraft;
  session: Session;
  list: DraftSummary[];
}> {
  const remaining = summaries.filter((draft) => draft.id !== activeDraftId);
  if (remaining.length === 0) throw new Error('At least one draft must remain.');
  await store.deleteDraft(activeDraftId);
  const nextDraft =
    (await store.getDraft(remaining[0].id)) ??
    buildStoredDraft(createEmptySession(), remaining[0].id, remaining[0].name, now, now);
  const session = normalizeLoadedSession(nextDraft.session);
  session.id = remaining[0].id;
  session.name = remaining[0].name;
  await store.saveDraft({ ...nextDraft, updatedAt: now });
  await store.setActiveDraftId(remaining[0].id);
  return { nextDraft, session, list: await store.listDrafts() };
}

export function updateActiveDraftSummary(
  activeDraftId: string,
  summaries: DraftSummary[],
  name: string,
  now: number,
): DraftSummary {
  return {
    id: activeDraftId,
    name,
    createdAt: summaries.find((draft) => draft.id === activeDraftId)?.createdAt ?? now,
    updatedAt: now,
  };
}

export interface AssetInput {
  type: string;
  name: string;
  ext: string;
  bytes: Uint8Array;
  mime?: string;
}

export interface AssetMutationResult {
  assets: CharacterAsset[];
  asset: CharacterAsset;
}

function normalizeAssetFields(type: string, name: string, ext: string): { type: string; name: string; ext: string } {
  const cleanType = type.trim();
  const cleanName = name.trim();
  let cleanExt = ext.trim().toLowerCase();
  if (cleanExt.startsWith('.')) cleanExt = cleanExt.slice(1);
  if (!cleanType || !cleanName || !cleanExt) throw new Error('Asset type, name, and extension are required.');
  return { type: cleanType, name: cleanName, ext: cleanExt };
}

export async function addAssetToDraft(
  store: DraftStoreLike | null,
  draftId: string | null,
  assets: CharacterAsset[],
  input: AssetInput,
): Promise<AssetMutationResult> {
  const fields = normalizeAssetFields(input.type, input.name, input.ext);
  const uri = uniqueEmbeddedAssetUri(assets, fields.type, fields.name, fields.ext);
  const asset: CharacterAsset = { ...fields, uri };
  if (store && draftId) {
    await store.putAssetFromBytes(
      draftId,
      asset,
      input.bytes,
      input.mime || mimeFromExtension(fields.ext) || 'application/octet-stream',
    );
  }
  return { assets: [...assets, asset], asset };
}

export async function replaceAssetInDraft(
  store: DraftStoreLike | null,
  draftId: string | null,
  assets: CharacterAsset[],
  asset: CharacterAsset,
  bytes: Uint8Array,
  fileName: string,
  mime?: string,
): Promise<AssetMutationResult> {
  const ext = extensionFromFileName(fileName) || asset.ext;
  const nextUri = uniqueEmbeddedAssetUri(assets, asset.type, asset.name, ext, asset.uri);
  const nextAsset: CharacterAsset = { ...asset, uri: nextUri, ext };
  if (store && draftId) {
    await store.putAssetFromBytes(
      draftId,
      nextAsset,
      bytes,
      mime || mimeFromExtension(ext) || 'application/octet-stream',
    );
    if (nextUri !== asset.uri) await store.deleteAsset(draftId, asset.uri);
  }
  return {
    assets: assets.map((item) => (item.uri === asset.uri ? nextAsset : item)),
    asset: nextAsset,
  };
}

export async function editAssetInDraft(
  store: DraftStoreLike | null,
  draftId: string | null,
  assets: CharacterAsset[],
  asset: CharacterAsset,
  next: CharacterAsset,
): Promise<AssetMutationResult> {
  const fields = normalizeAssetFields(next.type, next.name, next.ext);
  const info = classifyAssetUri(asset.uri);
  const shouldRelocate = info.kind === 'embedded' || info.kind === 'data';
  const nextUri = shouldRelocate
    ? uniqueEmbeddedAssetUri(assets, fields.type, fields.name, fields.ext, asset.uri)
    : asset.uri;
  const nextAsset: CharacterAsset = { ...asset, ...fields, uri: nextUri };
  if (store && draftId) {
    const existing = await store.getAsset(draftId, asset.uri);
    if (existing && nextUri !== asset.uri) {
      await store.putAsset({
        ...existing,
        key: assetKey(draftId, nextUri),
        uri: nextUri,
        type: fields.type,
        name: fields.name,
        ext: fields.ext,
      });
      await store.deleteAsset(draftId, asset.uri);
    } else if (existing) {
      await store.putAsset({ ...existing, type: fields.type, name: fields.name, ext: fields.ext });
    }
  }
  return {
    assets: assets.map((item) => (item.uri === asset.uri ? nextAsset : item)),
    asset: nextAsset,
  };
}

export async function removeAssetFromDraft(
  store: DraftStoreLike | null,
  draftId: string | null,
  assets: CharacterAsset[],
  asset: CharacterAsset,
): Promise<{ assets: CharacterAsset[] }> {
  if (store && draftId) await store.deleteAsset(draftId, asset.uri);
  return { assets: assets.filter((item) => item.uri !== asset.uri) };
}
