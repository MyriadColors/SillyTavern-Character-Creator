import { describe, expect, test } from 'vitest';
import { base64ToBytes, bytesToBase64, utf8Decode, utf8Encode } from '../character-card/encoding.js';
import {
  buildV2Projection,
  crc32,
  encodePngWithCard,
  parsePngCard,
  placeholderPng,
  readPngChunks,
} from '../character-card/io/png.js';
import type { CharacterCardV3 } from '../character-card/types.js';

const card: CharacterCardV3 = {
  spec: 'chara_card_v3',
  spec_version: '3.0',
  data: {
    name: 'Ünïcode 龙',
    description: 'Desc',
    personality: 'Kind',
    scenario: 'Castle',
    first_mes: 'Hello',
    mes_example: '',
    creator_notes: 'Notes 龙',
    system_prompt: '',
    post_history_instructions: '',
    alternate_greetings: [],
    tags: ['tag'],
    creator: 'Author',
    character_version: '1.0',
    extensions: {},
    group_only_greetings: [],
  },
};

function writeUint32(bytes: Uint8Array, offset: number, value: number): void {
  bytes[offset] = (value >>> 24) & 0xff;
  bytes[offset + 1] = (value >>> 16) & 0xff;
  bytes[offset + 2] = (value >>> 8) & 0xff;
  bytes[offset + 3] = value & 0xff;
}

