import 'fake-indexeddb/auto';
import { describe, expect, test } from 'vitest';
import {
  SerialTaskQueue,
  addAssetToDraft,
  buildStoredDraft,
  createEmptyDraft,
  deleteDraftAndSelectNext,
  editAssetInDraft,
  initializeDraftLibrary,
  loadDraftForSwitch,
  persistImportedDraft,
  removeAssetFromDraft,
  renameDraft,
  replaceAssetInDraft,
} from '../storage/draft-actions.js';
import { DraftStore, newId } from '../storage/draft-store.js';
import { normalizeLoadedSession } from '../storage/session.js';
import type { ImportedCardFile } from '../character-card/io/import.js';
import type { CharacterCardV3 } from '../character-card/types.js';
import type { Session } from '../generate.js';

let dbCounter = 0;
async function openStore(): Promise<DraftStore> {
  dbCounter += 1;
  return DraftStore.open(indexedDB, `test-draft-actions-${dbCounter}`);
}

function makeSession(name: string): Session {
  const session = normalizeLoadedSession({
    fields: {
      name: { label: 'Name', prompt: '', value: name },
      description: { label: 'Description', prompt: '', value: `${name} description` },
    },
    metadata: { creator: 'Tester' },
    assets: [],
  });
  session.selectedCharacterIndexes = ['1'];
  return session;
}

function makeImportedCard(assetUri: string): ImportedCardFile {
  const card: CharacterCardV3 = {
    spec: 'chara_card_v3',
    spec_version: '3.0',
    data: {
      name: 'Imported',
      description: 'Imported description',
      personality: '',
      scenario: '',
      first_mes: 'Hello',
      mes_example: '',
      creator_notes: 'Notes',
      system_prompt: '',
      post_history_instructions: '',
      alternate_greetings: ['Alt'],
      tags: ['tag'],
      creator: 'Author',
      character_version: '1.0',
      extensions: { keep: true },
      group_only_greetings: [],
      assets: [{ type: 'icon', uri: assetUri, name: 'main', ext: 'png' }],
      future_data: 'keep',
    },
    future_root: 'keep',
  };
  return {
    card,
    warnings: ['import warning'],
    assetBytesByUri: { [assetUri]: new Uint8Array([1, 2, 3]) },
    extraFiles: { 'module.risum': new Uint8Array([4, 5, 6]) },
    format: 'json',
    suggestedName: 'Imported',
  };
}

describe('draft migration and initialization', () => {
  test('migrates a legacy session once and keeps the active draft stable', async () => {
    const store = await openStore();
    const legacyValue = {
      fields: {
        name: { label: 'Name', prompt: '', value: 'Legacy' },
        description: { label: 'Description', prompt: '', value: 'Legacy desc' },
      },
      draftFields: { notes: { label: 'Notes', prompt: '', value: 'Draft' } },
      metadata: { creator: 'Legacy Author', tags: ['old'] },
    };
    const initialized = await initializeDraftLibrary(store, async () => legacyValue, 500);
    expect(initialized.migrated).toBe(true);
    expect(initialized.list).toHaveLength(1);
    expect(initialized.activeDraftId).toBe(initialized.list[0].id);
    expect(initialized.session.fields.name.value).toBe('Legacy');
    expect(initialized.session.draftFields.notes.value).toBe('Draft');
    expect(initialized.session.metadata?.creator).toBe('Legacy Author');
    expect(await store.getActiveDraftId()).toBe(initialized.activeDraftId);

    let legacyLoaderCalled = false;
    const reopened = await initializeDraftLibrary(
      store,
      async () => {
        legacyLoaderCalled = true;
        return { fields: { name: { value: 'Replacement' } } };
      },
      900,
    );
    expect(reopened.migrated).toBe(false);
    expect(legacyLoaderCalled).toBe(false);
    expect(reopened.activeDraftId).toBe(initialized.activeDraftId);
    expect(reopened.session.fields.name.value).toBe('Legacy');
    store.close();
  });

  test('normalizes missing or malformed legacy data into a usable draft', async () => {
    const store = await openStore();
    const normalized = normalizeLoadedSession({
      fields: 'bad',
      draftFields: { broken: null },
      metadata: [],
      assets: [null, { type: 'icon' }],
      characterBook: null,
      charxExtras: { 'ok.txt': 'QQ==', bad: 4 },
    });
    expect(normalized.fields.name.value).toBe('');
    expect(normalized.draftFields).toEqual({});
    expect(normalized.metadata?.tags).toEqual([]);
    expect(normalized.assets).toEqual([]);
    expect(normalized.characterBook).toBeNull();
    expect(normalized.charxExtras).toEqual({ 'ok.txt': 'QQ==' });

    const initialized = await initializeDraftLibrary(store, async () => null, 100);
    expect(initialized.migrated).toBe(true);
    expect(initialized.session.fields.name.value).toBe('');
    expect(initialized.list).toHaveLength(1);
    store.close();
  });

  test('repairs a stale active draft pointer without overwriting existing drafts', async () => {
    const store = await openStore();
    await store.saveDraft({
      id: 'd1',
      name: 'One',
      createdAt: 1,
      updatedAt: 10,
      session: makeSession('One'),
    });
    await store.saveDraft({
      id: 'd2',
      name: 'Two',
      createdAt: 2,
      updatedAt: 20,
      session: makeSession('Two'),
    });
    await store.setActiveDraftId('missing');
    let legacyLoaderCalled = false;
    const initialized = await initializeDraftLibrary(
      store,
      async () => {
        legacyLoaderCalled = true;
        return null;
      },
      100,
    );
    expect(legacyLoaderCalled).toBe(false);
    expect(initialized.migrated).toBe(false);
    expect(initialized.activeDraftId).toBe('d2');
    expect(initialized.session.fields.name.value).toBe('Two');
    expect(await store.getActiveDraftId()).toBe('d2');
    expect((await store.listDrafts()).map((draft) => draft.id)).toEqual(['d2', 'd1']);
    store.close();
  });
});

