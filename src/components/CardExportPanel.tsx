import { FC } from 'react';

interface CardExportPanelProps {
  v2Backfill: boolean;
  onV2BackfillChange: (value: boolean) => void;
  onImportCard: () => void;
  onExportJson: () => void;
  onExportPng: () => void;
  onExportCharx: () => void;
  warnings: string[];
}

export const CardExportPanel: FC<CardExportPanelProps> = ({
  v2Backfill,
  onV2BackfillChange,
  onImportCard,
  onExportJson,
  onExportPng,
  onExportCharx,
  warnings,
}) => (
  <div className="card tab-content active ccv3-export-panel">
    <h3>CCv3 Card Import / Export</h3>
    <p className="subtle">
      JSON exports the complete CCv3 card. PNG embeds the card in a CCv3 tEXt chunk and keeps image chunks unchanged.
      CHARX packages card.json with embedded assets. Auto-filled defaults and issues are reported as warnings.
    </p>
    <label className="checkbox_label">
      <input
        type="checkbox"
        checked={v2Backfill}
        onChange={(event) => onV2BackfillChange(event.target.checked)}
      />{' '}
      Include legacy CCv2 "chara" chunk in PNG exports
    </label>
    <div className="ccv3-export-actions">
      <button
        className="menu_button"
        type="button"
        onClick={onImportCard}
        title="Import a CCv3 JSON, PNG, or CHARX file as a new draft"
      >
        Import Card
      </button>
      <button className="menu_button" type="button" onClick={onExportJson}>
        Export JSON
      </button>
      <button className="menu_button" type="button" onClick={onExportPng}>
        Export PNG
      </button>
      <button className="menu_button" type="button" onClick={onExportCharx}>
        Export CHARX
      </button>
    </div>
    {warnings.length > 0 && (
      <div className="ccv3-export-warnings">
        <h4>Warnings</h4>
        <ul>
          {warnings.map((warning, index) => (
            <li key={`${index}-${warning}`}>{warning}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);
