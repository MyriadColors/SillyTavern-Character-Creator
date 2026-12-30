import { FC, useState } from 'react';
import type { CharacterBook } from '../character-card/types.js';

interface CharacterBookPanelProps {
  book: CharacterBook | null | undefined;
  worldNames: string[];
  onAttach: (worldName: string) => Promise<void>;
  onClear: () => void;
}

export const CharacterBookPanel: FC<CharacterBookPanelProps> = ({ book, worldNames, onAttach, onClear }) => {
  const [selectedWorld, setSelectedWorld] = useState('');
  const [busy, setBusy] = useState(false);
  const entries = book?.entries ?? [];
  const enabledCount = entries.filter((entry) => entry.enabled).length;

  const handleAttach = async () => {
    if (!selectedWorld) return;
    setBusy(true);
    try {
      await onAttach(selectedWorld);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card ccv3-character-book-panel">
      <h3>Character Book (Embedded Lorebook)</h3>
      <p className="subtle">
        Attaching a SillyTavern World Info creates a one-way snapshot inside this card. Later edits to SillyTavern
        World Info are not synchronized back, and this card never modifies your World Info.
      </p>
      {book ? (
        <>
          <div>
            <strong>Name:</strong> {book.name || '(unnamed)'}
          </div>
          <div>
            <strong>Entries:</strong> {entries.length} ({enabledCount} enabled)
          </div>
          {book.description && (
            <div>
              <strong>Description:</strong> {book.description}
            </div>
          )}
          <div className="ccv3-book-entry-list">
            {entries.map((entry, index) => (
              <div className="ccv3-book-entry" key={entry.id ?? `${entry.name ?? 'entry'}-${index}`}>
                <strong>{entry.name || entry.comment || `Entry ${index + 1}`}</strong> {entry.enabled ? '' : '(disabled)'}
                <div>
                  Keys: {entry.keys.length > 0 ? entry.keys.join(', ') : '(none)'} | Insertion order:{' '}
                  {entry.insertion_order}
                </div>
                <div className="ccv3-book-entry-content">{entry.content}</div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div>No character book is attached to this card.</div>
      )}
      <div className="ccv3-character-book-actions">
        <select
          className="text_pole"
          value={selectedWorld}
          onChange={(event) => setSelectedWorld(event.target.value)}
        >
          <option value="">Select World Info...</option>
          {worldNames.map((name) => (
            <option value={name} key={name}>
              {name}
            </option>
          ))}
        </select>
        <button className="menu_button" type="button" disabled={!selectedWorld || busy} onClick={handleAttach}>
          {book ? 'Replace Snapshot' : 'Attach Snapshot'}
        </button>
        {book && (
          <button className="menu_button" type="button" onClick={onClear}>
            Clear Book
          </button>
        )}
      </div>
    </div>
  );
};