describe('serialized draft operations', () => {
  test('save queue orders delayed saves before switching drafts', async () => {
    const store = await openStore();
    await store.saveDraft({
      id: 'd1',
      name: 'One',
      createdAt: 1,
      updatedAt: 1,
      session: makeSession('One'),
    });
    await store.saveDraft({
      id: 'd2',
      name: 'Two',
      createdAt: 2,
      updatedAt: 2,
      session: makeSession('Two'),
    });
    let releaseSave: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      releaseSave = resolve;
    });
    const originalSave = store.saveDraft.bind(store);
    let delayed = false;
    store.saveDraft = async (draft) => {
      if (!delayed) {
        delayed = true;
        await gate;
      }
      await originalSave(draft);
    };

    const queue = new SerialTaskQueue();
    const edited = makeSession('Edited');
    const savePromise = queue.enqueue(() =>
      store.saveDraft(buildStoredDraft(edited, 'd1', 'One', 1, 50)),
    );
    let switchFinished = false;
    const switchPromise = queue.enqueue(async () => {
      const loaded = await loadDraftForSwitch(store, 'd2');
      switchFinished = true;
      return loaded;
    });
    await Promise.resolve();
    expect(switchFinished).toBe(false);
    releaseSave();
    const [, loaded] = await Promise.all([savePromise, switchPromise]);
    expect(loaded.session.fields.name.value).toBe('Two');
    expect((await store.getDraft('d1'))?.session.fields.name.value).toBe('Edited');
    expect(await store.getActiveDraftId()).toBe('d2');
    store.close();
  });

  test('rename and delete respect queued edits and prevent resurrection', async () => {
    const store = await openStore();
    await store.saveDraft({
      id: 'd1',
      name: 'One',
      createdAt: 1,
      updatedAt: 1,
      session: makeSession('One'),
    });
    await store.saveDraft({
      id: 'd2',
      name: 'Two',
      createdAt: 2,
      updatedAt: 2,
      session: makeSession('Two'),
    });
    const queue = new SerialTaskQueue();
    const edited = makeSession('Edited');
    await queue.enqueue(() => store.saveDraft(buildStoredDraft(edited, 'd1', 'One', 1, 50)));
    const renamedList = await queue.enqueue(() => renameDraft(store, 'd1', '  Renamed  ', 60));
    expect(renamedList.find((draft) => draft.id === 'd1')?.name).toBe('Renamed');
    const renamed = await store.getDraft('d1');
    expect(renamed?.name).toBe('Renamed');
    expect(renamed?.session.name).toBe('Renamed');
    expect(renamed?.session.fields.name.value).toBe('Edited');

    const list = await store.listDrafts();
    await queue.enqueue(() => store.saveDraft(buildStoredDraft(makeSession('Latest'), 'd1', 'Renamed', 1, 70)));
    const deleted = await queue.enqueue(() => deleteDraftAndSelectNext(store, 'd1', list, 80));
    expect(deleted.nextDraft.id).toBe('d2');
    expect(deleted.session.fields.name.value).toBe('Two');
    expect(await store.getDraft('d1')).toBeNull();
    expect(await store.getActiveDraftId()).toBe('d2');
    expect((await store.listDrafts()).map((draft) => draft.id)).toEqual(['d2']);
    store.close();
  });

  test('queue continues after a rejected task', async () => {
    const queue = new SerialTaskQueue();
    await expect(
      queue.enqueue(async () => {
        throw new Error('first failed');
      }),
    ).rejects.toThrow('first failed');
    const result = await queue.enqueue(async () => 42);
    expect(result).toBe(42);
    await expect(queue.wait()).resolves.toBeUndefined();
  });

  test('creates an empty draft and marks it active', async () => {
    const store = await openStore();
    const created = await createEmptyDraft(store, '  Fresh  ', 'fresh', 100);
    expect(created.draft.name).toBe('Fresh');
    expect(created.draft.session.fields.name.value).toBe('');
    expect(await store.getActiveDraftId()).toBe('fresh');
    expect(created.list.map((draft) => draft.id)).toEqual(['fresh']);
    await expect(createEmptyDraft(store, '   ')).rejects.toThrow('must not be empty');
    store.close();
  });
});

