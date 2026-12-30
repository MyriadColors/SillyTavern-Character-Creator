import { base64ToBytes, bytesToBase64, utf8Decode, utf8Encode } from '../encoding.js';
import { CharacterCardParseError, cloneJson, parseCardJsonText } from '../parse.js';
import type { CharacterCardV3 } from '../types.js';
import { MAX_CARD_JSON_BYTES, MAX_PNG_BYTES, isPngBytes } from './assets.js';
import { serializeCardJson } from './json.js';

const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];

export interface PngChunk {
  type: string;
  data: Uint8Array;
  raw: Uint8Array;
  offset: number;
}

export interface PngCardResult {
  card: CharacterCardV3;
  warnings: string[];
  chunkKeyword: 'ccv3' | 'chara';
}

export interface PngExportOptions {
  v2Backfill?: boolean;
}

const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let index = 0; index < bytes.length; index += 1) {
    crc = CRC_TABLE[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function readUint32(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] << 24) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3]) >>> 0
  );
}

function writeUint32(bytes: Uint8Array, offset: number, value: number): void {
  bytes[offset] = (value >>> 24) & 0xff;
  bytes[offset + 1] = (value >>> 16) & 0xff;
  bytes[offset + 2] = (value >>> 8) & 0xff;
  bytes[offset + 3] = value & 0xff;
}

function asciiBytes(text: string): Uint8Array {
  const bytes = new Uint8Array(text.length);
  for (let index = 0; index < text.length; index += 1) {
    bytes[index] = text.charCodeAt(index) & 0xff;
  }
  return bytes;
}

function asciiString(bytes: Uint8Array): string {
  let result = '';
  for (let index = 0; index < bytes.length; index += 1) {
    result += String.fromCharCode(bytes[index]);
  }
  return result;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const part of parts) total += part.length;
  const output = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}

export function readPngChunks(input: Uint8Array): PngChunk[] {
  if (input.length > MAX_PNG_BYTES) {
    throw new Error(`PNG exceeds the ${MAX_PNG_BYTES} byte limit.`);
  }
  if (input.length < 8 || !isPngBytes(input)) {
    throw new Error('File does not have a valid PNG signature.');
  }
  const chunks: PngChunk[] = [];
  let offset = 8;
  let foundIend = false;
  while (offset < input.length) {
    if (offset + 12 > input.length) throw new Error('PNG is truncated inside a chunk header.');
    const length = readUint32(input, offset);
    const typeStart = offset + 4;
    const dataStart = offset + 8;
    const crcStart = dataStart + length;
    const chunkEnd = crcStart + 4;
    if (length > MAX_PNG_BYTES || chunkEnd > input.length) {
      throw new Error('PNG chunk length is invalid or truncated.');
    }
    const type = asciiString(input.subarray(typeStart, dataStart));
    const data = input.subarray(dataStart, crcStart);
    const crcInput = input.subarray(typeStart, crcStart);
    const expectedCrc = readUint32(input, crcStart);
    const actualCrc = crc32(crcInput);
    if (expectedCrc !== actualCrc) {
      throw new Error(`PNG chunk "${type}" has an invalid CRC.`);
    }
    chunks.push({ type, data, raw: input.subarray(offset, chunkEnd), offset });
    offset = chunkEnd;
    if (type === 'IEND') {
      foundIend = true;
      if (offset < input.length) throw new Error('PNG has trailing data after its IEND chunk.');
      break;
    }
  }
  if (!foundIend) throw new Error('PNG is missing an IEND chunk.');
  return chunks;
}

function keywordFromTextData(data: Uint8Array): { keyword: string; text: string } | null {
  const nullIndex = data.indexOf(0);
  if (nullIndex <= 0) return null;
  const keyword = asciiString(data.subarray(0, nullIndex));
  const text = asciiString(data.subarray(nullIndex + 1));
  return { keyword, text };
}

function getCardTextFromChunk(chunk: PngChunk): string | null {
  if (chunk.type !== 'tEXt') return null;
  const parsed = keywordFromTextData(chunk.data);
  if (!parsed) return null;
  if (parsed.keyword !== 'ccv3' && parsed.keyword !== 'chara') return null;
  return parsed.text;
}

