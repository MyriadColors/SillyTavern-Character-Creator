import { describe, expect, test } from 'vitest';
import {
  buildExportCardFromSession,
  buildOverrideCharacter,
  collectCharxAssetBytes,
  decodeCharxExtras,
  selectPngBaseForCard,
} from '../character-card/export-actions.js';
import { cardToSession, createDefaultMetadata } from '../character-card/convert.js';
import { bytesToBase64 } from '../character-card/encoding.js';
import { encodeDataUri, embeddedAssetUri, isPngBytes } from '../character-card/io/assets.js';
import { writeCharx, parseCharx } from '../character-card/io/charx.js';
import { importCardFile, type ImportableCardFile } from '../character-card/io/import.js';
import { parseCardJson, serializeCardJson } from '../character-card/io/json.js';
import { encodePngWithCard, parsePngCard, placeholderPng, readPngChunks } from '../character-card/io/png.js';
import { worldInfoToCharacterBook, type WorldInfoEntryLike } from '../character-card/character-book.js';
import type { CharacterCardV3 } from '../character-card/types.js';
import type { Session } from '../generate.js';

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(new ArrayBuffer(bytes.length));
  copy.set(bytes);
  return copy.buffer;
}

function makeFile(name: string, bytes: Uint8Array, size: number = bytes.length): ImportableCardFile {
  const copy = new Uint8Array(bytes);
  return {
    name,
    size,
    text: async () => new TextDecoder().decode(copy),
    arrayBuffer: async () => toArrayBuffer(copy),
  };
}

function makeCard(overrides: Partial<CharacterCardV3['data']> = {}): CharacterCardV3 {
  return {
    spec: 'chara_card_v3',
    spec_version: '3.0',
    future_root: { keep: true },
    data: {
      name: 'Round Trip',
      description: 'Original description',
      personality: 'Kind',
      scenario: 'Castle',
      first_mes: 'Hello',
      mes_example: '<START>',
      creator_notes: 'Notes',
      system_prompt: 'System',
      post_history_instructions: 'Post',
      alternate_greetings: ['Alt 1', 'Alt 2'],
      tags: ['tag'],
      creator: 'Author',
      character_version: '1.0',
      extensions: { custom: { keep: true } },
      group_only_greetings: ['Group'],
      source: ['https://example.com/card'],
      creation_date: 100,
      modification_date: 200,
      future_data: { keep: true },
      ...overrides,
    },
  };
}

function sessionFromCard(card: CharacterCardV3): Session {
  const loaded = cardToSession(card);
  return {
    selectedCharacterIndexes: [],
    selectedWorldNames: [],
    fields: loaded.fields,
    draftFields: {},
    lastLoadedCharacterId: '',
    metadata: loaded.metadata,
    characterBook: loaded.characterBook,
    assets: loaded.assets,
    baseCard: loaded.baseCard,
  };
}

function findChunks(bytes: Uint8Array, type: string): Uint8Array[] {
  return readPngChunks(bytes)
    .filter((chunk) => chunk.type === type)
    .map((chunk) => chunk.data);
}

