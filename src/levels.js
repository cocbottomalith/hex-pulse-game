// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 350,
  playerSpeed: 5.2,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hex Grid', orbs: 6, orbSpeed: 2.1, spawnRate: 1.2 },
  { id: 2, name: 'Volt Surge', orbs: 10, orbSpeed: 2.8, spawnRate: 1.4 },
  { id: 3, name: 'Echo Shift', orbs: 14, orbSpeed: 3.5, spawnRate: 1.65 },
  { id: 4, name: 'Orbit Pulse', orbs: 17, orbSpeed: 3.8, spawnRate: 1.85 },
  { id: 5, name: 'Neon Spiral', orbs: 19, orbSpeed: 4.0, spawnRate: 1.95 },
];