export function parsePngCard(input: Uint8Array): PngCardResult {
  const chunks = readPngChunks(input);
  const textChunks = new Map<string, string>();
  for (const chunk of chunks) {
    if (chunk.type !== 'tEXt') continue;
    const parsed = keywordFromTextData(chunk.data);
    if (!parsed) continue;
    if (parsed.keyword === 'ccv3' || parsed.keyword === 'chara') {
      if (!textChunks.has(parsed.keyword)) textChunks.set(parsed.keyword, parsed.text);
    }
  }
  const ccv3Text = textChunks.get('ccv3');
  const charaText = textChunks.get('chara');
  if (ccv3Text === undefined && charaText === undefined) {
    throw new Error('PNG does not contain a CCv3 "ccv3" or legacy "chara" card chunk.');
  }
  const keyword: 'ccv3' | 'chara' = ccv3Text !== undefined ? 'ccv3' : 'chara';
  let base64Text = keyword === 'ccv3' ? ccv3Text ?? '' : charaText ?? '';
  base64Text = base64Text.trim();
  let jsonBytes: Uint8Array;
  try {
    jsonBytes = base64ToBytes(base64Text);
  } catch {
    throw new CharacterCardParseError(`PNG "${keyword}" chunk contains invalid base64 data.`);
  }
  if (jsonBytes.length > MAX_CARD_JSON_BYTES) {
    throw new CharacterCardParseError('PNG card payload exceeds the maximum card JSON size.');
  }
  let jsonText: string;
  try {
    jsonText = utf8Decode(jsonBytes);
  } catch {
    throw new CharacterCardParseError(`PNG "${keyword}" chunk is not valid UTF-8.`);
  }
  const parsed = parseCardJsonText(jsonText);
  const warnings = [...parsed.warnings];
  if (keyword === 'chara') warnings.push('PNG only contained a legacy V2 "chara" chunk; upgraded to CCv3.');
  if (ccv3Text !== undefined && charaText !== undefined) {
    warnings.push('PNG contained both "ccv3" and "chara" chunks; the CCv3 chunk was used.');
  }
  return { card: parsed.card, warnings, chunkKeyword: keyword };
}

function makeChunk(type: string, data: Uint8Array): Uint8Array {
  const output = new Uint8Array(12 + data.length);
  writeUint32(output, 0, data.length);
  output.set(asciiBytes(type), 4);
  output.set(data, 8);
  const crc = crc32(output.subarray(4, 8 + data.length));
  writeUint32(output, 8 + data.length, crc);
  return output;
}

function makeTextChunk(keyword: string, text: string): Uint8Array {
  const keywordBytes = asciiBytes(keyword);
  const textBytes = asciiBytes(text);
  const data = new Uint8Array(keywordBytes.length + 1 + textBytes.length);
  data.set(keywordBytes, 0);
  data[keywordBytes.length] = 0;
  data.set(textBytes, keywordBytes.length + 1);
  return makeChunk('tEXt', data);
}

export function buildV2Projection(card: CharacterCardV3): Record<string, unknown> {
  const cloned = cloneJson(card);
  const data = cloned.data;
  const notes = data.creator_notes ?? '';
  const marker = '[Converted from a Character Card V3 card.]';
  const creatorNotes = notes.includes(marker) ? notes : notes.length > 0 ? `${notes}\n\n${marker}` : marker;
  return {
    spec: 'chara_card_v2',
    spec_version: '2.0',
    data: {
      name: data.name,
      description: data.description,
      personality: data.personality,
      scenario: data.scenario,
      first_mes: data.first_mes,
      mes_example: data.mes_example,
      creator_notes: creatorNotes,
      system_prompt: data.system_prompt,
      post_history_instructions: data.post_history_instructions,
      alternate_greetings: [...data.alternate_greetings],
      tags: [...data.tags],
      creator: data.creator,
      character_version: data.character_version,
      extensions: cloneJson(data.extensions),
      ...(data.character_book ? { character_book: cloneJson(data.character_book) } : {}),
    },
  };
}

export function encodePngWithCard(
  basePng: Uint8Array,
  cardInput: CharacterCardV3,
  options: PngExportOptions = {},
): Uint8Array {
  const chunks = readPngChunks(basePng);
  const card = cloneJson(cardInput);
  const cardJson = serializeCardJson(card);
  const cardBytes = utf8Encode(cardJson);
  const newChunks: Uint8Array[] = [
    makeTextChunk('ccv3', bytesToBase64(cardBytes)),
  ];
  if (options.v2Backfill) {
    const v2Json = JSON.stringify(buildV2Projection(card));
    newChunks.push(makeTextChunk('chara', bytesToBase64(utf8Encode(v2Json))));
  }

  const outputParts: Uint8Array[] = [new Uint8Array(PNG_SIGNATURE)];
  let wroteIend = false;
  for (const chunk of chunks) {
    const isCardText = chunk.type === 'tEXt' && getCardTextFromChunk(chunk) !== null;
    if (isCardText) continue;
    if (chunk.type === 'IEND') {
      outputParts.push(...newChunks);
      outputParts.push(chunk.raw);
      wroteIend = true;
      continue;
    }
    outputParts.push(chunk.raw);
  }
  if (!wroteIend) throw new Error('PNG is missing an IEND chunk.');
  return concatBytes(outputParts);
}

const PLACEHOLDER_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

export function placeholderPng(): Uint8Array {
  return base64ToBytes(PLACEHOLDER_PNG_BASE64);
}
