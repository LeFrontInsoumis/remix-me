import type { Song } from '../types';

export const MOCK_TEXT = `La nuit tombe doucement sur la ville endormie.
Les lumières dansent comme des étoiles tombées du ciel.
Ma voix traverse le silence et devient mélodie.
Chaque mot devient une note, chaque souffle un refrain.`;

export const MOCK_SONG: Song = {
  title: 'Remix de la nuit',
  artist: 'Titre fictif · v0',
  duration: 184,
  lyrics: MOCK_TEXT,
};
