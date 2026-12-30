import { describe, expect, test } from 'vitest';
import { zipSync, strToU8 } from 'fflate';
import { finalizeCardForExport, parseCardJson, serializeCardJson } from '../character-card/io/json.js';
import { parseCharx, writeCharx } from '../character-card/io/charx.js';
import {
  MAX_ASSET_BYTES,
  MAX_CARD_JSON_BYTES,
  classifyAssetUri,
  decodeDataUri,
  embeddedAssetUri,
  encodeDataUri,
  extensionFromFileName,
  extractDataUriAssets,
  uniqueEmbeddedAssetUri,
  validateAsset,
} from '../character-card/io/assets.js';
import type { CharacterCardV3 } from '../character-card/types.js';

const makeCard = (): CharacterCardV3 => ({
  spec: 'chara_card_v3',
  spec_version: '3.0',
  data: {
    name: 'Char',
    description: 'Desc',
    personality: '',
    scenario: '',
    first_mes: 'Hi',
    mes_example: '',
    creator_notes: '',
    system_prompt: '',
    post_history_instructions: '',
    alternate_greetings: [],
    tags: [],
    creator: '',
    character_version: '',
    extensions: {},
    group_only_greetings: [],
    assets: [
      {
        type: 'icon',
        uri: embeddedAssetUri('icon', 'main', 'png'),
        name: 'main',
        ext: 'png',
      },
      {
        type: 'background',
        uri: embeddedAssetUri('background', 'room', 'jpg'),
        name: 'room',
        ext: 'jpg',
      },
    ],
  },
  unknown_root: { keep: true },
});

describe('JSON card codec', () => {
  test('parses, serializes and preserves unknown fields', () => {
    const card = makeCard();
    const parsed = parseCardJson(serializeCardJson(card));
    expect(parsed.card.unknown_root).toEqual({ keep: true });
    expect(parsed.card.data.name).toBe('Char');
  });

  test('rejects invalid JSON and oversized required structures', () => {
    expect(() => parseCardJson('{nope')).toThrow();
    expect(() => parseCardJson('[]')).toThrow();
    expect(() => parseCardJson('null')).toThrow();
    expect(() => parseCardJson('42')).toThrow();
    expect(() => parseCardJson('"text"')).toThrow();
    expect(() => parseCardJson(' '.repeat(MAX_CARD_JSON_BYTES + 1))).toThrow('byte limit');
  });

  test('finalize fills defaults and warns', () => {
    const card = makeCard();
    delete card.data.assets;
    delete card.data.creation_date;
    const result = finalizeCardForExport(card, 1000);
    expect(result.card.data.assets?.[0].uri).toBe('ccdefault:');
    expect(result.card.data.creation_date).toBe(1000);
    expect(result.card.data.modification_date).toBe(1000);
    expect(result.warnings.length).toBeGreaterThan(0);
    expect(result.warnings.some((warning) => warning.includes('default icon'))).toBe(true);
  });

  test('finalize warns for an empty name and serialization uses indentation and escaping', () => {
    const card = makeCard();
    card.data.name = '   ';
    const result = finalizeCardForExport(card, 2000);
    expect(result.warnings.some((warning) => warning.includes('name is empty'))).toBe(true);

    const original = makeCard();
    original.data.description = 'Line "one"\nLine two 龙 \\ slash';
    const serialized = serializeCardJson(original);
    expect(serialized.startsWith('{\n  "spec"')).toBe(true);
    const reparsed = parseCardJson(serialized);
    expect(reparsed.card.data.description).toBe(original.data.description);
    expect(reparsed.card.data.name).toBe('Char');
  });
});

