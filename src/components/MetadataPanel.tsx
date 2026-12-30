import { FC } from 'react';
import type { CharacterSessionMetadata } from '../character-card/convert.js';
import type { CharacterCardV3 } from '../character-card/types.js';
import {
  formatGreetingLines,
  formatMultilingual,
  parseGreetingLines,
  parseMultilingual,
  parseTags,
  updateMetadata,
} from '../character-card/metadata.js';

interface MetadataPanelProps {
  metadata: CharacterSessionMetadata;
  baseCard?: CharacterCardV3;
  onChange: (metadata: CharacterSessionMetadata) => void;
  onCompare?: (field: string, label: string) => void;
}

function formatTimestamp(value: number | undefined): string {
  if (typeof value !== 'number') return 'Not set';
  const date = new Date(value * 1000);
  if (Number.isNaN(date.getTime())) return 'Not set';
  return date.toLocaleString();
}

export const MetadataPanel: FC<MetadataPanelProps> = ({ metadata, baseCard, onChange, onCompare }) => {
  const update = <K extends keyof CharacterSessionMetadata>(key: K, value: CharacterSessionMetadata[K]) => {
    onChange(updateMetadata(metadata, key, value));
  };

  const source = baseCard?.data.source ?? metadata.source;
  const creationDate = baseCard?.data.creation_date;
  const modificationDate = baseCard?.data.modification_date;

  return (
    <div className="card tab-content active ccv3-metadata-panel">
      <h3>Character Metadata</h3>
      <p className="subtle">
        These fields are stored in the CCv3 card data. Source and dates are preserved from imports and are read-only.
      </p>
      <label>
        Creator
        <input
          className="text_pole"
          value={metadata.creator}
          onChange={(event) => update('creator', event.target.value)}
        />
      </label>
      <label>
        Character Version
        <input
          className="text_pole"
          value={metadata.character_version}
          onChange={(event) => update('character_version', event.target.value)}
        />
      </label>
      <label>
        Nickname
        <input
          className="text_pole"
          value={metadata.nickname}
          onChange={(event) => update('nickname', event.target.value)}
        />
      </label>
      <label>
        Tags (comma separated)
        <input
          className="text_pole"
          value={metadata.tags.join(', ')}
          onChange={(event) => update('tags', parseTags(event.target.value))}
        />
      </label>
      <label>
        Creator Notes
        <textarea
          className="text_pole"
          rows={4}
          value={metadata.creator_notes}
          onChange={(event) => update('creator_notes', event.target.value)}
        />
      </label>
      {onCompare && (
        <button className="menu_button" type="button" onClick={() => onCompare('creator_notes', 'Creator Notes')}>
          Compare Creator Notes
        </button>
      )}
      <label>
        System Prompt
        <textarea
          className="text_pole"
          rows={4}
          value={metadata.system_prompt}
          onChange={(event) => update('system_prompt', event.target.value)}
        />
      </label>
      <label>
        Post-History Instructions
        <textarea
          className="text_pole"
          rows={4}
          value={metadata.post_history_instructions}
          onChange={(event) => update('post_history_instructions', event.target.value)}
        />
      </label>
      <label>
        Group Only Greetings (one per line)
        <textarea
          className="text_pole"
          rows={3}
          value={formatGreetingLines(metadata.group_only_greetings)}
          onChange={(event) => update('group_only_greetings', parseGreetingLines(event.target.value.split('\n')))}
        />
      </label>
      <label>
        Multilingual Creator Notes (one "language=text" per line)
        <textarea
          className="text_pole"
          rows={3}
          value={formatMultilingual(metadata.creator_notes_multilingual)}
          onChange={(event) => update('creator_notes_multilingual', parseMultilingual(event.target.value))}
        />
      </label>
      <div className="ccv3-readonly-field">
        <strong>Source:</strong>{' '}
        {source.length === 0 ? (
          <span>None</span>
        ) : (
          <ul>
            {source.map((uri) => (
              <li key={uri}>{uri}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="ccv3-readonly-field">
        <strong>Creation Date:</strong> {formatTimestamp(creationDate)}
      </div>
      <div className="ccv3-readonly-field">
        <strong>Modification Date:</strong> {formatTimestamp(modificationDate)}
      </div>
    </div>
  );
};

export { parseGreetingLines };