function ascii(text: string): Uint8Array {
  const bytes = new Uint8Array(text.length);
  for (let index = 0; index < text.length; index += 1) bytes[index] = text.charCodeAt(index);
  return bytes;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  writeUint32(out, 0, data.length);
  out.set(ascii(type), 4);
  out.set(data, 8);
  writeUint32(out, 8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

function textChunk(keyword: string, text: string): Uint8Array {
  const keyBytes = ascii(keyword);
  const data = new Uint8Array(keyBytes.length + 1 + text.length);
  data.set(keyBytes, 0);
  data[keyBytes.length] = 0;
  data.set(ascii(text), keyBytes.length + 1);
  return chunk('tEXt', data);
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function basePng(extra: Uint8Array[] = []): Uint8Array {
  return concat([
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', new Uint8Array([0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0])),
    chunk('IDAT', new Uint8Array([1, 2, 3, 4, 5])),
    ...extra,
    chunk('IEND', new Uint8Array()),
  ]);
}

function encodedCardJson(value: unknown): string {
  return bytesToBase64(utf8Encode(JSON.stringify(value)));
}

describe('PNG card codec', () => {
  test('reads ccv3 tEXt chunk and preserves UTF-8', () => {
    const png = basePng([textChunk('ccv3', encodedCardJson(card))]);
    const parsed = parsePngCard(png);
    expect(parsed.chunkKeyword).toBe('ccv3');
    expect(parsed.card.data.name).toBe('Ünïcode 龙');
    expect(parsed.card.data.creator_notes).toBe('Notes 龙');
  });

  test('falls back to legacy chara chunk with warning', () => {
    const v2 = { spec: 'chara_card_v2', spec_version: '2.0', data: { name: 'V2 Name' } };
    const png = basePng([textChunk('chara', encodedCardJson(v2))]);
    const parsed = parsePngCard(png);
    expect(parsed.chunkKeyword).toBe('chara');
    expect(parsed.card.data.name).toBe('V2 Name');
    expect(parsed.warnings.some((warning) => warning.includes('chara'))).toBe(true);
  });

  test('prefers ccv3 when both chunks exist', () => {
    const v2 = { spec: 'chara_card_v2', spec_version: '2.0', data: { name: 'Old' } };
    const png = basePng([
      textChunk('chara', encodedCardJson(v2)),
      textChunk('ccv3', encodedCardJson(card)),
    ]);
    const parsed = parsePngCard(png);
    expect(parsed.card.data.name).toBe('Ünïcode 龙');
  });

  test('rejects malformed PNGs and card payloads', () => {
    expect(() => parsePngCard(new Uint8Array([1, 2, 3]))).toThrow();
    expect(() => parsePngCard(basePng())).toThrow();
    const badBase64 = basePng([textChunk('ccv3', '!!!not base64!!!')]);
    expect(() => parsePngCard(badBase64)).toThrow();
    const badJson = basePng([textChunk('ccv3', bytesToBase64(utf8Encode('{bad')) )]);
    expect(() => parsePngCard(badJson)).toThrow();
    const truncated = basePng([textChunk('ccv3', encodedCardJson(card))]).subarray(0, 30);
    expect(() => parsePngCard(truncated)).toThrow();
  });

  test('encodes ccv3 chunk while preserving non-card chunks and IDAT bytes', () => {
    const base = basePng([
      textChunk('chara', encodedCardJson({ spec: 'chara_card_v2', data: { name: 'Old' } })),
      textChunk('other', 'keep me'),
    ]);
    const encoded = encodePngWithCard(base, card, { v2Backfill: false });
    const chunks = readPngChunks(encoded);
    const idat = chunks.find((item) => item.type === 'IDAT');
    const originalIdat = readPngChunks(base).find((item) => item.type === 'IDAT');
    expect(Array.from(idat?.data ?? [])).toEqual(Array.from(originalIdat?.data ?? []));
    expect(chunks.filter((item) => item.type === 'tEXt' && item.data[0] === 'o'.charCodeAt(0))).toHaveLength(1);
    const parsed = parsePngCard(encoded);
    expect(parsed.card.data.name).toBe(card.data.name);
  });

  test('v2 backfill writes a trimmed chara projection', () => {
    const encoded = encodePngWithCard(basePng(), card, { v2Backfill: true });
    const chunks = readPngChunks(encoded);
    const chara = chunks.find((item) => item.type === 'tEXt' && asciiToString(item.data).startsWith('chara'));
    expect(chara).toBeDefined();
    if (!chara) return;
    const text = asciiToString(chara.data).slice('chara'.length + 1);
    const decoded = JSON.parse(utf8Decode(base64ToBytes(text))) as { spec: string; data: { creator_notes: string } };
    expect(decoded.spec).toBe('chara_card_v2');
    expect(decoded.data.creator_notes).toContain('Converted from a Character Card V3');
    const projection = buildV2Projection(card);
    expect(projection.spec).toBe('chara_card_v2');
  });

  test('placeholder PNG is a valid base for PNG export', () => {
    const encoded = encodePngWithCard(placeholderPng(), card, { v2Backfill: false });
    expect(parsePngCard(encoded).card.data.name).toBe(card.data.name);
  });

  test('rejects bad CRC, truncated headers, oversized chunks and missing or trailing data', () => {
    const badCrc = basePng();
    badCrc[badCrc.length - 1] = badCrc[badCrc.length - 1] ^ 0xff;
    expect(() => readPngChunks(badCrc)).toThrow('CRC');

    const truncatedHeader = basePng().subarray(0, 12);
    expect(() => readPngChunks(truncatedHeader)).toThrow('truncated');

    const oversizedHeader = new Uint8Array(32);
    oversizedHeader.set([137, 80, 78, 71, 13, 10, 26, 10]);
    writeUint32(oversizedHeader, 8, 0x7fffffff);
    expect(() => readPngChunks(oversizedHeader)).toThrow('invalid or truncated');

    const missingIend = concat([
      new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IDAT', new Uint8Array([1, 2, 3])),
    ]);
    expect(() => readPngChunks(missingIend)).toThrow('IEND');

    const trailing = concat([basePng(), new Uint8Array([1, 2, 3])]);
    expect(() => readPngChunks(trailing)).toThrow('trailing data');

    const truncatedChunk = basePng([textChunk('ccv3', encodedCardJson(card))]);
    const cutInsideChunk = truncatedChunk.subarray(0, truncatedChunk.length - 10);
    expect(() => readPngChunks(cutInsideChunk)).toThrow();
  });

  test('handles malformed card chunks and duplicate ccv3 chunks consistently', () => {
    const noNull = chunk('tEXt', ascii('ccv3'));
    expect(() => parsePngCard(basePng([noNull]))).toThrow('does not contain');

    const empty = basePng([textChunk('ccv3', '')]);
    expect(() => parsePngCard(empty)).toThrow();

    const whitespace = basePng([textChunk('ccv3', '   ')]);
    expect(() => parsePngCard(whitespace)).toThrow();

    const invalidUtf8 = basePng([textChunk('ccv3', bytesToBase64(new Uint8Array([0xff, 0xfe, 0xfd])))]);
    expect(() => parsePngCard(invalidUtf8)).toThrow('UTF-8');

    const first = { ...card, data: { ...card.data, name: 'First' } };
    const second = { ...card, data: { ...card.data, name: 'Second' } };
    const duplicate = basePng([
      textChunk('ccv3', encodedCardJson(first)),
      textChunk('ccv3', encodedCardJson(second)),
    ]);
    const parsed = parsePngCard(duplicate);
    expect(parsed.card.data.name).toBe('First');
  });

  test('preserves unrelated text and APNG chunks byte-for-byte', () => {
    const otherData = ascii('other\0keep me');
    const apngChunks = [
      chunk('acTL', new Uint8Array([0, 0, 0, 2, 0, 0, 0, 0])),
      chunk('fcTL', new Uint8Array([0, 0, 0, 1, 0, 0, 0, 10, 0, 0, 0, 20])),
      chunk('fdAT', new Uint8Array([0, 0, 0, 1, 9, 8, 7])),
    ];
    const base = basePng([chunk('tEXt', otherData), ...apngChunks]);
    const encoded = encodePngWithCard(base, card, { v2Backfill: false });
    const originalChunks = readPngChunks(base);
    const encodedChunks = readPngChunks(encoded);
    for (const type of ['acTL', 'fcTL', 'fdAT']) {
      const before = originalChunks.find((item) => item.type === type);
      const after = encodedChunks.find((item) => item.type === type);
      expect(after?.raw).toEqual(before?.raw);
    }
    const preservedText = encodedChunks.find(
      (item) => item.type === 'tEXt' && item.data.length === otherData.length && item.data[0] === otherData[0],
    );
    expect(preservedText?.data).toEqual(otherData);
  });

  test('replaces both old ccv3 and chara chunks and writes a single backfill', () => {
    const base = basePng([
      textChunk('ccv3', encodedCardJson(card)),
      textChunk('chara', encodedCardJson({ spec: 'chara_card_v2', data: { name: 'Old' } })),
    ]);
    const encoded = encodePngWithCard(base, card, { v2Backfill: true });
    const chunks = readPngChunks(encoded);
    const cardChunks = chunks.filter((item) => {
      if (item.type !== 'tEXt') return false;
      const text = asciiToString(item.data);
      return text.startsWith('ccv3\u0000') || text.startsWith('chara\u0000');
    });
    expect(cardChunks).toHaveLength(2);
    expect(cardChunks.filter((item) => asciiToString(item.data).startsWith('ccv3\u0000'))).toHaveLength(1);
    expect(cardChunks.filter((item) => asciiToString(item.data).startsWith('chara\u0000'))).toHaveLength(1);
  });

  test('does not duplicate the V2 conversion marker and supports large card payloads', () => {
    const marker = '[Converted from a Character Card V3 card.]';
    const noted: CharacterCardV3 = {
      ...card,
      data: { ...card.data, creator_notes: `Notes ${marker}` },
    };
    const projection = buildV2Projection(noted);
    const notes = projection.data as { creator_notes?: unknown };
    expect(typeof notes.creator_notes).toBe('string');
    if (typeof notes.creator_notes === 'string') {
      expect(notes.creator_notes.split(marker).length - 1).toBe(1);
    }

    const large: CharacterCardV3 = {
      ...card,
      data: { ...card.data, description: 'a'.repeat(1_000_000) },
    };
    const encoded = encodePngWithCard(placeholderPng(), large, { v2Backfill: false });
    expect(parsePngCard(encoded).card.data.description.length).toBe(1_000_000);
  });
});

function asciiToString(bytes: Uint8Array): string {
  let output = '';
  for (let index = 0; index < bytes.length; index += 1) output += String.fromCharCode(bytes[index]);
  return output;
}
