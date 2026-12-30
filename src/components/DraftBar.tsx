import { FC } from 'react';
import type { DraftSummary } from '../storage/draft-store.js';

interface DraftBarProps {
  drafts: DraftSummary[];
  activeDraftId: string;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onRename: () => void;
  onDelete: () => void;
}

export const DraftBar: FC<DraftBarProps> = ({ drafts, activeDraftId, onSelect, onCreate, onRename, onDelete }) => (
  <div className="ccv3-draft-bar">
    <label>
      Draft
      <select
        className="text_pole"
        value={activeDraftId}
        onChange={(event) => onSelect(event.target.value)}
      >
        {drafts.map((draft) => (
          <option value={draft.id} key={draft.id}>
            {draft.name}
          </option>
        ))}
      </select>
    </label>
    <button className="menu_button" type="button" onClick={onCreate}>
      New Draft
    </button>
    <button className="menu_button" type="button" onClick={onRename} disabled={!activeDraftId}>
      Rename
    </button>
    <button className="menu_button" type="button" onClick={onDelete} disabled={drafts.length <= 1}>
      Delete
    </button>
  </div>
);