describe('CCv3 end-to-end round trips', () => {
  test('JSON import, edit, export and re-import preserve unknown data and assets', async () => {
    const dataUri = encodeDataUri('image/png', new Uint8Array([1, 2, 3, 4]));
    const card = makeCard({
      assets: [
        {
          type: 'icon',
          uri: dataUri,
          name: 'main',
          ext: 'png',
          future_asset: 'keep',
        },
      ],
      character_book: {
        name: 'Book',
        extensions: { future_book: { keep: true } },
        entries: [
          {
            keys: ['key'],
            content: 'Lore',
            extensions: { future_entry: 7 },
            enabled: true,
            insertion_order: 10,
            use_regex: false,
            future_entry_field: 'keep',
          },
        ],
      },
    });
    const imported = await importCardFile(
      makeFile('card.json', new TextEncoder().encode(serializeCardJson(card))),
    );
    expect(imported.format).toBe('json');
    expect(Array.from(imported.assetBytesByUri[dataUri] ?? [])).toEqual([1, 2, 3, 4]);
    expect(imported.suggestedName).toBe('Round Trip');

    const session = sessionFromCard(imported.card);
    session.fields.name.value = 'Edited Name';
    session.fields.description.value = 'Edited description';
    session.metadata = { ...(session.metadata ?? createDefaultMetadata()), creator: 'New Author', tags: ['new'] };
    const built = buildExportCardFromSession(session, 5000);
    expect(built.card.data.creation_date).toBe(100);
    expect(built.card.data.modification_date).toBe(5000);

    const exportedJson = serializeCardJson(built.card);
    const reimported = await importCardFile(makeFile('edited.json', new TextEncoder().encode(exportedJson)));
    const finalCard = reimported.card;
    expect(finalCard.data.name).toBe('Edited Name');
    expect(finalCard.data.creator).toBe('New Author');
    expect(finalCard.data.tags).toEqual(['new']);
    expect(finalCard.future_root).toEqual({ keep: true });
    expect(finalCard.data.future_data).toEqual({ keep: true });
    expect(finalCard.data.source).toEqual(['https://example.com/card']);
    expect(finalCard.data.creation_date).toBe(100);
    expect(finalCard.data.modification_date).toBe(5000);
    expect(finalCard.data.assets?.[0]).toMatchObject({ uri: dataUri, future_asset: 'keep' });
    expect(finalCard.data.character_book?.extensions).toEqual({ future_book: { keep: true } });
    expect(finalCard.data.character_book?.entries[0].extensions).toEqual({ future_entry: 7 });
    expect(finalCard.data.character_book?.entries[0].future_entry_field).toBe('keep');
    expect(Array.from(reimported.assetBytesByUri[dataUri] ?? [])).toEqual([1, 2, 3, 4]);
  });

  test('PNG import, icon attachment, edit and V2-backfilled export preserve image data', async () => {
    const sourceCard = makeCard({ assets: [] });
    const sourcePng = encodePngWithCard(placeholderPng(), sourceCard, { v2Backfill: false });
    const imported = await importCardFile(makeFile('card.png', sourcePng));
    expect(imported.format).toBe('png');
    expect(imported.card.data.assets?.[0]).toMatchObject({
      type: 'icon',
      name: 'main',
      ext: 'png',
      uri: embeddedAssetUri('icon', 'main', 'png'),
    });
    const iconUri = imported.card.data.assets?.[0].uri ?? '';
    expect(Array.from(imported.assetBytesByUri[iconUri] ?? [])).toEqual(Array.from(sourcePng));

    const session = sessionFromCard(imported.card);
    session.fields.name.value = 'PNG Edited';
    const built = buildExportCardFromSession(session, 6000);
    const pngBase = await selectPngBaseForCard(built.card, async (asset) => {
      const bytes = imported.assetBytesByUri[asset.uri];
      return bytes ? { bytes, mime: 'image/png' } : null;
    });
    expect(pngBase.warnings).toEqual([]);
    const encoded = encodePngWithCard(pngBase.bytes, built.card, { v2Backfill: true });
    expect(findChunks(encoded, 'IDAT')).toEqual(findChunks(placeholderPng(), 'IDAT'));
    const chunkTypes = readPngChunks(encoded).map((chunk) => chunk.type);
    expect(chunkTypes).toContain('IDAT');
    const cardChunkCount = readPngChunks(encoded).filter((chunk) => {
      if (chunk.type !== 'tEXt') return false;
      const text = new TextDecoder().decode(chunk.data);
      return text.startsWith('ccv3\u0000') || text.startsWith('chara\u0000');
    }).length;
    expect(cardChunkCount).toBe(2);

    const reparsed = parsePngCard(encoded);
    expect(reparsed.card.data.name).toBe('PNG Edited');
    expect(reparsed.card.data.creation_date).toBe(100);
    expect(reparsed.card.data.modification_date).toBe(6000);
    expect(readPngChunks(encoded).some((chunk) => chunk.type === 'tEXt')).toBe(true);
  });

  test('CHARX multi-asset archive round trip preserves untouched bytes and extra files', async () => {
    const iconUri = embeddedAssetUri('icon', 'main', 'png');
    const bgUri = embeddedAssetUri('background', 'room', 'jpg');
    const card = makeCard({
      assets: [
        { type: 'icon', uri: iconUri, name: 'main', ext: 'png' },
        { type: 'background', uri: bgUri, name: 'room', ext: 'jpg' },
      ],
    });
    const iconBytes = new Uint8Array([137, 80, 78, 71, 1, 2]);
    const backgroundBytes = new Uint8Array([255, 216, 255, 9, 8]);
    const extraBytes = new Uint8Array([4, 3, 2, 1]);
    const archive = writeCharx(
      card,
      { [iconUri]: iconBytes, [bgUri]: backgroundBytes },
      { extraFiles: { 'module.risum': extraBytes } },
    );
    const imported = await importCardFile(makeFile('card.charx', archive.bytes));
    expect(imported.format).toBe('charx');
    expect(Array.from(imported.extraFiles['module.risum'] ?? [])).toEqual([4, 3, 2, 1]);

    const session = sessionFromCard(imported.card);
    session.fields.name.value = 'CHARX Edited';
    const built = buildExportCardFromSession(session, 7000);
    const assetBytes = await collectCharxAssetBytes(built.card, async (asset) => {
      const bytes = imported.assetBytesByUri[asset.uri];
      return bytes ? { bytes, mime: 'application/octet-stream' } : null;
    });
    const decodedExtras = decodeCharxExtras({
      charxExtras: Object.fromEntries(
        Object.entries(imported.extraFiles).map(([path, bytes]) => [path, bytesToBase64(bytes)]),
      ),
    });
    expect(decodedExtras.warnings).toEqual([]);
    const exported = writeCharx(built.card, assetBytes, { extraFiles: decodedExtras.extraFiles });
    const parsed = parseCharx(exported.bytes);
    expect(parsed.card.data.name).toBe('CHARX Edited');
    expect(parsed.card.future_root).toEqual({ keep: true });
    expect(Array.from(parsed.assetBytesByUri[iconUri] ?? [])).toEqual(Array.from(iconBytes));
    expect(Array.from(parsed.assetBytesByUri[bgUri] ?? [])).toEqual(Array.from(backgroundBytes));
    expect(Array.from(parsed.extraFiles['module.risum'] ?? [])).toEqual(Array.from(extraBytes));
  });

  test('World Info snapshots survive export and re-import without mutating the source', async () => {
    const worldEntries: Array<WorldInfoEntryLike & { custom?: { keep: boolean } }> = [
      {
        uid: 1,
        key: ['Dragon'],
        keysecondary: ['fire'],
        content: 'Dragons breathe fire.',
        comment: 'Dragon lore',
        order: 25,
        position: 0,
        disable: false,
        caseSensitive: true,
        useRegex: false,
        probability: 80,
        custom: { keep: true },
      },
      {
        uid: 2,
        key: ['Castle'],
        content: 'A castle.',
        disable: true,
        position: 1,
      },
    ];
    const snapshot = JSON.stringify(worldEntries);
    const book = worldInfoToCharacterBook(worldEntries, { name: 'World' });
    const session = sessionFromCard(makeCard());
    session.characterBook = book;
    const built = buildExportCardFromSession(session, 8000);
    const exportedJson = serializeCardJson(built.card);
    const reimported = parseCardJson(exportedJson).card;
    expect(reimported.data.character_book).toEqual(book);
    expect(reimported.data.character_book?.entries[0].extensions.st_world_info_compat).toMatchObject({
      probability: 80,
      custom: { keep: true },
    });
    expect(JSON.stringify(worldEntries)).toBe(snapshot);
  });
});

