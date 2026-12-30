import 'fake-indexeddb/auto';
import { describe, expect, test } from 'vitest';
import { DraftStore } from '../storage/draft-store.js';
import type { Session } from '../generate.js';

const makeSession = (name: string): Session => ({
  selectedCharacterIndexes: [],
  selectedWorldNames: [],
  fields: { name: { label: 'Name', prompt: '', value: name } },
  draftFields: {},
  lastLoadedCharacterId: '',
});

let dbCounter = 0;
async function openStore(): Promise<DraftStore> {
  dbCounter += 1;
  return DraftStore.open(indexedDB, `test-drafts-${dbCounter}`);
}

describe('draft store', () => {
  test('creates, updates, lists and deletes drafts', async () => {
    const store = await openStore();
    const now = Date.now();
    await store.saveDraft({
      id: 'd1',
      name: 'One',
      createdAt: now,
      updatedAt: now,
      session: makeSession('One'),
    });
    await store.saveDraft({
      id: 'd2',
      name: 'Two',
      createdAt: now,
      updatedAt: now + 10,
      session: makeSession('Two'),
    });
    const list = await store.listDrafts();
    expect(list.map((draft) => draft.id)).toEqual(['d2', 'd1']);
    expect((await store.getDraft('d1'))?.name).toBe('One');

    await store.setActiveDraftId('d2');
    expect(await store.getActiveDraftId()).toBe('d2');

    await store.deleteDraft('d2');
    expect((await store.listDrafts()).map((draft) => draft.id)).toEqual(['d1']);
    expect(await store.getDraft('d2')).toBeNull();
    store.close();
  });

  test('stores assets per draft and cleans up orphaned records', async () => {
    const store = await openStore();
    const asset = { type: 'icon', name: 'main', ext: 'png', uri: 'embeded://assets/icon/main.png' };
    const other = { type: 'emotion', name: 'happy', ext: 'png', uri: 'embeded://assets/emotion/happy.png' };
    await store.putAssetFromBytes('d1', asset, new Uint8Array([1, 2, 3]), 'image/png');
    await store.putAssetFromBytes('d1', other, new Uint8Array([4, 5]), 'image/png');
    await store.putAssetFromBytes('d2', asset, new Uint8Array([6]), 'image/png');

    const stored = await store.getAsset('d1', asset.uri);
    expect(stored?.mime).toBe('image/png');
    expect(Array.from(new Uint8Array(stored?.bytes ?? new ArrayBuffer(0)))).toEqual([1, 2, 3]);
    expect((await store.listAssets('d1')).length).toBe(2);

    await store.deleteAssetsExcept('d1', [asset.uri]);
    expect(await store.getAsset('d1', other.uri)).toBeNull();
    expect(await store.getAsset('d1', asset.uri)).not.toBeNull();
    expect(await store.getAsset('d2', asset.uri)).not.toBeNull();

    await store.deleteAsset('d1', asset.uri);
    expect(await store.getAsset('d1', asset.uri)).toBeNull();
    store.close();
  });

  test('deleting a draft removes its assets but keeps other drafts', async () => {
    const store = await openStore();
    const now = Date.now();
    await store.saveDraft({ id: 'd1', name: 'One', createdAt: now, updatedAt: now, session: makeSession('One') });
    await store.saveDraft({ id: 'd2', name: 'Two', createdAt: now, updatedAt: now, session: makeSession('Two') });
    const asset = { type: 'icon', name: 'main', ext: 'png', uri: 'embeded://assets/icon/main.png' };
    await store.putAssetFromBytes('d1', asset, new Uint8Array([1]), 'image/png');
    await store.putAssetFromBytes('d2', asset, new Uint8Array([2]), 'image/png');
    await store.deleteDraft('d1');
    expect(await store.listAssets('d1')).toHaveLength(0);
    expect(await store.listAssets('d2')).toHaveLength(1);
    store.close();
  });
});
