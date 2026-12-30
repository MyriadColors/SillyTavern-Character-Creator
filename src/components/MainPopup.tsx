import { FC, useState, useEffect, useCallback, useMemo, useRef, type SyntheticEvent } from 'react';
import {
  STButton,
  STConnectionProfileSelect,
  STFancyDropdown,
  STPresetSelect,
  STTextarea,
  Popup,
  DropdownItem,
  PresetItem,
} from 'sillytavern-utils-lib/components/react';
import { applyWorldInfoEntry, saveCharacter, BuildPromptOptions } from 'sillytavern-utils-lib';
import { selected_group, st_echo, this_chid, world_names } from 'sillytavern-utils-lib/config';
import { POPUP_TYPE } from 'sillytavern-utils-lib/types/popup';
import { Character } from 'sillytavern-utils-lib/types';
import { WIEntry } from 'sillytavern-utils-lib/types/world-info';
import * as Handlebars from 'handlebars';
import '../handlebars-helpers.js';

import { runCharacterFieldGeneration, Session, CHARACTER_FIELDS, CHARACTER_LABELS } from '../generate.js';
import { ExtensionSettings, settingsManager, convertToVariableName, VERSION } from '../settings.js';
import { useForceUpdate } from '../hooks/useForceUpdate.js';
import { useContainerWidth } from '../hooks/useContainerWidth.js';
import { CharacterField } from './CharacterField.js';
import { AlternateGreetings, Greeting } from './AlternateGreetings.js';
import { CompareFieldPopup } from './CompareFieldPopup.js';
import { CharacterState, ReviseSessionType } from '../revise-types.js';
import { ReviseSessionManager } from './ReviseSessionManager.js';
import { buildWorldInfoCharacter } from '../world-info-export.js';
import { buildWorldInfoDropdownItems } from '../world-info-selection.js';
import { getWorldInfoEntries } from '../world-info-entries.js';
import { loadCharacterSession, saveCharacterSession } from '../browser-storage.js';
import { cardToSession, createDefaultMetadata } from '../character-card/convert.js';
import type { CharacterAsset, CharacterCardV3 } from '../character-card/types.js';
import { parseCharacterCard } from '../character-card/parse.js';
import { worldInfoToCharacterBook } from '../character-card/character-book.js';
import { serializeCardJson } from '../character-card/io/json.js';
import { encodePngWithCard } from '../character-card/io/png.js';
import { writeCharx } from '../character-card/io/charx.js';
import { importCardFile } from '../character-card/io/import.js';
import {
  MAX_ASSET_BYTES,
  classifyAssetUri,
  extensionFromFileName,
  sanitizeAssetSegment,
} from '../character-card/io/assets.js';
import { buildExportCardFromSession, buildOverrideCharacter, collectCharxAssetBytes, decodeCharxExtras, selectPngBaseForCard } from '../character-card/export-actions.js';
import { createBrowserDraftStore, newId, type DraftStore, type DraftSummary } from '../storage/draft-store.js';
import {
  SerialTaskQueue,
  addAssetToDraft,
  buildImportedDraft,
  buildStoredDraft,
  createEmptyDraft,
  deleteDraftAndSelectNext,
  editAssetInDraft,
  initializeDraftLibrary,
  loadDraftForSwitch,
  persistImportedDraft,
  removeAssetFromDraft,
  renameDraft,
  replaceAssetInDraft,
} from '../storage/draft-actions.js';
import { createEmptySession, normalizeLoadedSession } from '../storage/session.js';
import { importCharacterPng } from '../st-character.js';
import { MetadataPanel } from './MetadataPanel.js';
import { CharacterBookPanel } from './CharacterBookPanel.js';
import { AssetManager, type AssetPreviewUrl } from './AssetManager.js';
import { DraftBar } from './DraftBar.js';
import { CardExportPanel } from './CardExportPanel.js';

const globalContext = SillyTavern.getContext();

// A default, empty session structure
const createDefaultSession = (): Session => {
  const session = createEmptySession();
  session.selectedCharacterIndexes = this_chid ? [String(this_chid)] : [];
  return session;
};