describe('asset URI handling', () => {
  test('classifies allowed and unsafe URIs', () => {
    expect(classifyAssetUri('ccdefault:').kind).toBe('default');
    expect(classifyAssetUri('CCDEFAULT:').kind).toBe('default');
    expect(classifyAssetUri('embeded://assets/icon/main.png').kind).toBe('embedded');
    expect(classifyAssetUri('EMBEDED://assets/icon/main.png').kind).toBe('embedded');
    expect(classifyAssetUri('data:image/png;base64,AA==').kind).toBe('data');
    expect(classifyAssetUri('https://example.com/a.png').kind).toBe('https');
    expect(classifyAssetUri('HTTPS://example.com/a.png').kind).toBe('https');
    expect(classifyAssetUri('http://example.com/a.png').kind).toBe('unsupported');
    expect(classifyAssetUri('HTTP://example.com/a.png').kind).toBe('unsupported');
    expect(classifyAssetUri('javascript:alert(1)').kind).toBe('unsupported');
    expect(classifyAssetUri('JAVASCRIPT:alert(1)').kind).toBe('unsupported');
    expect(classifyAssetUri('file:///tmp/a.png').kind).toBe('unsupported');
    expect(classifyAssetUri('assets/a.png').kind).toBe('unsupported');
  });

  test('decodes and encodes data URIs and rejects malformed payloads', () => {
    const bytes = new Uint8Array([1, 2, 3, 255]);
    const uri = encodeDataUri('image/png', bytes);
    const decoded = decodeDataUri(uri);
    expect(decoded.mime).toBe('image/png');
    expect(Array.from(decoded.bytes)).toEqual([1, 2, 3, 255]);
    expect(() => decodeDataUri('data:image/png;base64')).toThrow('comma');
    expect(() => decodeDataUri('data:image/png;base64,!!!')).toThrow();
    expect(() => decodeDataUri('data:image/png;base64,   ')).toThrow('empty base64');
    const noMime = decodeDataUri('data:;base64,AA==');
    expect(noMime.mime).toBe('application/octet-stream');
    expect(Array.from(noMime.bytes)).toEqual([0]);
    const plain = decodeDataUri('data:text/plain,hello%20world');
    expect(plain.mime).toBe('text/plain');
    expect(new TextDecoder().decode(plain.bytes)).toBe('hello world');
  });

  test('sanitizes embedded URI segments and generates collision-free URIs', () => {
    expect(embeddedAssetUri('bad/type', '../My File', '.PNG')).toBe(
      'embeded://assets/badtype/My_File.png',
    );
    expect(embeddedAssetUri('///', '🎭', '...')).toBe('embeded://assets/asset/asset.bin');
    expect(embeddedAssetUri('icon', 'main', 'tar.gz')).toBe('embeded://assets/icon/main.tar.gz');
    expect(extensionFromFileName('file')).toBe('');
    expect(extensionFromFileName('archive.tar.gz')).toBe('gz');
    expect(extensionFromFileName('.env')).toBe('');
    expect(extensionFromFileName('name.')).toBe('');
    expect(extensionFromFileName('DIR/FILE.PNG')).toBe('png');

    const main = embeddedAssetUri('icon', 'main', 'png');
    const assets = [
      { type: 'icon', name: 'main', ext: 'png', uri: main },
      { type: 'icon', name: 'main', ext: 'png', uri: embeddedAssetUri('icon', 'main-2', 'png') },
    ];
    expect(uniqueEmbeddedAssetUri([assets[0]], 'icon', 'main', 'png')).toBe(
      embeddedAssetUri('icon', 'main-2', 'png'),
    );
    expect(uniqueEmbeddedAssetUri(assets, 'icon', 'main', 'png')).toBe(
      embeddedAssetUri('icon', 'main-3', 'png'),
    );
    expect(uniqueEmbeddedAssetUri(assets, 'icon', 'main', 'png', main)).toBe(main);
  });

  test('extracts data URI assets and validates asset metadata', () => {
    const card = makeCard();
    card.data.assets = [
      { type: 'icon', uri: encodeDataUri('image/png', new Uint8Array([9, 8])), name: 'main', ext: 'png' },
      { type: 'background', uri: 'http://insecure.example/x.png', name: 'x', ext: 'PNG' },
      { type: 'icon', uri: 'data:image/png;base64,!!!', name: 'bad', ext: 'png' },
      { type: 'icon', uri: 'file:///tmp/x.png', name: 'file', ext: 'png' },
    ];
    const snapshot = JSON.stringify(card);
    const extracted = extractDataUriAssets(card);
    expect(extracted.assets).toHaveLength(1);
    expect(Array.from(extracted.assets[0].bytes)).toEqual([9, 8]);
    expect(extracted.warnings.length).toBeGreaterThanOrEqual(3);
    expect(JSON.stringify(card)).toBe(snapshot);
    expect(validateAsset(card.data.assets[1]).length).toBeGreaterThan(0);
    expect(validateAsset({ type: '', uri: 'ccdefault:', name: '', ext: '.png' }).length).toBe(3);
  });
});

