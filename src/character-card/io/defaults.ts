import type { CharacterAsset } from '../types.js';

export function defaultAsset(): CharacterAsset {
  return {
    type: 'icon',
    uri: 'ccdefault:',
    name: 'main',
    ext: 'png',
  };
}
