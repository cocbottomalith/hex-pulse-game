// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 360,
  playerSpeed: 5.4,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hex Grid', orbs: 6, orbSpeed: 2.2, spawnRate: 1.25 },
  { id: 2, name: 'Volt Surge', orbs: 10, orbSpeed: 2.9, spawnRate: 1.45 },
  { id: 3, name: 'Echo Shift', orbs: 14, orbSpeed: 3.6, spawnRate: 1.7 },
  { id: 4, name: 'Orbit Pulse', orbs: 17, orbSpeed: 3.9, spawnRate: 1.9 },
  { id: 5, name: 'Neon Spiral', orbs: 19, orbSpeed: 4.1, spawnRate: 2.0 },
  { id: 6, name: 'Flux Ring', orbs: 22, orbSpeed: 4.3, spawnRate: 2.1 },
];
