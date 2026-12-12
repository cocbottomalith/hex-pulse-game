// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 390,
  playerSpeed: 5.8,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hex Grid', orbs: 6, orbSpeed: 2.5, spawnRate: 1.35 },
  { id: 2, name: 'Volt Surge', orbs: 10, orbSpeed: 3.2, spawnRate: 1.6 },
  { id: 3, name: 'Echo Shift', orbs: 14, orbSpeed: 3.9, spawnRate: 1.85 },
  { id: 4, name: 'Orbit Pulse', orbs: 17, orbSpeed: 4.2, spawnRate: 2.05 },
  { id: 5, name: 'Neon Spiral', orbs: 19, orbSpeed: 4.4, spawnRate: 2.15 },
  { id: 6, name: 'Flux Ring', orbs: 22, orbSpeed: 4.6, spawnRate: 2.25 },
  { id: 7, name: 'Apex Orbit', orbs: 25, orbSpeed: 4.8, spawnRate: 2.35 },
  { id: 8, name: 'Core Flux', orbs: 28, orbSpeed: 5.0, spawnRate: 2.45 },
];
