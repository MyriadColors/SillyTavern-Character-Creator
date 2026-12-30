import type { CharacterSessionMetadata } from './convert.js';

export function parseTags(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function parseLines(value: string): string[] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function parseMultilingual(value: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const line of value.split('\n')) {
    const equalsIndex = line.indexOf('=');
    if (equalsIndex <= 0) continue;
    const language = line.slice(0, equalsIndex).trim();
    const text = line.slice(equalsIndex + 1).trim();
    if (language.length > 0) result[language] = text;
  }
  return result;
}

export function formatMultilingual(value: Record<string, string>): string {
  return Object.entries(value)
    .map(([language, text]) => `${language}=${text}`)
    .join('\n');
}

export function formatGreetingLines(value: string[]): string {
  return value.join('\n');
}

export function parseGreetingLines(value: string[]): string[] {
  return value.map((item) => item.trim()).filter((item) => item.length > 0);
}

export function updateMetadata<K extends keyof CharacterSessionMetadata>(
  metadata: CharacterSessionMetadata,
  key: K,
  value: CharacterSessionMetadata[K],
): CharacterSessionMetadata {
  return { ...metadata, [key]: value };
}

export interface MetadataContextMessage {
  role: 'system';
  content: string;
}

export function buildMetadataContextMessage(
  metadata: CharacterSessionMetadata | undefined,
  enabled: boolean,
): MetadataContextMessage | null {
  if (!enabled || !metadata) return null;
  const sections: string[] = [];
  if (metadata.system_prompt.trim().length > 0) {
    sections.push(`System Prompt:\n${metadata.system_prompt}`);
  }
  if (metadata.post_history_instructions.trim().length > 0) {
    sections.push(`Post-History Instructions:\n${metadata.post_history_instructions}`);
  }
  if (metadata.creator_notes.trim().length > 0) {
    sections.push(`Creator Notes:\n${metadata.creator_notes}`);
  }
  if (sections.length === 0) return null;
  return {
    role: 'system',
    content: `Character metadata context:\n\n${sections.join('\n\n')}`,
  };
}
