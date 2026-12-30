import { describe, expect, test } from 'vitest';
import { createDefaultMetadata } from '../character-card/convert.js';
import {
  buildMetadataContextMessage,
  formatGreetingLines,
  formatMultilingual,
  parseGreetingLines,
  parseLines,
  parseMultilingual,
  parseTags,
  updateMetadata,
} from '../character-card/metadata.js';

describe('metadata input helpers', () => {
  test('parses tags and lines while trimming empty entries', () => {
    expect(parseTags(' fantasy, , sci-fi ,,  slow burn ')).toEqual(['fantasy', 'sci-fi', 'slow burn']);
    expect(parseTags(' , , ')).toEqual([]);
    expect(parseLines(' one \n\n  two  \n   ')).toEqual(['one', 'two']);
  });

  test('parses and formats multilingual notes', () => {
    const parsed = parseMultilingual(' en=Hello = world \nfr=Bonjour\n=Nope\nmissing-equals\n\nja=');
    expect(parsed).toEqual({
      en: 'Hello = world',
      fr: 'Bonjour',
      ja: '',
    });
    expect(formatMultilingual(parsed)).toBe('en=Hello = world\nfr=Bonjour\nja=');
    expect(parseMultilingual(formatMultilingual(parsed))).toEqual(parsed);
    expect(parseMultilingual('')).toEqual({});
  });

  test('normalizes group greetings', () => {
    expect(parseGreetingLines(['  Group one  ', '', '   ', 'Group two'])).toEqual(['Group one', 'Group two']);
    expect(formatGreetingLines(['Group one', 'Group two'])).toBe('Group one\nGroup two');
    expect(parseGreetingLines(formatGreetingLines(['A', '', 'B']).split('\n'))).toEqual(['A', 'B']);
  });

  test('updates one metadata field without mutating or clearing others', () => {
    const original = {
      ...createDefaultMetadata(),
      creator: 'Author',
      creator_notes: 'Notes',
      tags: ['one'],
      system_prompt: 'System',
    };
    const updated = updateMetadata(original, 'creator', 'New Author');
    expect(updated.creator).toBe('New Author');
    expect(updated.creator_notes).toBe('Notes');
    expect(updated.tags).toEqual(['one']);
    expect(updated.system_prompt).toBe('System');
    expect(original.creator).toBe('Author');
    expect(updated).not.toBe(original);
  });
});

describe('metadata generation context', () => {
  test('is omitted when disabled, missing or entirely blank', () => {
    const metadata = {
      ...createDefaultMetadata(),
      system_prompt: 'System',
      post_history_instructions: 'Post',
      creator_notes: 'Notes',
    };
    expect(buildMetadataContextMessage(metadata, false)).toBeNull();
    expect(buildMetadataContextMessage(undefined, true)).toBeNull();
    expect(
      buildMetadataContextMessage(
        { ...createDefaultMetadata(), system_prompt: '  ', post_history_instructions: '\n', creator_notes: '\t' },
        true,
      ),
    ).toBeNull();
  });

  test('includes only non-empty sections in stable order when enabled', () => {
    const full = {
      ...createDefaultMetadata(),
      creator: 'Author',
      tags: ['tag'],
      system_prompt: 'Stay kind.',
      post_history_instructions: 'Stay in character.',
      creator_notes: 'Read me.',
    };
    const snapshot = JSON.stringify(full);
    const message = buildMetadataContextMessage(full, true);
    expect(message).toEqual({
      role: 'system',
      content:
        'Character metadata context:\n\nSystem Prompt:\nStay kind.\n\nPost-History Instructions:\nStay in character.\n\nCreator Notes:\nRead me.',
    });
    expect(message?.content.includes('Author')).toBe(false);
    expect(JSON.stringify(full)).toBe(snapshot);

    const partial = buildMetadataContextMessage(
      {
        ...createDefaultMetadata(),
        system_prompt: '   ',
        post_history_instructions: 'Only post.',
        creator_notes: 'Only notes.',
      },
      true,
    );
    expect(partial?.content).toBe(
      'Character metadata context:\n\nPost-History Instructions:\nOnly post.\n\nCreator Notes:\nOnly notes.',
    );
    expect(partial?.content.includes('System Prompt')).toBe(false);
  });
});