describe('asset operations and persistence failures', () => {
  test('adds assets with collision suffixes and isolates drafts', async () => {
    const store = await openStore();
    const first = await addAssetToDraft(store, 'd1', [], {
      type: 'icon',
      name: 'main',
      ext: 'PNG',
      bytes: new Uint8Array([1, 2]),
      mime: 'image/png',
    });
    expect(first.asset.uri).toBe('embeded://assets/icon/main.png');
    expect(first.assets).toHaveLength(1);

    const second = await addAssetToDraft(store, 'd1', first.assets, {
      type: 'icon',
      name: 'main',
      ext: '.png',
      bytes: new Uint8Array([3]),
    });
    expect(second.asset.uri).toBe('embeded://assets/icon/main-2.png');
    expect(second.assets).toHaveLength(2);
    const stored = await store.getAsset('d1', second.asset.uri);
    expect(Array.from(new Uint8Array(stored?.bytes ?? new ArrayBuffer(0)))).toEqual([3]);
    expect(stored?.mime).toBe('image/png');

    await addAssetToDraft(store, 'd2', [], {
      type: 'icon',
      name: 'main',
      ext: 'png',
      bytes: new Uint8Array([9]),
    });
    expect(await store.getAsset('d2', 'embeded://assets/icon/main.png')).not.toBeNull();
    expect(await store.getAsset('d1', 'embeded://assets/icon/main.png')).not.toBeNull();
    store.close();
  });

  test('replaces asset bytes, updates extensions and removes the old key', async () => {
    const store = await openStore();
    const added = await addAssetToDraft(store, 'd1', [], {
      type: 'icon',
      name: 'main',
      ext: 'png',
      bytes: new Uint8Array([1]),
    });
    const replaced = await replaceAssetInDraft(
      store,
      'd1',
      added.assets,
      added.asset,
      new Uint8Array([2, 3]),
      'new.jpg',
      'image/jpeg',
    );
    expect(replaced.asset.uri).toBe('embeded://assets/icon/main.jpg');
    expect(replaced.asset.ext).toBe('jpg');
    expect(await store.getAsset('d1', 'embeded://assets/icon/main.png')).toBeNull();
    const stored = await store.getAsset('d1', replaced.asset.uri);
    expect(Array.from(new Uint8Array(stored?.bytes ?? new ArrayBuffer(0)))).toEqual([2, 3]);
    expect(stored?.mime).toBe('image/jpeg');

    const sameExt = await replaceAssetInDraft(
      store,
      'd1',
      replaced.assets,
      replaced.asset,
      new Uint8Array([4]),
      'ignored',
    );
    expect(sameExt.asset.uri).toBe(replaced.asset.uri);
    expect(await store.getAsset('d1', replaced.asset.uri)).not.toBeNull();
    store.close();
  });

  test('edits asset metadata, relocates stored keys and removes only the target record', async () => {
    const store = await openStore();
    const added = await addAssetToDraft(store, 'd1', [], {
      type: 'icon',
      name: 'main',
      ext: 'png',
      bytes: new Uint8Array([7, 8]),
    });
    const edited = await editAssetInDraft(store, 'd1', added.assets, added.asset, {
      ...added.asset,
      type: 'background',
      name: 'room',
      ext: '.PNG',
    });
    expect(edited.asset.uri).toBe('embeded://assets/background/room.png');
    expect(edited.asset.ext).toBe('png');
    expect(await store.getAsset('d1', added.asset.uri)).toBeNull();
    const moved = await store.getAsset('d1', edited.asset.uri);
    expect(moved?.type).toBe('background');
    expect(moved?.name).toBe('room');
    expect(Array.from(new Uint8Array(moved?.bytes ?? new ArrayBuffer(0)))).toEqual([7, 8]);

    const external = {
      type: 'icon',
      name: 'remote',
      uri: 'https://example.com/icon.png',
      ext: 'png',
    };
    const externalEdit = await editAssetInDraft(store, 'd1', [external], external, {
      ...external,
      name: 'renamed',
    });
    expect(externalEdit.asset.uri).toBe('https://example.com/icon.png');
    expect(externalEdit.asset.name).toBe('renamed');

    await addAssetToDraft(store, 'd2', [], {
      type: 'background',
      name: 'room',
      ext: 'png',
      bytes: new Uint8Array([6]),
    });
    const removed = await removeAssetFromDraft(store, 'd1', edited.assets, edited.asset);
    expect(removed.assets).toHaveLength(0);
    expect(await store.getAsset('d1', edited.asset.uri)).toBeNull();
    expect(await store.getAsset('d2', edited.asset.uri)).not.toBeNull();
    store.close();
  });

  test('persists imported drafts and rolls back on storage failure', async () => {
    const store = await openStore();
    const uri = 'embeded://assets/icon/main.png';
    const imported = makeImportedCard(uri);
    const saved = await persistImportedDraft(store, imported, 'imported-1', 100);
    expect(saved.draft.name).toBe('Imported');
    expect(saved.draft.session.id).toBe('imported-1');
    expect(saved.draft.session.fields.name.value).toBe('Imported');
    expect(saved.draft.session.metadata?.tags).toEqual(['tag']);
    expect(saved.draft.session.assets).toHaveLength(1);
    expect(saved.draft.session.charxExtras?.['module.risum']).toBeTruthy();
    expect(await store.getActiveDraftId()).toBe('imported-1');
    expect(await store.getAsset('imported-1', uri)).not.toBeNull();

    await store.saveDraft({
      id: 'existing',
      name: 'Existing',
      createdAt: 1,
      updatedAt: 1,
      session: makeSession('Existing'),
    });
    await store.setActiveDraftId('existing');
    store.putAssetFromBytes = async () => {
      throw new Error('quota exceeded');
    };
    await expect(persistImportedDraft(store, imported, 'will-fail', 200)).rejects.toThrow('quota exceeded');
    expect(await store.getDraft('will-fail')).toBeNull();
    expect(await store.getActiveDraftId()).toBe('existing');
    expect(await store.getAsset('will-fail', uri)).toBeNull();
    store.close();
  });

  test('asset write failures reject before state changes and leave prior records intact', async () => {
    const store = await openStore();
    store.putAssetFromBytes = async () => {
      throw new Error('disk full');
    };
    const original = [{ type: 'icon', name: 'main', ext: 'png', uri: 'embeded://assets/icon/main.png' }];
    await expect(
      addAssetToDraft(store, 'd1', original, {
        type: 'icon',
        name: 'main',
        ext: 'png',
        bytes: new Uint8Array([1]),
      }),
    ).rejects.toThrow('disk full');
    expect(original).toHaveLength(1);
    expect(await store.listAssets('d1')).toHaveLength(0);
    store.close();
  });

  test('new IDs are unique and carry their prefix', () => {
    const first = newId('draft');
    const second = newId('draft');
    expect(first.startsWith('draft-')).toBe(true);
    expect(first).not.toBe(second);
  });
});