describe('export orchestration', () => {
  test('selects the main PNG icon and reports placeholder fallbacks', async () => {
    const iconPng = placeholderPng();
    const alternatePng = new Uint8Array([137, 80, 78, 71, 9, 9, 9, 9]);
    const card = makeCard({
      assets: [
        { type: 'icon', uri: embeddedAssetUri('icon', 'alt', 'png'), name: 'alt', ext: 'png' },
        { type: 'icon', uri: embeddedAssetUri('icon', 'main', 'png'), name: 'main', ext: 'png' },
        { type: 'background', uri: embeddedAssetUri('background', 'room', 'png'), name: 'room', ext: 'png' },
      ],
    });
    const mainUri = embeddedAssetUri('icon', 'main', 'png');
    const selected = await selectPngBaseForCard(card, async (asset) => {
      if (asset.uri === mainUri) return { bytes: iconPng, mime: 'image/png' };
      return { bytes: alternatePng, mime: 'image/png' };
    });
    expect(selected.bytes).toEqual(iconPng);
    expect(selected.warnings).toEqual([]);

    const nonPng = await selectPngBaseForCard(card, async (asset) => ({
      bytes: asset.uri === mainUri ? new Uint8Array([1, 2, 3]) : alternatePng,
      mime: asset.uri === mainUri ? 'image/jpeg' : 'image/png',
    }));
    expect(isPngBytes(nonPng.bytes)).toBe(true);
    expect(nonPng.warnings.some((warning) => warning.includes('not a PNG'))).toBe(true);
    expect(nonPng.warnings.some((warning) => warning.includes('placeholder'))).toBe(true);

    const noAssets = makeCard({ assets: [] });
    const missing = await selectPngBaseForCard(noAssets, async () => null);
    expect(isPngBytes(missing.bytes)).toBe(true);
    expect(missing.warnings).toHaveLength(1);
    expect(missing.warnings[0]).toContain('placeholder');

    const failedRead = selectPngBaseForCard(card, async () => {
      throw new Error('storage unavailable');
    });
    await expect(failedRead).rejects.toThrow('storage unavailable');
  });

  test('CHARX export warns for missing bytes and invalid preserved extras', async () => {
    const card = makeCard({
      assets: [
        {
          type: 'icon',
          uri: embeddedAssetUri('icon', 'main', 'png'),
          name: 'main',
          ext: 'png',
        },
      ],
    });
    const collected = await collectCharxAssetBytes(card, async () => null);
    expect(collected).toEqual({});
    const written = writeCharx(card, collected);
    expect(written.warnings.some((warning) => warning.includes('No bytes available'))).toBe(true);

    const extras = decodeCharxExtras({ charxExtras: { 'bad.bin': '!!!not-base64!!!', 'good.txt': 'aGVsbG8=' } });
    expect(Array.from(extras.extraFiles['good.txt'] ?? [])).toEqual([104, 101, 108, 108, 111]);
    expect(extras.warnings.some((warning) => warning.includes('bad.bin'))).toBe(true);
  });

  test('override payload preserves runtime data and full CCv3 fields', () => {
    const card = makeCard({
      assets: [{ type: 'icon', uri: embeddedAssetUri('icon', 'main', 'png'), name: 'main', ext: 'png' }],
      character_book: {
        name: 'Book',
        extensions: { keep: true },
        entries: [
          {
            keys: ['k'],
            content: 'c',
            extensions: {},
            enabled: true,
            insertion_order: 1,
            use_regex: false,
          },
        ],
      },
    });
    const loaded = {
      avatar: 'alice.png',
      name: 'Old Name',
      chat: 'chat-123',
      create_date: 'yesterday',
      data: { old_field: true },
    };
    const merged = buildOverrideCharacter(loaded, card);
    expect(merged.avatar).toBe('alice.png');
    expect(merged.chat).toBe('chat-123');
    expect(merged.create_date).toBe('yesterday');
    expect(merged.name).toBe('Round Trip');
    expect(merged.description).toBe('Original description');
    expect(merged.data.name).toBe('Round Trip');
    expect(merged.data.character_book?.name).toBe('Book');
    expect(merged.data.assets).toHaveLength(1);
    expect(merged.data.source).toEqual(['https://example.com/card']);
    expect(merged.data.future_data).toEqual({ keep: true });
    expect(merged.future_root).toEqual({ keep: true });
    expect(loaded.name).toBe('Old Name');
  });

  test('import dispatch rejects unsupported names and oversized files before reading', async () => {
    let readCalled = false;
    const oversized: ImportableCardFile = {
      name: 'huge.json',
      size: 8 * 1024 * 1024 + 1,
      text: async () => {
        readCalled = true;
        return '{}';
      },
      arrayBuffer: async () => {
        readCalled = true;
        return new ArrayBuffer(0);
      },
    };
    await expect(importCardFile(oversized)).rejects.toThrow('too large');
    expect(readCalled).toBe(false);
    await expect(importCardFile(makeFile('card.txt', new Uint8Array([1])))).rejects.toThrow('Unsupported');
  });
});
