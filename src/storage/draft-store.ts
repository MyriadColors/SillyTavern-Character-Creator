import type { Session } from '../generate.js';
import type { CharacterAsset } from '../character-card/types.js';

export const DRAFT_DB_NAME = 'charCreatorDrafts';
export const DRAFT_DB_VERSION = 1;
const DRAFTS_STORE = 'drafts';
const ASSETS_STORE = 'assets';
const META_STORE = 'meta';
const ACTIVE_DRAFT_KEY = 'activeDraftId';

export interface StoredDraft {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  session: Session;
}

export interface StoredAsset {
  key: string;
  draftId: string;
  uri: string;
  type: string;
  name: string;
  ext: string;
  mime: string;
  size: number;
  bytes: ArrayBuffer;
}

export interface DraftSummary {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
}

export interface MetaRecord {
  key: string;
  value: string;
}

export function assetKey(draftId: string, uri: string): string {
  return `${draftId}::${uri}`;
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed.'));
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB transaction failed.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('IndexedDB transaction was aborted.'));
  });
}

function openDatabase(factory: IDBFactory, dbName: string): Promise<IDBDatabase> {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = factory.open(dbName, DRAFT_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DRAFTS_STORE)) {
        db.createObjectStore(DRAFTS_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(ASSETS_STORE)) {
        const store = db.createObjectStore(ASSETS_STORE, { keyPath: 'key' });
        store.createIndex('draftId', 'draftId', { unique: false });
      }
      if (!db.objectStoreNames.contains(META_STORE)) {
        db.createObjectStore(META_STORE, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Could not open draft database.'));
  });
}

export function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  return copy.buffer;
}

export class DraftStore {
  private readonly db: IDBDatabase;

  constructor(db: IDBDatabase) {
    this.db = db;
  }

  static async open(factory: IDBFactory = indexedDB, dbName: string = DRAFT_DB_NAME): Promise<DraftStore> {
    const db = await openDatabase(factory, dbName);
    return new DraftStore(db);
  }

  close(): void {
    this.db.close();
  }

  async listDrafts(): Promise<DraftSummary[]> {
    const tx = this.db.transaction(DRAFTS_STORE, 'readonly');
    const drafts = await requestToPromise(tx.objectStore(DRAFTS_STORE).getAll() as IDBRequest<StoredDraft[]>);
    return drafts
      .map((draft) => ({
        id: draft.id,
        name: draft.name,
        createdAt: draft.createdAt,
        updatedAt: draft.updatedAt,
      }))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }

  async getDraft(id: string): Promise<StoredDraft | null> {
    const tx = this.db.transaction(DRAFTS_STORE, 'readonly');
    const result = await requestToPromise(
      tx.objectStore(DRAFTS_STORE).get(id) as IDBRequest<StoredDraft | undefined>,
    );
    return result ?? null;
  }

  async saveDraft(draft: StoredDraft): Promise<void> {
    const tx = this.db.transaction(DRAFTS_STORE, 'readwrite');
    tx.objectStore(DRAFTS_STORE).put(draft);
    await transactionDone(tx);
  }

  async deleteDraft(id: string): Promise<void> {
    const tx = this.db.transaction([DRAFTS_STORE, ASSETS_STORE], 'readwrite');
    tx.objectStore(DRAFTS_STORE).delete(id);
    const assetsStore = tx.objectStore(ASSETS_STORE);
    const request = assetsStore.getAll() as IDBRequest<StoredAsset[]>;
    const done = transactionDone(tx);
    request.onsuccess = () => {
      for (const asset of request.result) {
        if (asset.draftId === id) assetsStore.delete(asset.key);
      }
    };
    await done;
  }

  async getActiveDraftId(): Promise<string | null> {
    const tx = this.db.transaction(META_STORE, 'readonly');
    const record = await requestToPromise(
      tx.objectStore(META_STORE).get(ACTIVE_DRAFT_KEY) as IDBRequest<MetaRecord | undefined>,
    );
    return record?.value ?? null;
  }

  async setActiveDraftId(id: string): Promise<void> {
    const tx = this.db.transaction(META_STORE, 'readwrite');
    tx.objectStore(META_STORE).put({ key: ACTIVE_DRAFT_KEY, value: id } satisfies MetaRecord);
    await transactionDone(tx);
  }

  async putAsset(asset: StoredAsset): Promise<void> {
    const tx = this.db.transaction(ASSETS_STORE, 'readwrite');
    tx.objectStore(ASSETS_STORE).put(asset);
    await transactionDone(tx);
  }

  async putAssetFromBytes(
    draftId: string,
    asset: CharacterAsset,
    bytes: Uint8Array,
    mime: string,
  ): Promise<StoredAsset> {
    const record: StoredAsset = {
      key: assetKey(draftId, asset.uri),
      draftId,
      uri: asset.uri,
      type: asset.type,
      name: asset.name,
      ext: asset.ext,
      mime,
      size: bytes.length,
      bytes: toArrayBuffer(bytes),
    };
    await this.putAsset(record);
    return record;
  }

  async getAsset(draftId: string, uri: string): Promise<StoredAsset | null> {
    const tx = this.db.transaction(ASSETS_STORE, 'readonly');
    const record = await requestToPromise(
      tx.objectStore(ASSETS_STORE).get(assetKey(draftId, uri)) as IDBRequest<StoredAsset | undefined>,
    );
    return record ?? null;
  }

  async listAssets(draftId: string): Promise<StoredAsset[]> {
    const tx = this.db.transaction(ASSETS_STORE, 'readonly');
    const all = await requestToPromise(tx.objectStore(ASSETS_STORE).getAll() as IDBRequest<StoredAsset[]>);
    return all.filter((asset) => asset.draftId === draftId);
  }

  async deleteAsset(draftId: string, uri: string): Promise<void> {
    const tx = this.db.transaction(ASSETS_STORE, 'readwrite');
    tx.objectStore(ASSETS_STORE).delete(assetKey(draftId, uri));
    await transactionDone(tx);
  }

  async deleteAssetsExcept(draftId: string, keepUris: string[]): Promise<void> {
    const keep = new Set(keepUris);
    const tx = this.db.transaction(ASSETS_STORE, 'readwrite');
    const store = tx.objectStore(ASSETS_STORE);
    const request = store.getAll() as IDBRequest<StoredAsset[]>;
    const done = transactionDone(tx);
    request.onsuccess = () => {
      for (const asset of request.result) {
        if (asset.draftId === draftId && !keep.has(asset.uri)) {
          store.delete(asset.key);
        }
      }
    };
    await done;
  }
}

export function createBrowserDraftStore(dbName: string = DRAFT_DB_NAME): Promise<DraftStore> | null {
  if (typeof indexedDB === 'undefined') return null;
  return DraftStore.open(indexedDB, dbName);
}

export function newId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}
