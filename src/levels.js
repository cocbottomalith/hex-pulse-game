// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 320,
  playerSpeed: 4.8,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hex Grid', orbs: 6, orbSpeed: 2.0, spawnRate: 1.15 },
  { id: 2, name: 'Volt Surge', orbs: 10, orbSpeed: 2.7, spawnRate: 1.35 },
  { id: 3, name: 'Echo Shift', orbs: 14, orbSpeed: 3.4, spawnRate: 1.6 },
  { id: 4, name: 'Orbit Pulse', orbs: 16, orbSpeed: 3.6, spawnRate: 1.75 },
];
