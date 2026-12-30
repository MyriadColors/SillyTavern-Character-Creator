// @vitest-environment node
import { afterEach, describe, expect, test, vi } from 'vitest';
import { CharacterImportError, importCharacterPng } from '../st-character.js';
import { encodePngWithCard, parsePngCard, placeholderPng } from '../character-card/io/png.js';
import type { CharacterCardV3 } from '../character-card/types.js';

function makeCard(): CharacterCardV3 {
  return {
    spec: 'chara_card_v3',
    spec_version: '3.0',
    data: {
      name: 'Alice',
      description: 'Description',
      personality: '',
      scenario: '',
      first_mes: 'Hello',
      mes_example: '',
      creator_notes: 'Notes',
      system_prompt: '',
      post_history_instructions: '',
      alternate_greetings: [],
      tags: [],
      creator: '',
      character_version: '',
      extensions: {},
      group_only_greetings: [],
    },
  };
}

interface CapturedBlob {
  arrayBuffer(): Promise<ArrayBuffer>;
  name?: string;
  type?: string;
}

function isCapturedBlob(value: unknown): value is CapturedBlob {
  return typeof value === 'object' && value !== null && 'arrayBuffer' in value;
}

function stubSillyTavern(): { getCharactersCalls: () => number } {
  let calls = 0;
  vi.stubGlobal('SillyTavern', {
    getContext: () => ({
      getRequestHeaders: () => ({ 'Content-Type': 'application/json', 'X-Test': 'yes' }),
      getCharacters: async () => {
        calls += 1;
      },
    }),
  });
  return { getCharactersCalls: () => calls };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('SillyTavern PNG import bridge', () => {
  test('uploads a PNG multipart form without forcing Content-Type', async () => {
    const state = stubSillyTavern();
    const card = makeCard();
    const png = encodePngWithCard(placeholderPng(), card, { v2Backfill: false });
    let capturedUrl = '';
    let capturedInit: RequestInit | undefined;
    const fetchMock = vi.fn(async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
      capturedUrl = String(input);
      capturedInit = init;
      return new Response(JSON.stringify({ result: 'ok' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });
    vi.stubGlobal('fetch', fetchMock);

    await importCharacterPng(png, '  Alice / 龙  ');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(capturedUrl).toBe('/api/characters/import');
    expect(capturedInit?.method).toBe('POST');
    expect(capturedInit?.cache).toBe('no-cache');
    const headers = capturedInit?.headers;
    expect(typeof headers === 'object' && headers !== null && !Array.isArray(headers)).toBe(true);
    if (typeof headers === 'object' && headers !== null && !Array.isArray(headers)) {
      expect(Reflect.get(headers, 'Content-Type')).toBeUndefined();
      expect(Reflect.get(headers, 'X-Test')).toBe('yes');
    }
    const form = capturedInit?.body;
    expect(form).toBeInstanceOf(FormData);
    if (!(form instanceof FormData)) return;
    expect(form.get('file_type')).toBe('png');
    const avatar = form.get('avatar');
    expect(isCapturedBlob(avatar)).toBe(true);
    if (!isCapturedBlob(avatar)) return;
    expect(avatar.type).toBe('image/png');
    expect(avatar.name).toBe('Alice__.png');
    const uploaded = new Uint8Array(await avatar.arrayBuffer());
    expect(uploaded).toEqual(png);
    const parsed = parsePngCard(uploaded);
    expect(parsed.card.data.name).toBe('Alice');
    expect(parsed.card.data.creator_notes).toBe('Notes');
    expect(state.getCharactersCalls()).toBe(1);
  });

  test('throws a typed error with server message and does not refresh characters', async () => {
    const state = stubSillyTavern();
    const fetchMock = vi.fn(async (): Promise<Response> => {
      return new Response(JSON.stringify({ message: 'Card was rejected' }), {
        status: 422,
        statusText: 'Unprocessable Entity',
        headers: { 'Content-Type': 'application/json' },
      });
    });
    vi.stubGlobal('fetch', fetchMock);
    const png = encodePngWithCard(placeholderPng(), makeCard());

    await expect(importCharacterPng(png, 'Alice')).rejects.toBeInstanceOf(CharacterImportError);
    await expect(importCharacterPng(png, 'Alice')).rejects.toMatchObject({
      message: 'Failed to import character card: Card was rejected',
      status: 422,
    });
    expect(state.getCharactersCalls()).toBe(0);
  });

  test('falls back to response status text for non-JSON error bodies', async () => {
    stubSillyTavern();
    vi.stubGlobal(
      'fetch',
      vi.fn(async (): Promise<Response> => {
        return new Response('not json', { status: 500, statusText: 'Server Error' });
      }),
    );
    const png = encodePngWithCard(placeholderPng(), makeCard());
    await expect(importCharacterPng(png, 'Alice')).rejects.toMatchObject({
      message: 'Failed to import character card: Server Error',
      status: 500,
    });
  });
});
