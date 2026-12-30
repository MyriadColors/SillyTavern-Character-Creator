import { FC, useEffect, useRef, useState } from 'react';
import type { CharacterAsset } from '../character-card/types.js';

export interface AssetPreviewUrl {
  url: string;
  revoke?: () => void;
}

interface AssetManagerProps {
  assets: CharacterAsset[];
  resolvePreviewUrl: (asset: CharacterAsset) => Promise<AssetPreviewUrl | null>;
  onAdd: (file: File, type: string, name: string) => Promise<void>;
  onReplace: (asset: CharacterAsset, file: File) => Promise<void>;
  onEdit: (asset: CharacterAsset, next: CharacterAsset) => Promise<void>;
  onRemove: (asset: CharacterAsset) => Promise<void>;
}

interface AssetPreviewProps {
  asset: CharacterAsset;
  resolvePreviewUrl: (asset: CharacterAsset) => Promise<AssetPreviewUrl | null>;
}

const AssetPreview: FC<AssetPreviewProps> = ({ asset, resolvePreviewUrl }) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let revoke: (() => void) | undefined;
    resolvePreviewUrl(asset)
      .then((result) => {
        if (!active) {
          result?.revoke?.();
          return;
        }
        if (result) {
          setUrl(result.url);
          revoke = result.revoke;
        } else {
          setUrl(null);
        }
      })
      .catch(() => {
        if (active) setUrl(null);
      });
    return () => {
      active = false;
      revoke?.();
    };
  }, [asset, resolvePreviewUrl]);

  if (!url) return <div className="ccv3-asset-preview-placeholder">No preview</div>;
  const lowerMime = asset.ext.toLowerCase();
  if (lowerMime === 'png' || lowerMime === 'jpg' || lowerMime === 'jpeg' || lowerMime === 'webp' || lowerMime === 'gif') {
    return <img className="ccv3-asset-preview" src={url} alt={asset.name} />;
  }
  if (lowerMime === 'mp3' || lowerMime === 'wav' || lowerMime === 'ogg') {
    return <audio controls src={url} />;
  }
  if (lowerMime === 'mp4' || lowerMime === 'webm') {
    return <video className="ccv3-asset-preview" controls src={url} />;
  }
  return <a href={url} target="_blank" rel="noreferrer">Open asset</a>;
};

interface AssetRowProps {
  asset: CharacterAsset;
  resolvePreviewUrl: (asset: CharacterAsset) => Promise<AssetPreviewUrl | null>;
  onReplace: (asset: CharacterAsset, file: File) => Promise<void>;
  onEdit: (asset: CharacterAsset, next: CharacterAsset) => Promise<void>;
  onRemove: (asset: CharacterAsset) => Promise<void>;
}

const AssetRow: FC<AssetRowProps> = ({ asset, resolvePreviewUrl, onReplace, onEdit, onRemove }) => {
  const [type, setType] = useState(asset.type);
  const [name, setName] = useState(asset.name);
  const [ext, setExt] = useState(asset.ext);
  const [busy, setBusy] = useState(false);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setType(asset.type);
    setName(asset.name);
    setExt(asset.ext);
  }, [asset.type, asset.name, asset.ext]);

  const dirty = type !== asset.type || name !== asset.name || ext !== asset.ext;

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ccv3-asset-row">
      <AssetPreview asset={asset} resolvePreviewUrl={resolvePreviewUrl} />
      <div className="ccv3-asset-fields">
        <label>
          Type
          <input className="text_pole" value={type} onChange={(event) => setType(event.target.value)} />
        </label>
        <label>
          Name
          <input className="text_pole" value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Ext
          <input className="text_pole" value={ext} onChange={(event) => setExt(event.target.value)} />
        </label>
        <div className="ccv3-asset-uri" title={asset.uri}>
          {asset.uri}
        </div>
        <div className="ccv3-asset-actions">
          <button
            className="menu_button"
            type="button"
            disabled={!dirty || busy}
            onClick={() =>
              run(() => onEdit(asset, { ...asset, type: type.trim(), name: name.trim(), ext: ext.trim().toLowerCase() }))
            }
          >
            Save Metadata
          </button>
          <button className="menu_button" type="button" disabled={busy} onClick={() => replaceInputRef.current?.click()}>
            Replace File
          </button>
          <button className="menu_button" type="button" disabled={busy} onClick={() => run(() => onRemove(asset))}>
            Remove
          </button>
        </div>
        <input
          ref={replaceInputRef}
          type="file"
          style={{ display: 'none' }}
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void run(() => onReplace(asset, file));
          }}
        />
      </div>
    </div>
  );
};

export const AssetManager: FC<AssetManagerProps> = ({
  assets,
  resolvePreviewUrl,
  onAdd,
  onReplace,
  onEdit,
  onRemove,
}) => {
  const [newType, setNewType] = useState('icon');
  const [newName, setNewName] = useState('main');
  const [busy, setBusy] = useState(false);
  const addInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="card tab-content active ccv3-asset-manager">
      <h3>Character Assets</h3>
      <p className="subtle">
        Assets are stored with the current draft. Embedded and data URI assets round-trip through CHARX exports.
      </p>
      <div className="ccv3-asset-add">
        <label>
          Type
          <input
            className="text_pole"
            list="ccv3-asset-types"
            value={newType}
            onChange={(event) => setNewType(event.target.value)}
          />
          <datalist id="ccv3-asset-types">
            <option value="icon" />
            <option value="background" />
            <option value="user_icon" />
            <option value="emotion" />
          </datalist>
        </label>
        <label>
          Name
          <input className="text_pole" value={newName} onChange={(event) => setNewName(event.target.value)} />
        </label>
        <button className="menu_button" type="button" disabled={busy} onClick={() => addInputRef.current?.click()}>
          Add Asset
        </button>
        <input
          ref={addInputRef}
          type="file"
          style={{ display: 'none' }}
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (!file) return;
            setBusy(true);
            onAdd(file, newType.trim() || 'icon', newName.trim() || 'asset').finally(() => setBusy(false));
          }}
        />
      </div>
      {assets.length === 0 && <div>No assets are attached to this card.</div>}
      {assets.map((asset) => (
        <AssetRow
          key={asset.uri}
          asset={asset}
          resolvePreviewUrl={resolvePreviewUrl}
          onReplace={onReplace}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};