describe('CHARX codec', () => {
  test('round-trips card and embedded asset bytes', () => {
    const card = makeCard();
    const assetBytes = {
      [card.data.assets?.[0].uri ?? '']: new Uint8Array([137, 80, 78, 71]),
      [card.data.assets?.[1].uri ?? '']: new Uint8Array([255, 216, 255]),
    };
    const written = writeCharx(card, assetBytes, {
      extraFiles: { 'module.risum': new Uint8Array([1, 2, 3]) },
    });
    expect(written.warnings).toEqual([]);
    const parsed = parseCharx(written.bytes);
    expect(parsed.card.data.name).toBe('Char');
    expect(parsed.card.unknown_root).toEqual({ keep: true });
    expect(Array.from(parsed.assetBytesByUri[card.data.assets?.[0].uri ?? ''] ?? [])).toEqual([137, 80, 78, 71]);
    expect(Array.from(parsed.assetBytesByUri[card.data.assets?.[1].uri ?? ''] ?? [])).toEqual([255, 216, 255]);
    expect(Array.from(parsed.extraFiles['module.risum'] ?? [])).toEqual([1, 2, 3]);
  });

  test('warns about missing asset bytes and unsupported URIs', () => {
    const card = makeCard();
    card.data.assets?.push({ type: 'icon', uri: 'http://example.com/x.png', name: 'bad', ext: 'png' });
    const written = writeCharx(card, {});
    expect(written.warnings.some((warning) => warning.includes('No bytes available'))).toBe(true);
    expect(written.warnings.some((warning) => warning.includes('HTTP'))).toBe(true);
  });

  test('rejects traversal, absolute paths and missing card.json', () => {
    const traversal = zipSync({ '../evil.txt': strToU8('x') });
    expect(() => parseCharx(traversal)).toThrow();
    const absolute = zipSync({ '/evil.txt': strToU8('x') });
    expect(() => parseCharx(absolute)).toThrow();
    const missing = zipSync({ 'other.txt': strToU8('x') });
    expect(() => parseCharx(missing)).toThrow();
    const corrupt = new Uint8Array([1, 2, 3, 4]);
    expect(() => parseCharx(corrupt)).toThrow();
  });

  test('resolves data URI assets inside CHARX', () => {
    const card = makeCard();
    card.data.assets = [
      {
        type: 'icon',
        uri: encodeDataUri('image/png', new Uint8Array([7, 7])),
        name: 'main',
        ext: 'png',
      },
    ];
    const archive = zipSync({ 'card.json': strToU8(serializeCardJson(card)) });
    const parsed = parseCharx(archive);
    expect(Array.from(parsed.assetBytesByUri[card.data.assets[0].uri] ?? [])).toEqual([7, 7]);
  });

  test('rejects every unsafe path shape and directory traversal', () => {
    const paths = [
      '/evil.txt',
      '../evil.txt',
      'a/../evil.txt',
      'a//b.txt',
      'a\\b.txt',
      'C:/evil.txt',
      './evil.txt',
      '.',
      'a/./b.txt',
    ];
    for (const path of paths) {
      const archive = zipSync({ [path]: strToU8('x') });
      expect(() => parseCharx(archive), path).toThrow('Could not read CHARX archive');
    }
  });

  test('ignores directory entries and preserves only extra root files', () => {
    const card = makeCard();
    card.data.assets = [
      {
        type: 'icon',
        uri: embeddedAssetUri('icon', 'main', 'png'),
        name: 'main',
        ext: 'png',
      },
    ];
    const archive = zipSync({
      'card.json': strToU8(serializeCardJson(card)),
      'assets/icon/main.png': new Uint8Array([1, 2, 3]),
      'assets/unreferenced.png': new Uint8Array([9, 9]),
      'module.risum': new Uint8Array([4, 5]),
      'assets/': new Uint8Array(0),
    });
    const parsed = parseCharx(archive);
    expect(Object.keys(parsed.extraFiles)).toEqual(['module.risum']);
    expect(Array.from(parsed.assetBytesByUri[card.data.assets[0].uri] ?? [])).toEqual([1, 2, 3]);
    expect(Object.keys(parsed.assetBytesByUri)).toEqual([card.data.assets[0].uri]);

    const rewritten = writeCharx(parsed.card, parsed.assetBytesByUri, { extraFiles: parsed.extraFiles });
    const reparsed = parseCharx(rewritten.bytes);
    expect(Object.keys(reparsed.extraFiles)).toEqual(['module.risum']);
    expect(Array.from(reparsed.extraFiles['module.risum'] ?? [])).toEqual([4, 5]);
    expect(reparsed.card.unknown_root).toEqual({ keep: true });
  });

  test('warns about missing embedded assets without discarding the card', () => {
    const card = makeCard();
    const archive = zipSync({ 'card.json': strToU8(serializeCardJson(card)) });
    const parsed = parseCharx(archive);
    expect(parsed.card.data.name).toBe('Char');
    expect(Object.keys(parsed.assetBytesByUri)).toHaveLength(0);
    expect(parsed.warnings.filter((warning) => warning.includes('missing embedded asset'))).toHaveLength(2);
  });

  test('rejects unsupported compression methods and corrupt central directories', () => {
    const card = makeCard();
    const archive = zipSync({ 'card.json': strToU8(serializeCardJson(card)) }, { level: 0 });
    const patched = patchCompressionMethod(archive, 99);
    expect(() => parseCharx(patched)).toThrow('Could not read CHARX archive');
    const corruptCentral = new Uint8Array(archive);
    const centralOffset = findSignature(corruptCentral, [0x50, 0x4b, 0x01, 0x02]);
    expect(centralOffset).toBeGreaterThanOrEqual(0);
    corruptCentral[centralOffset + 28] = 0xff;
    corruptCentral[centralOffset + 29] = 0xff;
    expect(() => parseCharx(corruptCentral)).toThrow('Could not read CHARX archive');
  });

  test('enforces entry count, compression ratio and per-entry size limits', () => {
    const card = makeCard();
    const cardBytes = strToU8(serializeCardJson(card));

    const many: Record<string, Uint8Array> = { 'card.json': cardBytes };
    for (let index = 0; index < 501; index += 1) {
      many[`note-${index}.txt`] = strToU8('x');
    }
    expect(() => parseCharx(zipSync(many))).toThrow('more than');

    const bomb = zipSync({
      'card.json': cardBytes,
      'big.bin': new Uint8Array(2 * 1024 * 1024),
    });
    expect(() => parseCharx(bomb)).toThrow('compression ratio');

    const oversized = zipSync({
      'card.json': cardBytes,
      'huge.bin': new Uint8Array(MAX_ASSET_BYTES + 1),
    });
    expect(() => parseCharx(oversized)).toThrow('per-asset size limit');
  });

  test('writeCharx ignores unsafe and oversized extra files with warnings', () => {
    const card = makeCard();
    const result = writeCharx(card, {}, {
      extraFiles: {
        '../evil.txt': strToU8('x'),
        'assets/ignored.txt': strToU8('x'),
        'card.json': strToU8('{}'),
        'huge.bin': new Uint8Array(MAX_ASSET_BYTES + 1),
        'safe.txt': strToU8('safe'),
      },
    });
    expect(result.warnings.some((warning) => warning.includes('unsafe extra'))).toBe(true);
    expect(result.warnings.some((warning) => warning.includes('oversized extra'))).toBe(true);
    const parsed = parseCharx(result.bytes);
    expect(Object.keys(parsed.extraFiles)).toEqual(['safe.txt']);
  });
});

function findSignature(bytes: Uint8Array, signature: number[], start = 0): number {
  for (let offset = start; offset <= bytes.length - signature.length; offset += 1) {
    let matches = true;
    for (let index = 0; index < signature.length; index += 1) {
      if (bytes[offset + index] !== signature[index]) {
        matches = false;
        break;
      }
    }
    if (matches) return offset;
  }
  return -1;
}

function patchCompressionMethod(zip: Uint8Array, method: number): Uint8Array {
  const patched = new Uint8Array(zip);
  const local = findSignature(patched, [0x50, 0x4b, 0x03, 0x04]);
  const central = findSignature(patched, [0x50, 0x4b, 0x01, 0x02]);
  if (local < 0 || central < 0) throw new Error('Test archive is missing ZIP headers.');
  patched[local + 8] = method;
  patched[local + 9] = 0;
  patched[central + 10] = method;
  patched[central + 11] = 0;
  return patched;
}