const downloadBytes = (bytes: Uint8Array, fileName: string, mime: string): void => {
  const copy = new Uint8Array(new ArrayBuffer(bytes.length));
  copy.set(bytes);
  const blob = new Blob([copy], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
};

type SettingsSection = 'connection' | 'context' | 'generation' | 'instructions';

const NARROW_CONTAINER_WIDTH = 900;

const WIDE_SETTINGS_OPEN: Record<SettingsSection, boolean> = {
  connection: true,
  context: true,
  generation: false,
  instructions: false,
};

const NARROW_SETTINGS_OPEN: Record<SettingsSection, boolean> = {
  connection: false,
  context: false,
  generation: false,
  instructions: false,
};

const fieldConfigs = {
  name: { label: CHARACTER_LABELS.name, rows: 1, large: false, promptEnabled: false },
  description: { label: CHARACTER_LABELS.description, rows: 5, large: true, promptEnabled: true },
  personality: { label: CHARACTER_LABELS.personality, rows: 4, large: true, promptEnabled: true },
  scenario: { label: CHARACTER_LABELS.scenario, rows: 3, large: true, promptEnabled: true },
  first_mes: { label: CHARACTER_LABELS.first_mes, rows: 3, large: true, promptEnabled: true },
  mes_example: { label: CHARACTER_LABELS.mes_example, rows: 6, large: true, promptEnabled: true },
};

export const MainPopup: FC = () => {
  // --- State Management ---
  const forceUpdate = useForceUpdate();
  const { containerRef, isNarrow } = useContainerWidth(NARROW_CONTAINER_WIDTH);
  const [openSettings, setOpenSettings] = useState<Record<SettingsSection, boolean>>(WIDE_SETTINGS_OPEN);
  const narrowModeRef = useRef(isNarrow);
  const settings = settingsManager.getSettings();
  const [session, setSession] = useState<Session>(createDefaultSession());
  const [isGenerating, setIsGenerating] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'core' | 'draft' | 'metadata' | 'assets' | 'card'>('core');
  const [drafts, setDrafts] = useState<DraftSummary[]>([]);
  const [activeDraftId, setActiveDraftId] = useState('');
  const [v2Backfill, setV2Backfill] = useState(false);
  const [exportWarnings, setExportWarnings] = useState<string[]>([]);
  const storeRef = useRef<DraftStore | null>(null);
  const draftsRef = useRef<DraftSummary[]>([]);
  const saveQueueRef = useRef<SerialTaskQueue>(new SerialTaskQueue());

  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [allWorldNames, setAllWorldNames] = useState<string[]>([]);
  const [loadedCharacter, setLoadedCharacter] = useState<Character | null>(null);
  const [compareData, setCompareData] = useState<{ original: string; current: string; fieldName: string } | null>(null);

  // --- Revise Session State ---
  const [reviseSessionManagerOpen, setReviseSessionManagerOpen] = useState(false);
  const [reviseSessionTarget, setReviseSessionTarget] = useState<{
    type: ReviseSessionType;
    fieldId?: string;
  } | null>(null);

  useEffect(() => {
    if (narrowModeRef.current === isNarrow) return;
    narrowModeRef.current = isNarrow;
    setOpenSettings(isNarrow ? NARROW_SETTINGS_OPEN : WIDE_SETTINGS_OPEN);
  }, [isNarrow]);

  const handleSettingsToggle =
    (section: SettingsSection) => (event: SyntheticEvent<HTMLDetailsElement>) => {
      const isOpen = event.currentTarget.open;
      setOpenSettings((prev) => (prev[section] === isOpen ? prev : { ...prev, [section]: isOpen }));
    };

  const applyDrafts = useCallback((list: DraftSummary[]) => {
    draftsRef.current = list;
    setDrafts(list);
  }, []);

  const applyLoadedCharacter = useCallback((loadedSession: Session) => {
    if (loadedSession.lastLoadedCharacterId) {
      const char = globalContext.characters.find(
        (c: Character) => c.avatar === loadedSession.lastLoadedCharacterId,
      );
      if (char) setLoadedCharacter(char);
    }
  }, []);

  // --- Effects for Data Loading and Session Management ---
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setAllCharacters(globalContext.characters);
      setAllWorldNames(world_names);
      let store: DraftStore | null = null;
      let loadedSession = createDefaultSession();
      let selectedDraftId = '';
      let draftList: DraftSummary[] = [];
      try {
        const storePromise = createBrowserDraftStore();
        store = storePromise ? await storePromise : null;
        if (store) {
          storeRef.current = store;
          const initialized = await initializeDraftLibrary(store, async () => (await loadCharacterSession()).value);
          loadedSession = initialized.session;
          selectedDraftId = initialized.activeDraftId;
          draftList = initialized.list;
        } else {
          const legacy = await loadCharacterSession();
          loadedSession = normalizeLoadedSession(legacy.value);
        }
      } catch (error) {
        console.warn('Failed to initialize draft storage:', error);
        const legacy = await loadCharacterSession();
        loadedSession = normalizeLoadedSession(legacy.value);
        store = null;
        storeRef.current = null;
      }
      applyDrafts(draftList);
      setActiveDraftId(selectedDraftId);
      applyLoadedCharacter(loadedSession);
      setSession(loadedSession);
      setIsLoading(false);
    };
    loadData();
  }, [applyDrafts, applyLoadedCharacter]);

  useEffect(() => {
    if (isLoading) return;
    const store = storeRef.current;
    if (!store || !activeDraftId) {
      saveCharacterSession(session).then((result) => {
        if (!result.persisted) {
          console.warn('Failed to save Character Creator session:', result.error);
          st_echo('warning', 'Character Creator session could not be saved. Browser storage may be full.');
        }
      });
      return;
    }
    const existingDraft = draftsRef.current.find((draft) => draft.id === activeDraftId);
    const now = Date.now();
    const draft = buildStoredDraft(
      session,
      activeDraftId,
      existingDraft?.name ?? (session.fields.name?.value?.trim() || 'Untitled Draft'),
      existingDraft?.createdAt ?? now,
      now,
    );
    void saveQueueRef.current.enqueue(async () => {
      try {
        await store.saveDraft(draft);
      } catch (error) {
        console.warn('Failed to save Character Creator draft:', error);
        st_echo('warning', 'Character Creator draft could not be saved. Browser storage may be full.');
      }
    });
  }, [session, activeDraftId, isLoading]);

  // --- Generic Setting Handlers ---
  const updateSetting = <K extends keyof ExtensionSettings>(key: K, value: ExtensionSettings[K]) => {
    settingsManager.getSettings()[key] = value;
    settingsManager.saveSettings();
    forceUpdate();
  };
  const updateContextToSend = <K extends keyof ExtensionSettings['contextToSend']>(
    key: K,
    value: ExtensionSettings['contextToSend'][K],
  ) => {
    settingsManager.getSettings().contextToSend[key] = value;
    settingsManager.saveSettings();
    forceUpdate();
  };

  // --- Field and Greeting State Handlers ---
  const handleFieldChange = useCallback(
    (fieldId: string, value: string, type: 'value' | 'prompt', isDraft: boolean) => {
      setSession((prev) => {
        const fieldGroup = isDraft ? 'draftFields' : 'fields';
        const newGroup = { ...prev[fieldGroup] };
        if (!newGroup[fieldId]) newGroup[fieldId] = { value: '', prompt: '', label: fieldId };
        newGroup[fieldId][type] = value;
        return { ...prev, [fieldGroup]: newGroup };
      });
    },
    [],
  );

  const greetings = useMemo(
    (): Greeting[] =>
      Object.keys(session.fields)
        .filter((k) => k.startsWith('alternate_greetings_'))
        .sort((a, b) => parseInt(a.split('_')[2]) - parseInt(b.split('_')[2]))
        .map((k) => session.fields[k]),
    [session.fields],
  );

  const handleGreetingsChange = useCallback((newGreetings: Greeting[]) => {
    setSession((prev) => {
      const newFields = { ...prev.fields };
      Object.keys(newFields).forEach((key) => {
        if (key.startsWith('alternate_greetings_')) delete newFields[key];
      });
      newGreetings.forEach((greeting, index) => {
        const fieldName = `alternate_greetings_${index + 1}`;
        newFields[fieldName] = { ...greeting, label: `Alternate Greeting ${index + 1}` };
      });
      return { ...prev, fields: newFields };
    });
  }, []);

  const handleClearField = useCallback(
    (fieldId: string, isDraft: boolean) => {
      handleFieldChange(fieldId, '', 'value', isDraft);
    },
    [handleFieldChange],
  );

  const handleDeleteDraftField = useCallback(
    async (fieldId: string) => {
      const confirm = await globalContext.Popup.show.confirm(
        'Delete Draft Field',
        `Are you sure you want to delete "${session.draftFields[fieldId].label}"?`,
      );
      if (confirm)
        setSession((prev) => {
          const newDrafts = { ...prev.draftFields };
          delete newDrafts[fieldId];
          return { ...prev, draftFields: newDrafts };
        });
    },
    [session.draftFields],
  );

  const handleAddDraftField = useCallback(async () => {
    const name = await globalContext.Popup.show.input('Enter Draft Field Name', '');
    if (!name?.trim()) return;
    const id = convertToVariableName(name.trim());
    if (!id) return st_echo('error', 'Invalid field name.');
    if (session.draftFields[id] || CHARACTER_FIELDS.includes(id as any))
      return st_echo('warning', 'Field name already exists.');
    setSession((prev) => ({
      ...prev,
      draftFields: { ...prev.draftFields, [id]: { value: '', prompt: '', label: name } },
    }));
    setActiveTab('draft');
  }, [session.draftFields]);

  // --- Revise Session Handlers ---
  const handleOpenReviseSessions = (fieldId: string) => {
    setReviseSessionTarget({ type: 'field', fieldId });
    setReviseSessionManagerOpen(true);
  };
  const handleOpenGlobalReviseSessions = () => {
    setReviseSessionTarget({ type: 'global' });
    setReviseSessionManagerOpen(true);
  };
  const handleApplyReviseSessionChanges = (newState: CharacterState) => {
    setSession((prev) => ({
      ...prev,
      fields: { ...prev.fields, ...newState.fields },
      draftFields: { ...prev.draftFields, ...newState.draftFields },
    }));
    st_echo('success', 'Changes from revise session applied.');
    setReviseSessionManagerOpen(false);
  };

  // --- Core Generation Logic ---
  const handleGenerate = useCallback(
    async (targetField: string, continueFrom?: string) => {
      if (!settings.profileId) return st_echo('warning', 'Please select a connection profile.');
      setIsGenerating((prev) => [...prev, targetField]);
      try {
        const profile = globalContext.extensionSettings.connectionManager?.profiles?.find(
          (p) => p.id === settings.profileId,
        );
        if (!profile) throw new Error('Connection profile not found.');

        // This logic is complex and directly adapted from your vanilla implementation
        const buildPromptOptions: BuildPromptOptions = {
          presetName: profile?.preset,
          contextName: profile?.context,
          instructName: profile?.instruct,
          targetCharacterId: this_chid,
          ignoreCharacterFields: true,
          ignoreWorldInfo: true,
          ignoreAuthorNote: true,
          maxContext:
            settings.maxContextType === 'custom'
              ? settings.maxContextValue
              : settings.maxContextType === 'profile'
                ? 'preset'
                : 'active',
          includeNames: !!selected_group,
        };

        // Add message range options
        const msgContext = settings.contextToSend.messages;
        switch (msgContext.type) {
          case 'none':
            buildPromptOptions.messageIndexesBetween = { start: -1, end: -1 };
            break;
          case 'first':
            buildPromptOptions.messageIndexesBetween = { start: 0, end: msgContext.first ?? 10 };
            break;
          case 'last':
            const chatLength = globalContext.chat?.length ?? 0;
            const lastCount = msgContext.last ?? 10;
            buildPromptOptions.messageIndexesBetween = {
              end: Math.max(0, chatLength - 1),
              start: Math.max(0, chatLength - lastCount),
            };
            break;
          case 'range':
            buildPromptOptions.messageIndexesBetween = {
              start: msgContext.range?.start ?? 0,
              end: msgContext.range?.end ?? 10,
            };
            break;
          case 'all':
          default:
            break;
        }
        if (this_chid === undefined && !selected_group) {
          buildPromptOptions.messageIndexesBetween = { start: -1, end: -1 };
        }
        const entriesGroupByWorldName: Record<string, WIEntry[]> = {};
        await Promise.all(
          world_names
            .filter((name: string) => !entriesGroupByWorldName[name])
            .map(async (name: string) => {
              const worldInfo = await globalContext.loadWorldInfo(name);
              if (worldInfo) {
                entriesGroupByWorldName[name] = getWorldInfoEntries(worldInfo, { includeDisabled: true });
              }
            }),
        );

        const promptSettings = structuredClone(settings.prompts);
        if (!settings.contextToSend.stDescription) {
          // @ts-ignore
          delete promptSettings.stDescription;
        }
        if (!settings.contextToSend.charCard || session.selectedCharacterIndexes.length === 0) {
          // @ts-ignore
          delete promptSettings.charDefinitions;
        }
        if (!settings.contextToSend.worldInfo || session.selectedWorldNames.length === 0) {
          // @ts-ignore
          delete promptSettings.lorebookDefinitions;
        }
        if (!settings.contextToSend.existingFields) {
          // @ts-ignore
          delete promptSettings.existingFieldDefinitions;
        }
        if (!settings.contextToSend.persona) {
          // @ts-ignore
          delete promptSettings.personaDescription;
        }
        // @ts-ignore - since this is only for saving as world info entry
        delete promptSettings.worldInfoCharDefinition;

        const generatedContent = await runCharacterFieldGeneration({
          profileId: settings.profileId,
          userPrompt: settings.promptPresets[settings.promptPreset].content,
          buildPromptOptions,
          continueFrom,
          session,
          allCharacters,
          entriesGroupByWorldName,
          promptSettings,
          formatDescription: { content: settings.prompts[`${settings.outputFormat}Format`].content },
          mainContextList: settings.mainContextTemplatePresets[settings.mainContextTemplatePreset].prompts.filter(
            (p) => p.enabled,
          ),
          includeUserMacro: settings.contextToSend.persona,
          maxResponseToken: settings.maxResponseToken,
          targetField: targetField,
          outputFormat: settings.outputFormat,
        });

        const isGreeting = targetField.startsWith('alternate_greetings_');
        const isDraft = !isGreeting && !CHARACTER_FIELDS.includes(targetField as any);
        if (isGreeting) {
          const index = parseInt(targetField.split('_')[2]) - 1;
          const newGreetings = [...greetings];
          if (newGreetings[index]) newGreetings[index].value = generatedContent;
          handleGreetingsChange(newGreetings);
        } else {
          handleFieldChange(targetField, generatedContent, 'value', isDraft);
        }
      } catch (e: any) {
        console.error(e);
        st_echo('error', e.message || String(e));
      } finally {
        setIsGenerating((prev) => prev.filter((id) => id !== targetField));
      }
    },
    [session, settings, allCharacters, greetings, handleFieldChange, handleGreetingsChange],
  );

  // --- Character Actions ---
  const handleReset = useCallback(async () => {
    const confirm = await globalContext.Popup.show.confirm('Reset Fields', 'This will clear all fields. Are you sure?');
    if (confirm) {
      setSession(createDefaultSession());
      setLoadedCharacter(null);
    }
  }, []);

  const handleCompare = useCallback(
    (fieldId: string | number) => {
      if (!loadedCharacter) return st_echo('warning', 'Please load a character to compare against.');
      let current, original, fieldName: string;
      if (typeof fieldId === 'number') {
        current = greetings[fieldId]?.value ?? '';
        original = loadedCharacter.data?.alternate_greetings?.[fieldId] ?? '';
        fieldName = `Alternate Greeting ${fieldId + 1}`;
      } else {
        current = session.fields[fieldId]?.value ?? '';
        original = (loadedCharacter as any)[fieldId] ?? loadedCharacter.data?.[fieldId] ?? '';
        fieldName = CHARACTER_LABELS[fieldId as keyof typeof CHARACTER_LABELS];
      }
      setCompareData({ original, current, fieldName });
    },
    [loadedCharacter, session.fields, greetings],
  );

  const handleCompareMetadata = useCallback(
    (field: string, label: string) => {
      if (!loadedCharacter) return st_echo('warning', 'Please load a character to compare against.');
      const parsed = parseCharacterCard(loadedCharacter);
      const originalValue = parsed.card.data[field];
      const original = typeof originalValue === 'string' ? originalValue : '';
      let current = '';
      if (field === 'creator_notes') current = session.metadata?.creator_notes ?? '';
      if (field === 'system_prompt') current = session.metadata?.system_prompt ?? '';
      if (field === 'post_history_instructions') current = session.metadata?.post_history_instructions ?? '';
      if (field === 'creator') current = session.metadata?.creator ?? '';
      if (field === 'character_version') current = session.metadata?.character_version ?? '';
      setCompareData({ original, current, fieldName: label });
    },
    [loadedCharacter, session.metadata],
  );

  const handleLoadCharacter = useCallback(
    async (charIndexStr: string) => {
      const char = allCharacters[parseInt(charIndexStr)];
      if (!char) return;
      const isDirty = CHARACTER_FIELDS.some((f) => session.fields[f].value.trim() !== '');
      if (isDirty) {
        const confirm = await globalContext.Popup.show.confirm('Load Character', 'Overwrite current fields?');
        if (!confirm) return;
      }
      try {
        const card = parseCharacterCard(char).card;
        const loaded = cardToSession(card);
        setLoadedCharacter(char);
        setSession((prev) => ({
          ...prev,
          fields: loaded.fields,
          metadata: loaded.metadata,
          characterBook: loaded.characterBook,
          assets: loaded.assets,
          baseCard: loaded.baseCard,
          lastLoadedCharacterId: char.avatar,
        }));
        st_echo('success', 'Character loaded from SillyTavern.');
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        st_echo('error', `Failed to load character: ${message}`);
      }
    },
    [allCharacters, session.fields],
  );

  const handleLoadCurrentCharacter = useCallback(async () => {
    if (selected_group) {
      st_echo('warning', 'Cannot load the current character while a group chat is open.');
      return;
    }
    if (this_chid === undefined) {
      st_echo('warning', 'No character chat is currently open.');
      return;
    }

    await handleLoadCharacter(String(this_chid));
  }, [handleLoadCharacter]);

  const buildExportCard = () => buildExportCardFromSession(session);

  const getAssetBytes = async (asset: CharacterAsset): Promise<{ bytes: Uint8Array; mime: string } | null> => {
    const store = storeRef.current;
    if (!store || !activeDraftId) return null;
    const record = await store.getAsset(activeDraftId, asset.uri);
    if (!record) return null;
    return { bytes: new Uint8Array(record.bytes), mime: record.mime };
  };

  const getPngBaseForCard = (card: CharacterCardV3) => selectPngBaseForCard(card, getAssetBytes);

  const handleSaveAsNew = async () => {
    if (!session.fields.name.value) return st_echo('warning', 'Please provide a character name.');
    const confirm = await globalContext.Popup.show.confirm('Save as New Character', 'Are you sure?');
    if (!confirm) return;
    try {
      const { card, warnings } = buildExportCard();
      const pngBase = await getPngBaseForCard(card);
      const png = encodePngWithCard(pngBase.bytes, card, { v2Backfill: false });
      await importCharacterPng(png, card.data.name);
      setExportWarnings([...warnings, ...pngBase.warnings]);
      st_echo('success', `Character "${card.data.name}" imported into SillyTavern.`);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      st_echo('error', `Failed to create character: ${message}`);
    }
  };

  const handleOverride = async () => {
    if (!loadedCharacter) return st_echo('warning', 'Please load a character to override.');
    const confirm = await globalContext.Popup.show.confirm(
      'Override Character',
      `Override "${loadedCharacter.name}"? This cannot be undone. Full CCv3-only data should be exported as JSON/PNG/CHARX.`,
    );
    if (!confirm) return;
    try {
      const { card, warnings } = buildExportCard();
      const data = buildOverrideCharacter(loadedCharacter, card);
      await saveCharacter(data, true);
      setLoadedCharacter(data);
      setExportWarnings(warnings);
      st_echo('success', `Character "${data.name}" updated! Use CCv3 Export for full-fidelity assets/CHARX data.`);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e);
      st_echo('error', `Failed to override character: ${message}`);
    }
  };

  const handleExportJson = () => {
    try {
      const { card, warnings } = buildExportCard();
      downloadBytes(
        new TextEncoder().encode(serializeCardJson(card)),
        `${sanitizeAssetSegment(card.data.name, 'character')}.json`,
        'application/json',
      );
      setExportWarnings(warnings);
      warnings.forEach((warning) => st_echo('warning', warning));
      st_echo('success', 'CCv3 JSON exported.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `JSON export failed: ${message}`);
    }
  };

  const handleExportPng = async () => {
    try {
      const { card, warnings } = buildExportCard();
      const pngBase = await getPngBaseForCard(card);
      const png = encodePngWithCard(pngBase.bytes, card, { v2Backfill });
      downloadBytes(png, `${sanitizeAssetSegment(card.data.name, 'character')}.png`, 'image/png');
      const allWarnings = [...warnings, ...pngBase.warnings];
      setExportWarnings(allWarnings);
      allWarnings.forEach((warning) => st_echo('warning', warning));
      st_echo('success', 'CCv3 PNG exported.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `PNG export failed: ${message}`);
    }
  };

  const handleExportCharx = async () => {
    try {
      const { card, warnings } = buildExportCard();
      const assetBytesByUri = await collectCharxAssetBytes(card, getAssetBytes);
      const decodedExtras = decodeCharxExtras(session);
      warnings.push(...decodedExtras.warnings);
      const result = writeCharx(card, assetBytesByUri, { extraFiles: decodedExtras.extraFiles });
      downloadBytes(result.bytes, `${sanitizeAssetSegment(card.data.name, 'character')}.charx`, 'application/zip');
      const allWarnings = [...warnings, ...result.warnings];
      setExportWarnings(allWarnings);
      allWarnings.forEach((warning) => st_echo('warning', warning));
      st_echo('success', 'CCv3 CHARX exported.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `CHARX export failed: ${message}`);
    }
  };

  const handleImportCard = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.png,.charx';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const imported = await importCardFile(file);
        const store = storeRef.current;
        const draft = store
          ? (await persistImportedDraft(store, imported)).draft
          : buildImportedDraft(imported, newId('draft'), Date.now());
        if (store) applyDrafts(await store.listDrafts());
        setActiveDraftId(draft.id);
        setSession(draft.session);
        setLoadedCharacter(null);
        setExportWarnings(imported.warnings);
        st_echo('success', `Imported "${draft.name}" as a new draft.`);
        imported.warnings.forEach((warning) => st_echo('warning', warning));
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        st_echo('error', `Import failed: ${message}`);
      }
    };
    input.click();
  };

  const handleMetadataChange = useCallback((metadata: Session['metadata']) => {
    setSession((prev) => ({ ...prev, metadata }));
  }, []);

  const handleAttachBook = async (worldName: string) => {
    try {
      const worldInfo = await globalContext.loadWorldInfo(worldName);
      const entries = getWorldInfoEntries(worldInfo, { includeDisabled: true });
      const book = worldInfoToCharacterBook(entries, { name: worldName });
      setSession((prev) => ({ ...prev, characterBook: book }));
      st_echo('success', `Attached a snapshot of "${worldName}" (${book.entries.length} entries).`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to attach World Info: ${message}`);
    }
  };

  const handleClearBook = useCallback(() => {
    setSession((prev) => ({ ...prev, characterBook: null }));
  }, []);

  const resolveAssetPreviewUrl = useCallback(
    async (asset: CharacterAsset): Promise<AssetPreviewUrl | null> => {
      const info = classifyAssetUri(asset.uri);
      if (info.kind === 'https') return { url: asset.uri };
      if (info.kind === 'unsupported') return null;
      const store = storeRef.current;
      if (!store || !activeDraftId) return null;
      const record = await store.getAsset(activeDraftId, asset.uri);
      if (!record) return null;
      const url = URL.createObjectURL(new Blob([record.bytes], { type: record.mime }));
      return { url, revoke: () => URL.revokeObjectURL(url) };
    },
    [activeDraftId],
  );

  const handleAddAsset = async (file: File, type: string, name: string) => {
    try {
      if (file.size > MAX_ASSET_BYTES) throw new Error('Asset file exceeds the size limit.');
      const ext = extensionFromFileName(file.name) || 'bin';
      const bytes = new Uint8Array(await file.arrayBuffer());
      const result = await addAssetToDraft(storeRef.current, activeDraftId || null, session.assets ?? [], {
        type,
        name,
        ext,
        bytes,
        mime: file.type,
      });
      setSession((prev) => ({ ...prev, assets: [...(prev.assets ?? []), result.asset] }));
      st_echo('success', `Added asset "${result.asset.name}.${result.asset.ext}".`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to add asset: ${message}`);
    }
  };

  const handleReplaceAsset = async (asset: CharacterAsset, file: File) => {
    try {
      if (file.size > MAX_ASSET_BYTES) throw new Error('Asset file exceeds the size limit.');
      const bytes = new Uint8Array(await file.arrayBuffer());
      const result = await replaceAssetInDraft(
        storeRef.current,
        activeDraftId || null,
        session.assets ?? [],
        asset,
        bytes,
        file.name,
        file.type,
      );
      setSession((prev) => ({
        ...prev,
        assets: (prev.assets ?? []).map((item) => (item.uri === asset.uri ? result.asset : item)),
      }));
      st_echo('success', `Replaced asset "${asset.name}".`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to replace asset: ${message}`);
    }
  };

  const handleEditAsset = async (asset: CharacterAsset, next: CharacterAsset) => {
    try {
      const result = await editAssetInDraft(
        storeRef.current,
        activeDraftId || null,
        session.assets ?? [],
        asset,
        next,
      );
      setSession((prev) => ({
        ...prev,
        assets: (prev.assets ?? []).map((item) => (item.uri === asset.uri ? result.asset : item)),
      }));
      st_echo('success', `Updated asset "${result.asset.name}.${result.asset.ext}".`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to update asset: ${message}`);
    }
  };

  const handleRemoveAsset = async (asset: CharacterAsset) => {
    const confirm = await globalContext.Popup.show.confirm(
      'Remove Asset',
      `Remove asset "${asset.name}.${asset.ext}" from this draft?`,
    );
    if (!confirm) return;
    try {
      await removeAssetFromDraft(storeRef.current, activeDraftId || null, session.assets ?? [], asset);
      setSession((prev) => ({ ...prev, assets: (prev.assets ?? []).filter((item) => item.uri !== asset.uri) }));
      st_echo('success', 'Asset removed.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to remove asset: ${message}`);
    }
  };

  const handleCreateDraft = async () => {
    const name = await globalContext.Popup.show.input('New Draft Name', 'New Draft');
    if (!name?.trim()) return;
    const draftId = newId('draft');
    const now = Date.now();
    const newSession = createDefaultSession();
    newSession.id = draftId;
    newSession.name = name.trim();
    const store = storeRef.current;
    let draft = buildStoredDraft(newSession, draftId, name.trim(), now, now);
    if (store) {
      const created = await createEmptyDraft(store, name.trim(), draftId, now);
      draft = { ...created.draft, session: { ...created.draft.session, selectedCharacterIndexes: newSession.selectedCharacterIndexes } };
      await store.saveDraft(draft);
      applyDrafts(created.list);
    } else {
      applyDrafts([...draftsRef.current, { id: draftId, name: draft.name, createdAt: now, updatedAt: now }]);
    }
    setActiveDraftId(draftId);
    setSession(draft.session);
    setLoadedCharacter(null);
    setExportWarnings([]);
    st_echo('success', `Created draft "${draft.name}".`);
  };

  const handleSelectDraft = async (draftId: string) => {
    if (!draftId || draftId === activeDraftId) return;
    const store = storeRef.current;
    if (!store) return;
    try {
      const loaded = await saveQueueRef.current.enqueue(() => loadDraftForSwitch(store, draftId));
      setActiveDraftId(draftId);
      setSession(loaded.session);
      setLoadedCharacter(null);
      applyLoadedCharacter(loaded.session);
      setExportWarnings([]);
      st_echo('success', `Switched to draft "${loaded.name}".`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to switch draft: ${message}`);
    }
  };

  const handleRenameDraft = async () => {
    if (!activeDraftId) return;
    const current = draftsRef.current.find((draft) => draft.id === activeDraftId)?.name ?? '';
    const name = await globalContext.Popup.show.input('Rename Draft', current);
    if (!name?.trim()) return;
    const store = storeRef.current;
    if (store) {
      const list = await saveQueueRef.current.enqueue(() => renameDraft(store, activeDraftId, name.trim()));
      applyDrafts(list);
    } else {
      applyDrafts(
        draftsRef.current.map((draft) => (draft.id === activeDraftId ? { ...draft, name: name.trim() } : draft)),
      );
    }
    setSession((prev) => ({ ...prev, name: name.trim() }));
    st_echo('success', `Renamed draft to "${name.trim()}".`);
  };

  const handleDeleteDraft = async () => {
    if (!activeDraftId) return;
    const current = draftsRef.current.find((draft) => draft.id === activeDraftId);
    if (!current || draftsRef.current.length <= 1) return;
    const confirm = await globalContext.Popup.show.confirm(
      'Delete Draft',
      `Delete draft "${current.name}" and its stored assets? This cannot be undone.`,
    );
    if (!confirm) return;
    const store = storeRef.current;
    const remaining = draftsRef.current.filter((draft) => draft.id !== activeDraftId);
    try {
      if (store) {
        const outcome = await saveQueueRef.current.enqueue(() =>
          deleteDraftAndSelectNext(store, activeDraftId, draftsRef.current),
        );
        applyDrafts(outcome.list);
        setActiveDraftId(outcome.nextDraft.id);
        setSession(outcome.session);
        setLoadedCharacter(null);
        applyLoadedCharacter(outcome.session);
      } else {
        await saveQueueRef.current.wait();
        applyDrafts(remaining);
        setActiveDraftId(remaining[0].id);
      }
      setExportWarnings([]);
      st_echo('success', `Deleted draft "${current.name}".`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      st_echo('error', `Failed to delete draft: ${message}`);
    }
  };

  const handleExportDrafts = () => {
    const data = JSON.stringify({ draftFields: session.draftFields, version: VERSION }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `crec-draft-fields-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const handleImportDrafts = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (!data.draftFields) throw new Error('Invalid file format.');
        const confirm =
          Object.keys(session.draftFields).length > 0
            ? await globalContext.Popup.show.confirm(
                'Import Drafts',
                'This will replace current draft fields. Continue?',
              )
            : true;
        if (confirm) {
          setSession((p) => ({ ...p, draftFields: data.draftFields }));
          st_echo('success', 'Draft fields imported.');
        }
      } catch (e: any) {
        st_echo('error', `Import failed: ${e.message}`);
      }
    };
    input.click();
  };

  // --- Memoized Derived Data ---
  const characterDropdownItems = useMemo(
    (): DropdownItem[] => allCharacters.map((c, i) => ({ value: String(i), label: c.name })),
    [allCharacters],
  );
  const worldInfoDropdownItems = useMemo(
    (): DropdownItem[] => allWorldNames.map((n) => ({ value: n, label: n })),
    [allWorldNames],
  );
  const selectableWorldInfoDropdownItems = useMemo(
    (): DropdownItem[] => buildWorldInfoDropdownItems(allWorldNames, session.selectedWorldNames),
    [allWorldNames, session.selectedWorldNames],
  );
  const promptPresetItems = useMemo(
    (): PresetItem[] => Object.keys(settings.promptPresets).map((k) => ({ value: k, label: k })),
    [settings.promptPresets],
  );
  const mainContextPresetItems = useMemo(
    (): PresetItem[] => Object.keys(settings.mainContextTemplatePresets).map((k) => ({ value: k, label: k })),
    [settings.mainContextTemplatePresets],
  );

  if (isLoading) return <div>Loading...</div>;

  return (
    <div id="charCreatorPopup" ref={containerRef}>
      <div className="popup-top-bar">
        <h2>Character Creator</h2>
        <div className="character-field-actions">
          <div className="action-group">
            <STButton
              onClick={handleLoadCurrentCharacter}
              title="Load the character from the currently open chat"
              disabled={!!selected_group || this_chid === undefined}
            >
              Current Char
            </STButton>
            <div className="character-load-dropdown" title="Load Character Data">
              <STFancyDropdown
                items={characterDropdownItems}
                value={loadedCharacter ? [String(allCharacters.indexOf(loadedCharacter))] : []}
                onChange={(v) => handleLoadCharacter(v[0])}
                multiple={false}
                enableSearch
                placeholder="Load Character..."
              />
            </div>
          </div>
          <div className="action-group">
            <STButton onClick={handleSaveAsNew}>Save as New</STButton>
            <STButton onClick={handleOverride} disabled={!loadedCharacter}>
              Override Char
            </STButton>
            {settings.showSaveAsWorldInfoEntry.show && (
              <STFancyDropdown
                items={worldInfoDropdownItems}
                placeholder="Save as WI Entry"
                closeOnSelect
                value={[]}
                onChange={(v) => {}}
                onBeforeSelection={async (current, proposed) => {
                  if (!session.fields.name.value) {
                    st_echo('warning', 'Please enter a name first.');
                    return false;
                  }
                  const worldName = proposed[0];
                  const template = Handlebars.compile(settings.prompts.worldInfoCharDefinition.content);
                  const content = template({
                    character: buildWorldInfoCharacter(session.fields, greetings),
                  });
                  const entry: WIEntry = {
                    uid: -1,
                    key: [session.fields.name.value],
                    content,
                    comment: session.fields.name.value,
                    disable: false,
                    keysecondary: [],
                  };
                  try {
                    await applyWorldInfoEntry({ entry, selectedWorldName: worldName, operation: 'add' });
                    st_echo('success', `Entry added to ${worldName}.`);
                  } catch (err: any) {
                    st_echo('error', `Failed to add WI Entry: ${err.message}`);
                  }
                  return false; // Prevent selection
                }}
              />
            )}
            <STButton onClick={handleReset}>
              <i className="fa-solid fa-rotate-left"></i> Reset Fields
            </STButton>
          </div>
          <div className="action-group action-group-revise">
            <STButton
              onClick={handleOpenGlobalReviseSessions}
              title="Open global revision sessions to edit multiple fields at once"
            >
              <i className="fa-solid fa-comments"></i>
            </STButton>
          </div>
        </div>
      </div>
      <DraftBar
        drafts={drafts}
        activeDraftId={activeDraftId}
        onSelect={handleSelectDraft}
        onCreate={handleCreateDraft}
        onRename={handleRenameDraft}
        onDelete={handleDeleteDraft}
      />
      <div className="tab-buttons">
        <STButton
          onClick={() => setActiveTab('core')}
          className={`menu_button tab-button ${activeTab === 'core' ? 'active' : ''}`}
        >
          Core Fields
        </STButton>
        <STButton
          onClick={() => setActiveTab('draft')}
          className={`menu_button tab-button ${activeTab === 'draft' ? 'active' : ''}`}
        >
          Draft Fields
        </STButton>
        <STButton
          onClick={() => setActiveTab('metadata')}
          className={`menu_button tab-button ${activeTab === 'metadata' ? 'active' : ''}`}
        >
          Metadata &amp; Book
        </STButton>
        <STButton
          onClick={() => setActiveTab('assets')}
          className={`menu_button tab-button ${activeTab === 'assets' ? 'active' : ''}`}
        >
          Assets
        </STButton>
        <STButton
          onClick={() => setActiveTab('card')}
          className={`menu_button tab-button ${activeTab === 'card' ? 'active' : ''}`}
        >
          Import / Export
        </STButton>
      </div>
      {activeTab === 'draft' && (
        <div className="tab-actions">
          <STButton onClick={handleAddDraftField}>
            <i className="fa-solid fa-plus"></i> Add
          </STButton>
          <STButton onClick={handleExportDrafts}>Export</STButton>
          <STButton onClick={handleImportDrafts}>Import</STButton>
        </div>
      )}
      <div className="container">
        {/* Left Column */}
        <div className="column">
          <details
            className="card settings-card"
            open={openSettings.connection}
            onToggle={handleSettingsToggle('connection')}
          >
            <summary>
              <h3>Connection Profile</h3>
            </summary>
            <div className="settings-card-body">
              <STConnectionProfileSelect
                initialSelectedProfileId={settings.profileId}
                onChange={(p) => updateSetting('profileId', p?.id ?? '')}
              />
            </div>
          </details>
          <details
            className="card settings-card"
            open={openSettings.context}
            onToggle={handleSettingsToggle('context')}
          >
            <summary>
              <h3>Context to Send</h3>
            </summary>
            <div className="settings-card-body">
              <div className="context-options">
              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.stDescription}
                  onChange={(e) => updateContextToSend('stDescription', e.target.checked)}
                />{' '}
                Description of SillyTavern & Char Card
              </label>
              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.persona}
                  onChange={(e) => updateContextToSend('persona', e.target.checked)}
                />{' '}
                User's Persona
              </label>

              {(this_chid !== undefined || selected_group) && (
                <div className="message-options">
                  <h4>Messages to Include</h4>
                  <select
                    className="text_pole"
                    value={settings.contextToSend.messages.type}
                    onChange={(e) =>
                      updateContextToSend('messages', {
                        ...settings.contextToSend.messages,
                        type: e.target.value as any,
                      })
                    }
                  >
                    <option value="none">None</option>
                    <option value="all">All Messages</option>
                    <option value="first">First X Messages</option>
                    <option value="last">Last X Messages</option>
                    <option value="range">Range</option>
                  </select>
                  {settings.contextToSend.messages.type === 'first' && (
                    <div style={{ marginTop: '10px' }}>
                      <label>
                        First{' '}
                        <input
                          type="number"
                          className="text_pole small message-input"
                          min="1"
                          value={settings.contextToSend.messages.first ?? 10}
                          onChange={(e) =>
                            updateContextToSend('messages', {
                              ...settings.contextToSend.messages,
                              first: parseInt(e.target.value) || 10,
                            })
                          }
                        />{' '}
                        Messages
                      </label>
                    </div>
                  )}
                  {settings.contextToSend.messages.type === 'last' && (
                    <div style={{ marginTop: '10px' }}>
                      <label>
                        Last{' '}
                        <input
                          type="number"
                          className="text_pole small message-input"
                          min="1"
                          value={settings.contextToSend.messages.last ?? 10}
                          onChange={(e) =>
                            updateContextToSend('messages', {
                              ...settings.contextToSend.messages,
                              last: parseInt(e.target.value) || 10,
                            })
                          }
                        />{' '}
                        Messages
                      </label>
                    </div>
                  )}
                  {settings.contextToSend.messages.type === 'range' && (
                    <div style={{ marginTop: '10px' }}>
                      <label>
                        Range:{' '}
                        <input
                          type="number"
                          className="text_pole small message-input"
                          min="0"
                          placeholder="Start"
                          value={settings.contextToSend.messages.range?.start ?? 0}
                          onChange={(e) =>
                            updateContextToSend('messages', {
                              ...settings.contextToSend.messages,
                              range: {
                                ...settings.contextToSend.messages.range!,
                                start: parseInt(e.target.value) || 0,
                              },
                            })
                          }
                        />{' '}
                        to{' '}
                        <input
                          type="number"
                          className="text_pole small message-input"
                          min="1"
                          placeholder="End"
                          value={settings.contextToSend.messages.range?.end ?? 10}
                          onChange={(e) =>
                            updateContextToSend('messages', {
                              ...settings.contextToSend.messages,
                              range: { ...settings.contextToSend.messages.range!, end: parseInt(e.target.value) || 10 },
                            })
                          }
                        />
                      </label>
                    </div>
                  )}
                </div>
              )}

              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.charCard}
                  onChange={(e) => updateContextToSend('charCard', e.target.checked)}
                />{' '}
                Selected Characters' Data
              </label>
              {settings.contextToSend.charCard && (
                <STFancyDropdown
                  items={characterDropdownItems}
                  value={session.selectedCharacterIndexes}
                  onChange={(v) => setSession((s) => ({ ...s, selectedCharacterIndexes: v }))}
                  multiple
                  enableSearch
                />
              )}

              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.worldInfo}
                  onChange={(e) => updateContextToSend('worldInfo', e.target.checked)}
                />{' '}
                Selected World Info
              </label>
              {settings.contextToSend.worldInfo && (
                <STFancyDropdown
                  items={selectableWorldInfoDropdownItems}
                  value={session.selectedWorldNames}
                  onChange={(v) => setSession((s) => ({ ...s, selectedWorldNames: v }))}
                  multiple
                  enableSearch
                />
              )}

              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.existingFields}
                  onChange={(e) => updateContextToSend('existingFields', e.target.checked)}
                />{' '}
                Existing Field Content
              </label>
              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.dontSendOtherGreetings}
                  onChange={(e) => updateContextToSend('dontSendOtherGreetings', e.target.checked)}
                />{' '}
                Don't send other alternate greetings
              </label>
              <label className="checkbox_label">
                <input
                  type="checkbox"
                  checked={settings.contextToSend.characterMetadata}
                  onChange={(e) => updateContextToSend('characterMetadata', e.target.checked)}
                />{' '}
                Character metadata (system prompt, post-history instructions, creator notes)
              </label>
              </div>
            </div>
          </details>
          <details
            className="card settings-card"
            open={openSettings.generation}
            onToggle={handleSettingsToggle('generation')}
          >
            <summary>
              <h3>Generation Options</h3>
            </summary>
            <div className="settings-card-body">
            <label title="You can edit in extension settings">
              Main Context Template
              <STPresetSelect
                onItemsChange={() => {}}
                label="Main Context Template"
                items={mainContextPresetItems}
                value={settings.mainContextTemplatePreset}
                onChange={(v) => updateSetting('mainContextTemplatePreset', v ?? 'default')}
              />
            </label>
            <label>
              Max Context Tokens
              <select
                className="text_pole"
                value={settings.maxContextType}
                onChange={(e) => updateSetting('maxContextType', e.target.value as any)}
              >
                <option value="profile">Use profile preset</option>
                <option value="sampler">Use active preset</option>
                <option value="custom">Custom</option>
              </select>
            </label>
            {settings.maxContextType === 'custom' && (
              <input
                type="number"
                className="text_pole"
                value={settings.maxContextValue}
                onChange={(e) => updateSetting('maxContextValue', parseInt(e.target.value) || 16384)}
              />
            )}
            <label>
              Max Response Tokens
              <input
                type="number"
                className="text_pole"
                value={settings.maxResponseToken}
                onChange={(e) => updateSetting('maxResponseToken', parseInt(e.target.value) || 1024)}
              />
            </label>
            <label>
              Output Format
              <select
                className="text_pole"
                value={settings.outputFormat}
                onChange={(e) => updateSetting('outputFormat', e.target.value as any)}
              >
                <option value="none">Plain Text</option>
                <option value="xml">XML</option>
                <option value="json">JSON</option>
              </select>
            </label>
            </div>
          </details>
          <details
            className="card settings-card"
            open={openSettings.instructions}
            onToggle={handleSettingsToggle('instructions')}
          >
            <summary>
              <h3>Additional Instructions</h3>
            </summary>
            <div className="settings-card-body">
            <STPresetSelect
              label="Prompt Preset"
              items={promptPresetItems}
              value={settings.promptPreset}
              onChange={(v) => updateSetting('promptPreset', v ?? 'default')}
              onItemsChange={(items) =>
                updateSetting(
                  'promptPresets',
                  items.reduce(
                    (acc, i) => ({ ...acc, [i.value]: settings.promptPresets[i.value] ?? { content: '' } }),
                    {},
                  ),
                )
              }
              enableCreate
              enableDelete
              enableRename
              readOnlyValues={['default']}
            />
            <STTextarea
              value={settings.promptPresets[settings.promptPreset]?.content ?? ''}
              onChange={(e) =>
                updateSetting('promptPresets', {
                  ...settings.promptPresets,
                  [settings.promptPreset]: { content: e.target.value },
                })
              }
              rows={4}
            />
            </div>
          </details>
        </div>

        {/* Right Column */}
        <div className="wide-column">
          <div className="tab-content-area">
            {activeTab === 'core' && (
              <div className="card tab-content active">
                <h3>Core Character Fields</h3>
                {CHARACTER_FIELDS.map((fieldId) => {
                  const config = fieldConfigs[fieldId as keyof typeof fieldConfigs];
                  if (!config) return null;
                  return (
                    <CharacterField
                      key={fieldId}
                      fieldId={fieldId}
                      label={config.label}
                      value={session.fields[fieldId]?.value ?? ''}
                      prompt={session.fields[fieldId]?.prompt ?? ''}
                      large={config.large}
                      rows={config.rows}
                      promptEnabled={config.promptEnabled}
                      isGenerating={isGenerating.includes(fieldId)}
                      onValueChange={(id, v) => handleFieldChange(id, v, 'value', false)}
                      onPromptChange={(id, p) => handleFieldChange(id, p, 'prompt', false)}
                      onGenerate={handleGenerate}
                      onContinue={(id) => handleGenerate(id, session.fields[id].value)}
                      onClear={(id) => handleClearField(id, false)}
                      onCompare={handleCompare}
                      onOpenReviseSessions={handleOpenReviseSessions}
                    />
                  );
                })}
                <AlternateGreetings
                  greetings={greetings}
                  onGreetingsChange={handleGreetingsChange}
                  isGenerating={isGenerating.some((id) => id.startsWith('alternate_greetings_'))}
                  onGenerate={(i) => handleGenerate(`alternate_greetings_${i + 1}`)}
                  onContinue={(i) => handleGenerate(`alternate_greetings_${i + 1}`, greetings[i].value)}
                  onCompare={handleCompare}
                />
              </div>
            )}
            {activeTab === 'draft' && (
              <div className="card tab-content active">
                <h3>Draft Fields</h3>
                {Object.entries(session.draftFields).map(([fieldId, data]) => (
                  <CharacterField
                    key={fieldId}
                    fieldId={fieldId}
                    label={data.label}
                    value={data.value}
                    prompt={data.prompt}
                    isDraft
                    rows={5}
                    isGenerating={isGenerating.includes(fieldId)}
                    onValueChange={(id, v) => handleFieldChange(id, v, 'value', true)}
                    onPromptChange={(id, p) => handleFieldChange(id, p, 'prompt', true)}
                    onGenerate={handleGenerate}
                    onContinue={(id) => handleGenerate(id, session.draftFields[id].value)}
                    onClear={(id) => handleClearField(id, true)}
                    onDelete={handleDeleteDraftField}
                  />
                ))}
              </div>
            )}
            {activeTab === 'metadata' && (
              <>
                <MetadataPanel
                  metadata={session.metadata ?? createDefaultMetadata()}
                  baseCard={session.baseCard}
                  onChange={handleMetadataChange}
                  onCompare={handleCompareMetadata}
                />
                <CharacterBookPanel
                  book={session.characterBook}
                  worldNames={allWorldNames}
                  onAttach={handleAttachBook}
                  onClear={handleClearBook}
                />
              </>
            )}
            {activeTab === 'assets' && (
              <AssetManager
                assets={session.assets ?? []}
                resolvePreviewUrl={resolveAssetPreviewUrl}
                onAdd={handleAddAsset}
                onReplace={handleReplaceAsset}
                onEdit={handleEditAsset}
                onRemove={handleRemoveAsset}
              />
            )}
            {activeTab === 'card' && (
              <CardExportPanel
                v2Backfill={v2Backfill}
                onV2BackfillChange={setV2Backfill}
                onImportCard={handleImportCard}
                onExportJson={handleExportJson}
                onExportPng={handleExportPng}
                onExportCharx={handleExportCharx}
                warnings={exportWarnings}
              />
            )}
          </div>
        </div>
      </div>

      {compareData && (
        <Popup
          type={POPUP_TYPE.DISPLAY}
          content={
            <CompareFieldPopup
              originalContent={compareData.original}
              newContent={compareData.current}
              fieldName={compareData.fieldName}
            />
          }
          onComplete={() => setCompareData(null)}
          options={{ wide: true }}
        />
      )}

      {reviseSessionManagerOpen && reviseSessionTarget && (
        <Popup
          type={POPUP_TYPE.DISPLAY}
          content={
            <ReviseSessionManager
              target={reviseSessionTarget}
              onClose={() => setReviseSessionManagerOpen(false)}
              onApply={handleApplyReviseSessionChanges}
              initialState={{ fields: session.fields, draftFields: session.draftFields }}
              contextToSend={settings.contextToSend}
              sessionForContext={{
                selectedCharacterIndexes: session.selectedCharacterIndexes,
                selectedWorldNames: session.selectedWorldNames,
              }}
            />
          }
          onComplete={() => setReviseSessionManagerOpen(false)}
          options={{ wide: true, large: true }}
        />
      )}
    </div>
  );
};
