import { sanitizeAssetSegment } from './character-card/io/assets.js';

export class CharacterImportError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'CharacterImportError';
    this.status = status;
  }
}

function toBlobBytes(bytes: Uint8Array): Uint8Array<ArrayBuffer> {
  const copy = new Uint8Array(new ArrayBuffer(bytes.length));
  copy.set(bytes);
  return copy;
}

export async function importCharacterPng(bytes: Uint8Array, characterName: string): Promise<void> {
  const context = SillyTavern.getContext();
  const headers = context.getRequestHeaders();
  Reflect.deleteProperty(headers, 'Content-Type');
  const form = new FormData();
  const fileName = `${sanitizeAssetSegment(characterName, 'character')}.png`;
  const blob = new Blob([toBlobBytes(bytes)], { type: 'image/png' });
  form.append('avatar', blob, fileName);
  form.append('file_type', 'png');
  const response = await fetch('/api/characters/import', {
    method: 'POST',
    headers,
    body: form,
    cache: 'no-cache',
  });
  if (!response.ok) {
    let message = response.statusText || `HTTP ${response.status}`;
    try {
      const payload: unknown = await response.json();
      if (typeof payload === 'object' && payload !== null && 'message' in payload) {
        const candidate = payload.message;
        if (typeof candidate === 'string' && candidate.length > 0) message = candidate;
      }
    } catch {
      // Keep the status text fallback.
    }
    throw new CharacterImportError(`Failed to import character card: ${message}`, response.status);
  }
  await context.getCharacters();
}
