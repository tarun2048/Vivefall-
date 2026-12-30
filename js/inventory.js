import * as THREE from 'three';
import { BLOCK } from './world.js?v=8';
import { ZuzuCharacterModel } from './zuzu_model.js?v=8';

// SVG icons for all items/blocks
export const ITEM_SVGS = {
  grass_block: `<svg viewBox="0 0 16 16"><path fill="#5c8e32" d="M1 1h14v5H1z"/><path fill="#866043" d="M1 6h14v9H1z"/><path fill="#70ab3e" d="M3 5h2v3H3zm8 0h3v2h-3z"/></svg>`,
  dirt: `<svg viewBox="0 0 16 16"><path fill="#866043" d="M0 0h16v16H0z"/><path fill="#573d26" d="M2 2h2v2H2zm8 8h2v2h-2zm-6 4h2v2H4z"/></svg>`,
  stone: `<svg viewBox="0 0 16 16"><path fill="#7c7c7c" d="M0 0h16v16H0z"/><path fill="#525252" d="M1 1h2v2H1zm10 8h3v2h-3z"/></svg>`,
  cobblestone: `<svg viewBox="0 0 16 16"><path fill="#757575" d="M0 0h16v16H0z"/><path fill="#3a3a3a" d="M0 0h16v2H0zm0 6h16v2H0zm0 6h16v2H0z"/></svg>`,
  wood_log: `<svg viewBox="0 0 16 16"><path fill="#5c4033" d="M0 0h16v16H0z"/><path fill="#dfbe9f" d="M4 4h8v8H4z"/></svg>`,
  leaves: `<svg viewBox="0 0 16 16"><path fill="#1b4d18" d="M0 0h16v16H0z"/><path fill="#286f24" d="M2 1h3v2H2zm8 8h3v3h-3z"/></svg>`,
  sand: `<svg viewBox="0 0 16 16"><path fill="#dfd59f" d="M0 0h16v16H0z"/><path fill="#cfc38c" d="M1 4h2v2H1zm10 8h2v2h-2z"/></svg>`,
  water: `<svg viewBox="0 0 16 16"><path fill="#4070da" d="M0 0h16v16H0z"/><path fill="#70a0ff" d="M1 3h5v2H1zm8 8h6v2H9z"/></svg>`,
  glass: `<svg viewBox="0 0 16 16"><path fill="rgba(255,255,255,0.2)" d="M0 0h16v16H0z"/><rect x="0" y="0" width="16" height="16" fill="none" stroke="#fff" stroke-width="2"/><line x1="3" y1="13" x2="13" y2="3" stroke="#fff" stroke-width="2"/></svg>`,
  crafting_table: `<svg viewBox="0 0 16 16"><path fill="#ab7a4e" d="M0 0h16v16H0z"/><rect x="2" y="2" width="12" height="12" fill="none" stroke="#3d2511" stroke-width="2"/></svg>`,
  chest: `<svg viewBox="0 0 16 16"><path fill="#7a4e2b" d="M0 0h16v16H0z"/><rect x="1" y="1" width="14" height="14" fill="none" stroke="#3a210d" stroke-width="2"/><rect x="7" y="6" width="2" height="4" fill="#ccc"/></svg>`,
  wooden_planks: `<svg viewBox="0 0 16 16"><path fill="#ab7a4e" d="M0 0h16v16H0z"/><path fill="#3d2511" d="M0 4h16v2H0zm0 6h16v2H0z"/></svg>`,
  bed: `<svg viewBox="0 0 16 16"><rect x="1" y="2" width="14" height="12" rx="1" fill="#ab7a4e"/><rect x="1" y="2" width="14" height="8" rx="1" fill="#cc2222"/><rect x="3" y="3" width="10" height="3" fill="#fff"/></svg>`,
  
  // Custom Items
  stick: `<svg viewBox="0 0 16 16"><line x1="2" y1="14" x2="14" y2="2" stroke="#8b5a2b" stroke-width="2"/></svg>`,
  emerald: `<svg viewBox="0 0 16 16"><path fill="#17ff57" d="M8 1L2 6v4l6 5l6-5V6z"/><path fill="#84ffa6" d="M6 5h4v6H6z"/></svg>`,
  wheat: `<svg viewBox="0 0 16 16"><path fill="#e1c15c" d="M8 14V3m0 0l-3 3m3-3l3 3m-3 4l-4 3m4-3l4 3" stroke="#e1c15c" stroke-width="2"/></svg>`,
  bread: `<svg viewBox="0 0 16 16"><path fill="#b8860b" d="M2 6C2 4 4 3 8 3s6 1 6 3v4c0 2-2 3-6 3S2 12 2 10z"/><path fill="#e5c19e" d="M4 6h8v2H4z"/></svg>`,
  iron_ingot: `<svg viewBox="0 0 16 16"><path fill="#eaeaea" d="M3 5l2-2h8l-2 2z"/><path fill="#b0b0b0" d="M3 5l8 8h2l-2-2z" stroke="#808080"/></svg>`,
  
  // Tools
  iron_pickaxe: `<svg viewBox="0 0 16 16"><path fill="#eaeaea" d="M2 1c4 0 7 1 9 4l-2 2c-2-2-4-3-7-3z"/><line x1="2" y1="14" x2="8" y2="8" stroke="#8b5a2b" stroke-width="2"/></svg>`,
  iron_axe: `<svg viewBox="0 0 16 16"><path fill="#eaeaea" d="M4 1h5v4H4zm3 4h2v2H7z"/><line x1="2" y1="14" x2="6" y2="8" stroke="#8b5a2b" stroke-width="2"/></svg>`,
  iron_sword: `<svg viewBox="0 0 16 16"><path fill="#eaeaea" d="M5 2l9 9l-2 2L3 4z"/><rect x="2" y="12" width="2" height="2" fill="#ffd700"/><line x1="0" y1="16" x2="2" y2="14" stroke="#8b5a2b" stroke-width="2"/></svg>`,
  
  // Cherry Blossom & Floral Items
  cherry_leaves: `<svg viewBox="0 0 16 16"><path fill="#ffb7d5" d="M0 0h16v16H0z"/><path fill="#ffccd5" d="M2 1h3v2H2zm8 8h3v3h-3z"/></svg>`,
  cherry_log: `<svg viewBox="0 0 16 16"><path fill="#4a2711" d="M0 0h16v16H0z"/><path fill="#ffd1dc" d="M4 4h8v8H4z"/></svg>`,
  red_flower: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#2e7d32" stroke-width="2" d="M8 15V7"/><path fill="#d32f2f" d="M6 3h4v4H6z"/><circle cx="8" cy="5" r="1.5" fill="#ffeb3b"/></svg>`,
  yellow_flower: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#2e7d32" stroke-width="2" d="M8 15V7"/><path fill="#fbc02d" d="M6 3h4v4H6z"/><circle cx="8" cy="5" r="1.5" fill="#f57c00"/></svg>`,
  blue_flower: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#2e7d32" stroke-width="2" d="M8 15V7"/><path fill="#1976d2" d="M6 3h4v4H6z"/><circle cx="8" cy="5" r="1.5" fill="#ffeb3b"/></svg>`,
  pink_flower: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#2e7d32" stroke-width="2" d="M8 15V7"/><path fill="#ec407a" d="M6 3h4v4H6z"/><circle cx="8" cy="5" r="1.5" fill="#ffeb3b"/></svg>`,
  torch: `<svg viewBox="0 0 16 16"><rect x="7" y="6" width="2" height="8" fill="#8b5a2b"/><rect x="6" y="2" width="4" height="4" fill="#ff7700"/><rect x="7" y="3" width="2" height="2" fill="#ffcc00"/></svg>`,
  raw_mutton: `<svg viewBox="0 0 16 16"><path fill="#f5b8a9" d="M3 4c1-2 4-2 6-1s4 3 4 5v2H5v-2l-2-4z"/><rect x="1" y="9" width="3" height="2" fill="#ffffff"/></svg>`,
  cooked_mutton: `<svg viewBox="0 0 16 16"><path fill="#8a4f3b" d="M3 4c1-2 4-2 6-1s4 3 4 5v2H5v-2l-2-4z"/><rect x="1" y="9" width="3" height="2" fill="#dddddd"/></svg>`,
  raw_beef: `<svg viewBox="0 0 16 16"><path fill="#d9544c" d="M2 3h12v7H2z"/><rect x="4" y="5" width="4" height="3" fill="#ffeedd"/></svg>`,
  cooked_beef: `<svg viewBox="0 0 16 16"><path fill="#693b32" d="M2 3h12v7H2z"/><rect x="4" y="5" width="4" height="3" fill="#ddbb99"/></svg>`,
  raw_chicken: `<svg viewBox="0 0 16 16"><path fill="#ffddcc" d="M4 6c0-2 2-4 4-4s4 2 4 4v5H4z"/><rect x="6" y="11" width="4" height="3" fill="#ffbb99"/></svg>`,
  cooked_chicken: `<svg viewBox="0 0 16 16"><path fill="#b36239" d="M4 6c0-2 2-4 4-4s4 2 4 4v5H4z"/><rect x="6" y="11" width="4" height="3" fill="#803300"/></svg>`,
  rotten_flesh: `<svg viewBox="0 0 16 16"><path fill="#6b8e23" d="M2 4h12v8H2z"/><path fill="#8b0000" d="M4 6h3v3H4z"/></svg>`,
  bone: `<svg viewBox="0 0 16 16"><rect x="3" y="6" width="10" height="4" fill="#ffffff"/><circle cx="3" cy="5" r="2" fill="#ffffff"/><circle cx="3" cy="11" r="2" fill="#ffffff"/><circle cx="13" cy="5" r="2" fill="#ffffff"/><circle cx="13" cy="11" r="2" fill="#ffffff"/></svg>`,
  arrow: `<svg viewBox="0 0 16 16"><line x1="2" y1="14" x2="11" y2="5" stroke="#8b5a2b" stroke-width="2"/><path fill="#eaeaea" d="M11 5l3-3l-1 4z"/><path fill="#999" d="M2 14l-1 1l1-2z"/></svg>`,
  string: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#eaeaea" stroke-width="1.5" d="M2 2c4 4-2 8 6 6s8-4 6 6"/></svg>`,
  tnt: `<svg viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" fill="#d32f2f"/><rect x="0" y="5" width="16" height="6" fill="#ffffff"/><text x="8" y="10" font-size="5" font-family="sans-serif" font-weight="bold" fill="#000" text-anchor="middle">TNT</text></svg>`,
  copper_wire: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" d="M1 8h14M8 1v14"/><circle cx="8" cy="8" r="3" fill="#f59e0b" stroke="#fef08a" stroke-width="1"/><circle cx="8" cy="8" r="1" fill="#ffffff"/></svg>`,
  redstone_wire: `<svg viewBox="0 0 16 16"><path fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" d="M1 8h14M8 1v14"/><circle cx="8" cy="8" r="3" fill="#f59e0b" stroke="#fef08a" stroke-width="1"/><circle cx="8" cy="8" r="1" fill="#ffffff"/></svg>`,
  lever: `<svg viewBox="0 0 16 16"><rect x="3" y="10" width="10" height="5" rx="1" fill="#475569" stroke="#1e293b" stroke-width="1"/><line x1="8" y1="11" x2="13" y2="3" stroke="#8b5a2b" stroke-width="2.5" stroke-linecap="round"/><circle cx="13" cy="3" r="2" fill="#f97316"/></svg>`,
  button: `<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="2" fill="#334155" stroke="#1e293b" stroke-width="1"/><rect x="4" y="5" width="8" height="6" rx="1" fill="#64748b" stroke="#94a3b8" stroke-width="1"/></svg>`,
  lantern: `<svg viewBox="0 0 16 16"><rect x="3" y="14" width="10" height="2" fill="#1e293b"/><rect x="3" y="5" width="10" height="2" fill="#334155"/><rect x="4" y="3" width="8" height="2" fill="#475569"/><rect x="6" y="1" width="4" height="2" fill="none" stroke="#64748b" stroke-width="1.5"/><rect x="3" y="7" width="2" height="7" fill="#1e293b"/><rect x="11" y="7" width="2" height="7" fill="#1e293b"/><rect x="5" y="7" width="6" height="7" fill="#ea580c"/><rect x="6" y="8" width="4" height="5" fill="#fde047"/><rect x="7" y="9" width="2" height="3" fill="#ffffff"/></svg>`,
  lantern_on: `<svg viewBox="0 0 16 16"><rect x="3" y="14" width="10" height="2" fill="#1e293b"/><rect x="3" y="5" width="10" height="2" fill="#334155"/><rect x="4" y="3" width="8" height="2" fill="#475569"/><rect x="6" y="1" width="4" height="2" fill="none" stroke="#64748b" stroke-width="1.5"/><rect x="3" y="7" width="2" height="7" fill="#1e293b"/><rect x="11" y="7" width="2" height="7" fill="#1e293b"/><rect x="5" y="7" width="6" height="7" fill="#ea580c"/><rect x="6" y="8" width="4" height="5" fill="#fde047"/><rect x="7" y="9" width="2" height="3" fill="#ffffff"/></svg>`,
  glow_block: `<svg viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" fill="#0d9488"/><rect x="2" y="2" width="12" height="12" fill="#f0fdfa"/><rect x="3" y="3" width="10" height="10" fill="#ffffff"/><path fill="#5eead4" d="M2 2h3v3H2zm9 0h3v3h-3zM2 11h3v3H2zm9 0h3v3h-3z"/></svg>`,
  glow_block_on: `<svg viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" fill="#0d9488"/><rect x="2" y="2" width="12" height="12" fill="#f0fdfa"/><rect x="3" y="3" width="10" height="10" fill="#ffffff"/><path fill="#5eead4" d="M2 2h3v3H2zm9 0h3v3h-3zM2 11h3v3H2zm9 0h3v3h-3z"/></svg>`,
  spawn_egg_zombie: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#17c43d"/><circle cx="6" cy="7" r="1" fill="#003300"/><circle cx="10" cy="11" r="1" fill="#003300"/></svg>`,
  spawn_egg_skeleton: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#dddddd"/><circle cx="6" cy="7" r="1" fill="#444444"/><circle cx="10" cy="11" r="1" fill="#444444"/></svg>`,
  spawn_egg_spider: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#1f1f1f"/><circle cx="6" cy="7" r="1" fill="#ee2222"/><circle cx="10" cy="11" r="1" fill="#ee2222"/></svg>`,
  spawn_egg_cow: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#5c4033"/><circle cx="6" cy="7" r="1.5" fill="#ffffff"/><circle cx="10" cy="11" r="1.5" fill="#ffffff"/></svg>`,
  spawn_egg_sheep: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#ffffff"/><circle cx="6" cy="7" r="1" fill="#e5c19e"/><circle cx="10" cy="11" r="1" fill="#e5c19e"/></svg>`,
  spawn_egg_chicken: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#ffffea"/><circle cx="6" cy="7" r="1" fill="#ffaa00"/><circle cx="10" cy="11" r="1" fill="#ff2222"/></svg>`,
  wool: `<svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="3" fill="#fafafa" stroke="#d0d0d0" stroke-width="1.5"/><circle cx="5" cy="5" r="2" fill="#eaeaea"/><circle cx="11" cy="11" r="2" fill="#eaeaea"/></svg>`,
  mystic_book: `<svg viewBox="0 0 16 16"><rect x="2" y="1" width="12" height="14" rx="2" fill="#4a154b" stroke="#ffd700" stroke-width="1.5"/><rect x="4" y="3" width="8" height="10" fill="#fff8e7"/><circle cx="8" cy="8" r="2.5" fill="#ff0055"/><path fill="#ffd700" d="M6 6h4v4H6z"/></svg>`,
  
  // Biome Block Items
  snow_grass: `<svg viewBox="0 0 16 16"><path fill="#f5f7fa" d="M1 1h14v5H1z"/><path fill="#866043" d="M1 6h14v9H1z"/><path fill="#ffffff" d="M3 5h2v3H3zm8 0h3v2h-3z"/></svg>`,
  snow_block: `<svg viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" fill="#f0f4f8"/><rect x="2" y="2" width="4" height="4" fill="#ffffff"/><rect x="10" y="10" width="4" height="4" fill="#d9e2ec"/></svg>`,
  ice: `<svg viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" fill="#a0c8f0"/><line x1="2" y1="14" x2="14" y2="2" stroke="#ffffff" stroke-width="2"/><line x1="6" y1="14" x2="14" y2="6" stroke="#ffffff" stroke-width="1"/></svg>`,
  pine_log: `<svg viewBox="0 0 16 16"><path fill="#3b2518" d="M0 0h16v16H0z"/><path fill="#9c7a59" d="M4 4h8v8H4z"/></svg>`,
  pine_leaves: `<svg viewBox="0 0 16 16"><path fill="#1a402b" d="M0 0h16v16H0z"/><path fill="#2d6a48" d="M2 1h3v2H2zm8 8h3v3h-3z"/></svg>`,
  jungle_log: `<svg viewBox="0 0 16 16"><path fill="#594127" d="M0 0h16v16H0z"/><path fill="#b58d59" d="M4 4h8v8H4z"/></svg>`,
  jungle_leaves: `<svg viewBox="0 0 16 16"><path fill="#125916" d="M0 0h16v16H0z"/><path fill="#248a2b" d="M2 1h3v2H2zm8 8h3v3h-3z"/></svg>`,
  mossy_cobblestone: `<svg viewBox="0 0 16 16"><path fill="#757575" d="M0 0h16v16H0z"/><path fill="#3a3a3a" d="M0 0h16v2H0zm0 6h16v2H0zm0 6h16v2H0z"/><path fill="#2d6a2e" d="M2 2h4v3H2zm7 7h5v3H9z"/></svg>`,

  // Slime Block, Furnitures, Painting & Bicycle
  slime_block: `<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="#69db3b" stroke="#3d9418" stroke-width="1.5"/><rect x="4" y="4" width="8" height="8" rx="1" fill="#3d9418"/><rect x="3" y="3" width="3" height="2" fill="#b2ff88"/></svg>`,
  chair: `<svg viewBox="0 0 16 16"><rect x="2" y="1" width="2" height="14" rx="0.5" fill="#8c5835"/><rect x="2" y="2" width="8" height="5" rx="1" fill="#a26b42"/><rect x="2" y="7" width="11" height="2" rx="0.5" fill="#734526"/><rect x="11" y="8" width="2" height="7" rx="0.5" fill="#8c5835"/><rect x="2" y="9" width="2" height="6" rx="0.5" fill="#5d351b"/></svg>`,
  dining_table: `<svg viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="3" rx="1" fill="#6f3e1b" stroke="#42220d" stroke-width="0.8"/><rect x="2" y="6" width="2" height="9" fill="#8a4e23"/><rect x="12" y="6" width="2" height="9" fill="#8a4e23"/><line x1="3" y1="10" x2="13" y2="10" stroke="#542d13" stroke-width="1"/></svg>`,
  table: `<svg viewBox="0 0 16 16"><rect x="1" y="3" width="14" height="3" rx="1" fill="#6f3e1b" stroke="#42220d" stroke-width="0.8"/><rect x="2" y="6" width="2" height="9" fill="#8a4e23"/><rect x="12" y="6" width="2" height="9" fill="#8a4e23"/><line x1="3" y1="10" x2="13" y2="10" stroke="#542d13" stroke-width="1"/></svg>`,
  bench: `<svg viewBox="0 0 16 16"><rect x="1" y="7" width="14" height="2" rx="0.5" fill="#8c5835"/><rect x="1" y="3" width="14" height="3" rx="0.5" fill="#a26b42"/><rect x="2" y="9" width="2" height="6" rx="0.5" fill="#334155"/><rect x="12" y="9" width="2" height="6" rx="0.5" fill="#334155"/><rect x="1" y="5" width="2" height="5" fill="#475569"/><rect x="13" y="5" width="2" height="5" fill="#475569"/></svg>`,
  painting: `<svg viewBox="0 0 16 16"><rect x="1" y="2" width="14" height="12" rx="1" fill="#582c12" stroke="#d4af37" stroke-width="1"/><rect x="3" y="4" width="10" height="8" fill="#1e293b"/><circle cx="5" cy="6" r="1.5" fill="#fde047"/><path d="M3 10l3-3 4 4 1-1 2 2H3z" fill="#10b981"/></svg>`,
  bicycle: `<svg viewBox="0 0 16 16"><circle cx="4" cy="11" r="3" fill="none" stroke="#334155" stroke-width="1.5"/><circle cx="12" cy="11" r="3" fill="none" stroke="#334155" stroke-width="1.5"/><line x1="4" y1="11" x2="8" y2="11" stroke="#06b6d4" stroke-width="1.5"/><line x1="8" y1="11" x2="6.5" y2="7" stroke="#06b6d4" stroke-width="1.5"/><line x1="4" y1="11" x2="6.5" y2="7" stroke="#06b6d4" stroke-width="1.5"/><line x1="8" y1="11" x2="11" y2="7" stroke="#06b6d4" stroke-width="1.5"/><line x1="6.5" y1="7" x2="10" y2="7" stroke="#06b6d4" stroke-width="1.5"/><line x1="12" y1="11" x2="11" y2="7" stroke="#06b6d4" stroke-width="1.5"/><line x1="11" y1="7" x2="11.5" y2="5" stroke="#94a3b8" stroke-width="1.5"/><line x1="10" y1="5" x2="13" y2="5" stroke="#0284c7" stroke-width="1.5"/><line x1="5.5" y1="6" x2="7.5" y2="6" stroke="#451a03" stroke-width="2"/></svg>`
};

export const ITEM_DEFS = {
  grass_block: { name: 'Grass Block', maxStack: 64 },
  dirt: { name: 'Dirt', maxStack: 64 },
  stone: { name: 'Stone', maxStack: 64 },
  cobblestone: { name: 'Cobblestone', maxStack: 64 },
  wood_log: { name: 'Wood Log', maxStack: 64 },
  leaves: { name: 'Leaves', maxStack: 64 },
  sand: { name: 'Sand', maxStack: 64 },
  water: { name: 'Water', maxStack: 64 },
  glass: { name: 'Glass', maxStack: 64 },
  crafting_table: { name: 'Crafting Table', maxStack: 64 },
  chest: { name: 'Chest', maxStack: 64 },
  wooden_planks: { name: 'Wooden Planks', maxStack: 64 },
  bed: { name: 'Bed', maxStack: 64 },
  
  cherry_leaves: { name: 'Cherry Leaves', maxStack: 64 },
  cherry_log: { name: 'Cherry Log', maxStack: 64 },
  red_flower: { name: 'Red Flower', maxStack: 64 },
  yellow_flower: { name: 'Yellow Flower', maxStack: 64 },
  blue_flower: { name: 'Blue Flower', maxStack: 64 },
  pink_flower: { name: 'Pink Flower', maxStack: 64 },
  
  stick: { name: 'Stick', maxStack: 64 },
  emerald: { name: 'Emerald', maxStack: 64 },
  wheat: { name: 'Wheat', maxStack: 64 },
  bread: { name: 'Bread', maxStack: 64 },
  iron_ingot: { name: 'Iron Ingot', maxStack: 64 },
  
  iron_pickaxe: { name: 'Iron Pickaxe', maxStack: 1 },
  iron_axe: { name: 'Iron Axe', maxStack: 1 },
  iron_sword: { name: 'Iron Sword', maxStack: 1 },
  torch: { name: 'Torch', maxStack: 64 },
  raw_mutton: { name: 'Raw Mutton', maxStack: 64 },
  cooked_mutton: { name: 'Cooked Mutton', maxStack: 64 },
  raw_beef: { name: 'Raw Beef', maxStack: 64 },
  cooked_beef: { name: 'Cooked Beef/Steak', maxStack: 64 },
  raw_chicken: { name: 'Raw Chicken', maxStack: 64 },
  cooked_chicken: { name: 'Cooked Chicken', maxStack: 64 },
  rotten_flesh: { name: 'Rotten Flesh', maxStack: 64 },
  bone: { name: 'Bone', maxStack: 64 },
  arrow: { name: 'Arrow', maxStack: 64 },
  string: { name: 'String', maxStack: 64 },
  tnt: { name: 'TNT', maxStack: 64 },
  copper_wire: { name: 'Copper Wire', maxStack: 64 },
  lever: { name: 'Lever', maxStack: 64 },
  button: { name: 'Button', maxStack: 64 },
  lantern: { name: 'Lantern', maxStack: 64 },
  glow_block: { name: 'Glowing Block', maxStack: 64 },
  spawn_egg_zombie: { name: 'Zombie Spawn Egg', maxStack: 64 },
  spawn_egg_skeleton: { name: 'Skeleton Spawn Egg', maxStack: 64 },
  spawn_egg_spider: { name: 'Spider Spawn Egg', maxStack: 64 },
  spawn_egg_cow: { name: 'Cow Spawn Egg', maxStack: 64 },
  spawn_egg_sheep: { name: 'Sheep Spawn Egg', maxStack: 64 },
  spawn_egg_chicken: { name: 'Chicken Spawn Egg', maxStack: 64 },
  wool: { name: 'White Wool', maxStack: 64 },
  mystic_book: { name: 'Mystic Book of Return', maxStack: 1 },
  
  snow_grass: { name: 'Snow Grass Block', maxStack: 64 },
  snow_block: { name: 'Snow Block', maxStack: 64 },
  ice: { name: 'Ice', maxStack: 64 },
  pine_log: { name: 'Pine Log', maxStack: 64 },
  pine_leaves: { name: 'Pine Leaves', maxStack: 64 },
  jungle_log: { name: 'Jungle Log', maxStack: 64 },
  jungle_leaves: { name: 'Jungle Leaves', maxStack: 64 },
  mossy_cobblestone: { name: 'Mossy Cobblestone', maxStack: 64 },
  slime_block: { name: 'Slime Block (Bouncy)', maxStack: 64 },
  chair: { name: 'Wooden Chair', maxStack: 64 },
  dining_table: { name: 'Dining Table', maxStack: 64 },
  bench: { name: 'Park Bench', maxStack: 64 },
  painting: { name: 'Painting', maxStack: 64 },
  bicycle: { name: 'Bicycle (Rideable)', maxStack: 1 }
};

export class InventoryManager {
  constructor(engine) {
    this.engine = engine;

    // Player inventory state
    this.storage = new Array(27).fill(null);
    this.hotbar = new Array(9).fill(null);
    
    // Active workstation states
    this.craft2In = new Array(4).fill(null);
    this.craft2Out = null;
    
    this.craft3In = new Array(9).fill(null);
    this.craft3Out = null;

    this.chests = new Map(); // Coordinates key 'x,y,z' -> Array(27)
    this.activeChestCoords = null; // Key pointer

    this.activeVillager = null; // Mob pointer
    this.selectedTradeIndex = 0;
    this.tradeIn1 = null;
    this.tradeIn2 = null;
    this.tradeOut = null;

    // Dragged item state (cursor tracker)
    this.cursorItem = null; // { id, count }

    // Armor slots state
    this.armor = { head: null, chest: null, legs: null, feet: null };

    if (this.engine.gameMode === 'creative') {
      this.initCreativeHotbar();
    }
    this.initInventoryUIEvents();
    this.initPlayerPreview();
  }

  // Gives player default block items in Creative mode
  initCreativeHotbar() {
    const defaultBlocks = [
      'grass_block', 'stone', 'wooden_planks', 'tnt', 'copper_wire', 'lever', 'button', 'lantern', 'glow_block'
    ];
    for (let i = 0; i < 9; i++) {
      this.hotbar[i] = { id: defaultBlocks[i], count: 64 };
    }
  }

  // Bind mouse clicks to UI grid slots (always routes to live engine.inventory instance!)
  initInventoryUIEvents() {
    window._activeInventory = this;
    if (window._inventoryEventsInitialized) return;
    window._inventoryEventsInitialized = true;

    const getInv = () => window._activeInventory;

    // Single delegated click handler for UI grid interactions
    document.getElementById('ui-screen')?.addEventListener('mousedown', (e) => {
      const inv = getInv();
      if (!inv) return;
      const slotElement = e.target.closest('.slot');
      const rightClick = e.button === 2;

      // If clicking outside slots (empty space/backdrop), throw/drop selected block into the world
      if (!slotElement) {
        if (inv.cursorItem && !e.target.closest('button, input, select, textarea, .lore-prompt-btn, .villager-tab-btn')) {
          if (rightClick) {
            inv.dropCursorItem(1);
          } else if (e.button === 0) {
            inv.dropCursorItem(inv.cursorItem.count);
          }
          inv.renderAll();
        }
        return;
      }

      const slotType = slotElement.dataset.slot;
      inv.handleSlotInteraction(slotType, slotElement, rightClick);
      inv.renderAll();
    });

    // Disable default browser context menus on right clicking slots
    document.getElementById('ui-screen')?.addEventListener('contextmenu', (e) => e.preventDefault());

    // Dragged cursor movement updates
    window.addEventListener('mousemove', (e) => {
      const inv = getInv();
      const dragDiv = document.getElementById('dragged-item');
      if (!dragDiv) return;
      if (inv && inv.cursorItem && inv.engine?.gameState === 'inventory') {
        dragDiv.classList.remove('hidden');
        dragDiv.style.left = `${e.clientX}px`;
        dragDiv.style.top = `${e.clientY}px`;
      } else {
        dragDiv.classList.add('hidden');
      }
    });

    // Hover tooltip handlers
    document.getElementById('ui-screen')?.addEventListener('mouseover', (e) => {
      const inv = getInv();
      if (!inv) return;
      const slotElement = e.target.closest('.slot');
      if (slotElement) {
        const item = inv.getSlotItem(slotElement.dataset.slot);
        if (item) {
          const tooltip = document.getElementById('tooltip');
          if (!tooltip) return;
          tooltip.textContent = ITEM_DEFS[item.id]?.name || item.id;
          tooltip.classList.remove('hidden');
          const rect = slotElement.getBoundingClientRect();
          tooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - 180, rect.left + 10))}px`;
          tooltip.style.top = `${Math.max(8, rect.top - 35)}px`;
        }
      }
    });

    document.getElementById('ui-screen')?.addEventListener('mouseout', (e) => {
      if (e.target.closest('.slot')) {
        document.getElementById('tooltip')?.classList.add('hidden');
      }
    });

    // Bind trading execute button
    const tradeExecBtn = document.getElementById('btn-trade-execute');
    if (tradeExecBtn) {
      tradeExecBtn.addEventListener('click', () => {
        getInv()?.executeActiveTrade();
      });
    }

    // Bind Villager Navigation Tabs (Talk vs Trade)
    const btnTabTalk = document.getElementById('btn-villager-tab-talk');
    const btnTabTrade = document.getElementById('btn-villager-tab-trade');
    const panelLore = document.getElementById('panel-villager-lore');
    const panelTrade = document.getElementById('panel-villager-trade');

    if (btnTabTalk && btnTabTrade && panelLore && panelTrade) {
      btnTabTalk.addEventListener('click', () => {
        btnTabTalk.classList.add('active');
        btnTabTrade.classList.remove('active');
        panelLore.classList.remove('hidden');
        panelTrade.classList.add('hidden');
        getInv()?.renderSkyrimDialogue();
      });

      btnTabTrade.addEventListener('click', () => {
        btnTabTrade.classList.add('active');
        btnTabTalk.classList.remove('active');
        panelTrade.classList.remove('hidden');
        panelLore.classList.add('hidden');
        getInv()?.renderTrades();
      });
    }

    // Bind Lore Dialogue Prompt Buttons
    const lorePrompts = document.querySelectorAll('.lore-prompt-btn');
    lorePrompts.forEach(btn => {
      btn.addEventListener('click', () => {
        const inv = getInv();
        if (!inv) return;
        lorePrompts.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (inv.activeVillager && typeof inv.activeVillager.getLoreDialogue === 'function') {
          const speechBubble = document.getElementById('villager-speech-bubble');
          if (speechBubble) {
            speechBubble.style.opacity = '0.4';
            setTimeout(() => {
              if (inv.activeVillager) {
                speechBubble.textContent = inv.activeVillager.getLoreDialogue(btn.dataset.topic);
              }
              speechBubble.style.opacity = '1';
            }, 100);
          }
        }
      });
    });
  }

  // Initialize polished 3D character preview for Zuzu
  initPlayerPreview() {
    const canvas = document.getElementById('player-preview-canvas');
    const container = document.getElementById('player-preview-container');
    if (!canvas || !container) return;

    // 1. Three.js Scene & Camera setup
    this.previewScene = new THREE.Scene();
    
    const aspect = (canvas.clientWidth || 220) / (canvas.clientHeight || 240);
    this.previewCamera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);
    this.previewCamera.position.set(0, 0.0, 3.4);
    this.previewCamera.lookAt(0, 0.0, 0);

    // 2. Reuse existing WebGLRenderer if present so loading worlds never leaks WebGL contexts!
    if (window._sharedPreviewRenderer) {
      this.previewRenderer = window._sharedPreviewRenderer;
    } else {
      this.previewRenderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.previewRenderer.setSize(canvas.clientWidth || 220, canvas.clientHeight || 240, false);
      this.previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.previewRenderer.shadowMap.enabled = true;
      this.previewRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.previewRenderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.previewRenderer.toneMappingExposure = 1.0;
      this.previewRenderer.outputEncoding = THREE.sRGBEncoding;
      window._sharedPreviewRenderer = this.previewRenderer;
    }

    // 3. Balanced Studio Lighting (prevents washed-out highlights, keeps rich colors)
    const ambLight = new THREE.AmbientLight(0xffffff, 0.55);
    this.previewScene.add(ambLight);

    // Warm key light
    const keyLight = new THREE.DirectionalLight(0xfffaed, 0.85);
    keyLight.position.set(2.0, 2.5, 3.0);
    keyLight.castShadow = true;
    this.previewScene.add(keyLight);

    // Cool fill light
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
    fillLight.position.set(-2.0, 1.2, 2.2);
    this.previewScene.add(fillLight);

    // Warm rim light
    const rimLight = new THREE.DirectionalLight(0xfef08a, 0.55);
    rimLight.position.set(0, 2.2, -2.5);
    this.previewScene.add(rimLight);

    // 4. Instantiate Zuzu 3D Model centered to show full body from hair to sneakers
    this.zuzuPreviewModel = new ZuzuCharacterModel({
      isInventoryPreview: true,
      scale: 0.95
    });
    this.zuzuPreviewModel.mesh.position.set(0, -0.90, 0);
    this.previewScene.add(this.zuzuPreviewModel.mesh);

    // 5. Interactive Drag to Rotate (with inertia and mouse look)
    this.previewRotation = {
      isDragging: false,
      startX: 0,
      currentYaw: 0.35, // Three-quarter hero pose
      targetYaw: 0.35,
      autoRotateSpeed: 0.003
    };

    container.addEventListener('mousedown', (e) => {
      this.previewRotation.isDragging = true;
      this.previewRotation.startX = e.clientX;
    });

    window.addEventListener('mousemove', (e) => {
      if (this.previewRotation.isDragging) {
        const deltaX = e.clientX - this.previewRotation.startX;
        this.previewRotation.targetYaw += deltaX * 0.015;
        this.previewRotation.startX = e.clientX;
      }
    });

    window.addEventListener('mouseup', () => {
      this.previewRotation.isDragging = false;
    });

    // Touch support for dragging preview
    container.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        this.previewRotation.isDragging = true;
        this.previewRotation.startX = e.touches[0].clientX;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (this.previewRotation.isDragging && e.touches.length > 0) {
        const deltaX = e.touches[0].clientX - this.previewRotation.startX;
        this.previewRotation.targetYaw += deltaX * 0.015;
        this.previewRotation.startX = e.touches[0].clientX;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      this.previewRotation.isDragging = false;
    });

    // Start preview loop
    this.startPreviewLoop();
  }

  // Animation & Rendering loop for Zuzu Preview (cleanly stops when replaced)
  startPreviewLoop() {
    if (this._previewLoopRunning) return;
    this._previewLoopRunning = true;
    this._previewRafId = null;

    let lastTime = performance.now();

    const loop = (time) => {
      if (!this._previewLoopRunning) return;
      this._previewRafId = requestAnimationFrame(loop);

      // Only process when inventory panel is open
      const inventoryScreen = document.getElementById('screen-inventory');
      if (!inventoryScreen || inventoryScreen.classList.contains('hidden') || this.engine.gameState !== 'inventory') {
        lastTime = time;
        return;
      }

      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Handle gentle auto-rotation and interactive drag damping
      if (!this.previewRotation.isDragging) {
        this.previewRotation.targetYaw += this.previewRotation.autoRotateSpeed;
      }
      this.previewRotation.currentYaw += (this.previewRotation.targetYaw - this.previewRotation.currentYaw) * 0.15;
      
      if (this.zuzuPreviewModel) {
        this.zuzuPreviewModel.mesh.rotation.y = this.previewRotation.currentYaw;
        this.zuzuPreviewModel.update(delta, time / 1000, 0, false, false, false);
      }

      // Dynamic Canvas Size Match
      const canvas = document.getElementById('player-preview-canvas');
      if (canvas && (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight)) {
        if (canvas.clientWidth > 0 && canvas.clientHeight > 0) {
          this.previewRenderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
          this.previewCamera.aspect = canvas.clientWidth / canvas.clientHeight;
          this.previewCamera.updateProjectionMatrix();
        }
      }

      if (this.previewRenderer && this.previewScene && this.previewCamera) {
        this.previewRenderer.render(this.previewScene, this.previewCamera);
      }
    };

    this._previewRafId = requestAnimationFrame(loop);
  }

  returnCursorItem() {
    if (!this.cursorItem) return;
    const leftover = this.addItem(this.cursorItem.id, this.cursorItem.count);
    if (leftover > 0) {
      this.dropCursorItem(leftover);
    } else {
      this.cursorItem = null;
    }
    const dragDiv = document.getElementById('dragged-item');
    if (dragDiv) dragDiv.classList.add('hidden');
    const tooltip = document.getElementById('tooltip');
    if (tooltip) tooltip.classList.add('hidden');
  }

  cleanup() {
    this._previewLoopRunning = false;
    if (this._previewRafId !== null) {
      cancelAnimationFrame(this._previewRafId);
      this._previewRafId = null;
    }
    const dragDiv = document.getElementById('dragged-item');
    if (dragDiv) dragDiv.classList.add('hidden');
    const tooltip = document.getElementById('tooltip');
    if (tooltip) tooltip.classList.add('hidden');
  }

  // Add item to inventory (returns remaining count)
  addItem(itemId, count) {
    const maxStack = ITEM_DEFS[itemId]?.maxStack || 64;

    // 1. Try to stack in hotbar
    for (let i = 0; i < 9; i++) {
      if (this.hotbar[i] && this.hotbar[i].id === itemId && this.hotbar[i].count < maxStack) {
        const space = maxStack - this.hotbar[i].count;
        const add = Math.min(space, count);
        this.hotbar[i].count += add;
        count -= add;
        if (count <= 0) { this.renderAll(); return 0; }
      }
    }

    // 2. Try to stack in main storage
    for (let i = 0; i < 27; i++) {
      if (this.storage[i] && this.storage[i].id === itemId && this.storage[i].count < maxStack) {
        const space = maxStack - this.storage[i].count;
        const add = Math.min(space, count);
        this.storage[i].count += add;
        count -= add;
        if (count <= 0) { this.renderAll(); return 0; }
      }
    }

    // 3. Try to place in empty hotbar slot
    for (let i = 0; i < 9; i++) {
      if (!this.hotbar[i]) {
        const add = Math.min(maxStack, count);
        this.hotbar[i] = { id: itemId, count: add };
        count -= add;
        if (count <= 0) { this.renderAll(); return 0; }
      }
    }

    // 4. Try to place in empty storage slot
    for (let i = 0; i < 27; i++) {
      if (!this.storage[i]) {
        const add = Math.min(maxStack, count);
        this.storage[i] = { id: itemId, count: add };
        count -= add;
        if (count <= 0) { this.renderAll(); return 0; }
      }
    }

    this.renderAll();
    return count;
  }

  removeHotbarItem(index, count) {
    if (this.hotbar[index]) {
      this.hotbar[index].count -= count;
      if (this.hotbar[index].count <= 0) {
        this.hotbar[index] = null;
      }
      this.renderAll();
    }
  }

  // Drops items from cursor into the 3D world (Minecraft-style outside-inventory throwing)
  dropCursorItem(amount = 1) {
    if (!this.cursorItem) return;
    const toDrop = Math.min(amount, this.cursorItem.count);
    if (toDrop <= 0) return;

    if (this.engine.player) {
      const lookDir = new THREE.Vector3();
      this.engine.camera.getWorldDirection(lookDir);
      const dropX = this.engine.player.position.x + lookDir.x * 1.3;
      const dropY = this.engine.player.position.y + 1.2;
      const dropZ = this.engine.player.position.z + lookDir.z * 1.3;

      for (let i = 0; i < toDrop; i++) {
        this.engine.spawnItemDrop(dropX, dropY, dropZ, this.cursorItem.id, 1.2, lookDir);
      }
      if (this.engine.sounds) this.engine.sounds.playStep?.('grass');
    }

    this.cursorItem.count -= toDrop;
    if (this.cursorItem.count <= 0) {
      this.cursorItem = null;
    }
  }

  // Click handler to swap items or split stacks
  handleSlotInteraction(slotType, slotElement, rightClick) {
    // 1. Creative Palette Slots (infinite items picker)
    if (slotType.startsWith('creative-tile-')) {
      const itemId = slotType.replace('creative-tile-', '');
      if (rightClick) {
        this.cursorItem = null;
      } else {
        this.cursorItem = { id: itemId, count: ITEM_DEFS[itemId]?.maxStack || 64 };
      }
      return;
    }

    // Determine target item reference based on slotType
    let slotRef = this.getSlotRef(slotType);
    if (!slotRef) return;

    const currentItem = slotRef.container[slotRef.index];

    // 2. Special Out Slots (Crafting output, Trading output)
    if (slotType === 'craft2-out' || slotType === 'craft3-out') {
      if (currentItem && !rightClick) {
        // Collect crafted item to cursor if empty, or matching stack
        if (!this.cursorItem) {
          this.cursorItem = { ...currentItem };
          slotRef.container[slotRef.index] = null;
          this.consumeCraftingIngredients(slotType === 'craft2-out' ? 2 : 3);
        } else if (this.cursorItem.id === currentItem.id && this.cursorItem.count + currentItem.count <= (ITEM_DEFS[currentItem.id]?.maxStack || 64)) {
          this.cursorItem.count += currentItem.count;
          slotRef.container[slotRef.index] = null;
          this.consumeCraftingIngredients(slotType === 'craft2-out' ? 2 : 3);
        }
      }
      return;
    }

    if (slotType === 'trade-out') {
      if (currentItem && !rightClick && !this.cursorItem) {
        // Collect trade
        this.cursorItem = { ...currentItem };
        slotRef.container[slotRef.index] = null;
        
        // Consume visual inputs
        if (this.tradeIn1) this.tradeIn1 = null;
        if (this.tradeIn2) this.tradeIn2 = null;
      }
      return;
    }

    // 3. Normal slots (swap/place/split)
    if (!this.cursorItem) {
      // Pick up item from slot
      if (currentItem) {
        if (rightClick && currentItem.count > 1) {
          // Right click split half
          const half = Math.floor(currentItem.count / 2);
          this.cursorItem = { id: currentItem.id, count: currentItem.count - half };
          currentItem.count = half;
        } else {
          // Left click pick up all
          this.cursorItem = currentItem;
          slotRef.container[slotRef.index] = null;
        }
      }
    } else {
      // Place item down
      if (!currentItem) {
        if (rightClick) {
          // Drop 1
          slotRef.container[slotRef.index] = { id: this.cursorItem.id, count: 1 };
          this.cursorItem.count--;
          if (this.cursorItem.count <= 0) this.cursorItem = null;
        } else {
          // Place all
          slotRef.container[slotRef.index] = this.cursorItem;
          this.cursorItem = null;
        }
      } else if (currentItem.id === this.cursorItem.id) {
        const maxStack = ITEM_DEFS[currentItem.id]?.maxStack || 64;
        if (rightClick) {
          // Place 1 if fits
          if (currentItem.count < maxStack) {
            currentItem.count++;
            this.cursorItem.count--;
            if (this.cursorItem.count <= 0) this.cursorItem = null;
          }
        } else {
          // Stack them
          const space = maxStack - currentItem.count;
          const add = Math.min(space, this.cursorItem.count);
          currentItem.count += add;
          this.cursorItem.count -= add;
          if (this.cursorItem.count <= 0) this.cursorItem = null;
        }
      } else {
        // Swap slots (only if left click)
        if (!rightClick) {
          const temp = currentItem;
          slotRef.container[slotRef.index] = this.cursorItem;
          this.cursorItem = temp;
        }
      }
    }

    // Trigger crafting recalculations
    if (slotType.startsWith('craft2-in-')) this.checkCrafting2();
    if (slotType.startsWith('craft3-in-')) this.checkCrafting3();
  }

  // Resolves slot coordinates maps
  getSlotRef(slotType) {
    if (slotType.startsWith('storage-')) {
      const idx = parseInt(slotType.replace('storage-', ''));
      return { container: this.storage, index: idx };
    }
    if (slotType.startsWith('hotbar-')) {
      const idx = parseInt(slotType.replace('hotbar-', ''));
      return { container: this.hotbar, index: idx };
    }
    if (slotType.startsWith('craft2-in-')) {
      const idx = parseInt(slotType.replace('craft2-in-', ''));
      return { container: this.craft2In, index: idx };
    }
    if (slotType === 'craft2-out') {
      return { container: this, index: 'craft2Out' };
    }
    if (slotType.startsWith('craft3-in-')) {
      const idx = parseInt(slotType.replace('craft3-in-', ''));
      return { container: this.craft3In, index: idx };
    }
    if (slotType === 'craft3-out') {
      return { container: this, index: 'craft3Out' };
    }
    if (slotType.startsWith('chest-tile-')) {
      const idx = parseInt(slotType.replace('chest-tile-', ''));
      const chestItems = this.chests.get(this.activeChestCoords);
      if (chestItems) return { container: chestItems, index: idx };
    }
    if (slotType === 'trade-in-1') {
      return { container: this, index: 'tradeIn1' };
    }
    if (slotType === 'trade-in-2') {
      return { container: this, index: 'tradeIn2' };
    }
    if (slotType === 'trade-out') {
      return { container: this, index: 'tradeOut' };
    }
    if (slotType.startsWith('armor-')) {
      const part = slotType.replace('armor-', '');
      return { container: this.armor, index: part };
    }
    return null;
  }

  getSlotItem(slotType) {
    const ref = this.getSlotRef(slotType);
    if (!ref) {
      if (slotType.startsWith('creative-tile-')) {
        return { id: slotType.replace('creative-tile-', ''), count: 1 };
      }
      return null;
    }
    return ref.container[ref.index];
  }

  // 2x2 Crafting Grid Checks
  checkCrafting2() {
    const grid = this.craft2In;
    let result = null;
    const items = grid.map(i => i?.id || null);
    const nonNullItems = items.filter(i => i !== null);
    const nonNullCount = nonNullItems.length;

    // 1. Wood log -> Planks
    const woodIdx = items.findIndex(id => id === 'wood_log' || id === 'cherry_log');
    if (woodIdx !== -1 && nonNullCount === 1) {
      result = { id: 'wooden_planks', count: 4 };
    }
    
    // 2. Vertical planks -> Sticks
    if (!result) {
      if ((items[0] === 'wooden_planks' && items[2] === 'wooden_planks' && items[1] === null && items[3] === null) ||
          (items[1] === 'wooden_planks' && items[3] === 'wooden_planks' && items[0] === null && items[2] === null)) {
        result = { id: 'stick', count: 4 };
      }
    }

    // 3. 2x2 planks -> Crafting table
    if (!result) {
      if (items.every(i => i === 'wooden_planks')) {
        result = { id: 'crafting_table', count: 1 };
      }
    }

    // 4. Torch: stick bottom, wood log/planks top
    if (!result) {
      if ((items[0] === 'wood_log' && items[2] === 'stick' && items[1] === null && items[3] === null) ||
          (items[1] === 'wood_log' && items[3] === 'stick' && items[0] === null && items[2] === null) ||
          (items[0] === 'wooden_planks' && items[2] === 'stick' && items[1] === null && items[3] === null) ||
          (items[1] === 'wooden_planks' && items[3] === 'stick' && items[0] === null && items[2] === null)) {
        result = { id: 'torch', count: 4 };
      }
    }

    // 6. Copper Wire / Button / Lever 2x2 recipes
    if (!result) {
      if (nonNullCount === 1) {
        if (nonNullItems[0] === 'wooden_planks' || nonNullItems[0] === 'stone') result = { id: 'button', count: 1 };
        else if (nonNullItems[0] === 'iron_ingot' || nonNullItems[0] === 'cobblestone') result = { id: 'copper_wire', count: 4 };
      } else if (nonNullCount === 2) {
        if ((items[0] === 'stick' && items[2] === 'cobblestone') ||
            (items[1] === 'stick' && items[3] === 'cobblestone') ||
            (items[0] === 'stick' && items[2] === 'stone') ||
            (items[1] === 'stick' && items[3] === 'stone')) {
          result = { id: 'lever', count: 1 };
        }
      }
    }

    // 7. Slime Block 2x2: 4 leaves or 4 rotten_flesh
    if (!result && nonNullCount === 4) {
      if (items.every(i => i && (i.includes('leaves') || i === 'rotten_flesh'))) {
        result = { id: 'slime_block', count: 1 };
      }
    }

    // 8. Chair 2x2: 2 wooden_planks + 2 sticks
    if (!result && nonNullCount === 4) {
      const plankCount = items.filter(i => i === 'wooden_planks').length;
      const stickCount = items.filter(i => i === 'stick').length;
      if (plankCount === 2 && stickCount === 2) {
        result = { id: 'chair', count: 2 };
      }
    }

    // 9. Dining Table 2x2: 2 wooden_planks on top, 2 sticks on bottom
    if (!result && nonNullCount === 4) {
      if (items[0] === 'wooden_planks' && items[1] === 'wooden_planks' &&
          (items[2] === 'stick' || items[2] === 'wooden_planks') &&
          (items[3] === 'stick' || items[3] === 'wooden_planks')) {
        result = { id: 'dining_table', count: 1 };
      }
    }

    // 10. Painting 2x2: 3 sticks + 1 wool
    if (!result && nonNullCount === 4) {
      const stickCount = items.filter(i => i === 'stick').length;
      const woolCount = items.filter(i => i === 'wool').length;
      if (stickCount === 3 && woolCount === 1) {
        result = { id: 'painting', count: 1 };
      }
    }

    this.craft2Out = result;
  }

  // 3x3 Crafting Table Check
  checkCrafting3() {
    const grid = this.craft3In;
    let result = null;
    const items = grid.map(i => i?.id || null);
    const nonNullItems = items.filter(i => i !== null);
    const nonNullCount = nonNullItems.length;

    // 1. Wood log -> Planks
    const woodCount = items.filter(i => i === 'wood_log' || i === 'cherry_log').length;
    if (woodCount === 1 && nonNullCount === 1) {
      result = { id: 'wooden_planks', count: 4 };
    }

    // 2. 8 planks ring -> Chest
    if (!result && items[4] === null && items.every((i, idx) => idx === 4 || i === 'wooden_planks')) {
      result = { id: 'chest', count: 1 };
    }

    // 3. Sticks: planks vertical
    if (!result && nonNullCount === 2) {
      if ((items[0] === 'wooden_planks' && items[3] === 'wooden_planks') ||
          (items[1] === 'wooden_planks' && items[4] === 'wooden_planks') ||
          (items[2] === 'wooden_planks' && items[5] === 'wooden_planks') ||
          (items[3] === 'wooden_planks' && items[6] === 'wooden_planks') ||
          (items[4] === 'wooden_planks' && items[7] === 'wooden_planks') ||
          (items[5] === 'wooden_planks' && items[8] === 'wooden_planks')) {
        result = { id: 'stick', count: 4 };
      }
    }

    // 4. Bread: 3 wheat horizontal
    if (!result) {
      if ((items[0] === 'wheat' && items[1] === 'wheat' && items[2] === 'wheat' && nonNullCount === 3) ||
          (items[3] === 'wheat' && items[4] === 'wheat' && items[5] === 'wheat' && nonNullCount === 3) ||
          (items[6] === 'wheat' && items[7] === 'wheat' && items[8] === 'wheat' && nonNullCount === 3)) {
        result = { id: 'bread', count: 1 };
      }
    }

    // 4b. Bed: 3 wool horizontal + 3 wooden_planks directly below
    if (!result && nonNullCount === 6) {
      if ((items[0] === 'wool' && items[1] === 'wool' && items[2] === 'wool' &&
           items[3] === 'wooden_planks' && items[4] === 'wooden_planks' && items[5] === 'wooden_planks') ||
          (items[3] === 'wool' && items[4] === 'wool' && items[5] === 'wool' &&
           items[6] === 'wooden_planks' && items[7] === 'wooden_planks' && items[8] === 'wooden_planks')) {
        result = { id: 'bed', count: 1 };
      }
    }

    // 5. Iron Pickaxe: 3 iron horizontal + 2 sticks vertical
    if (!result) {
      if (items[0] === 'iron_ingot' && items[1] === 'iron_ingot' && items[2] === 'iron_ingot' &&
          items[4] === 'stick' && items[7] === 'stick' && nonNullCount === 5) {
        result = { id: 'iron_pickaxe', count: 1 };
      }
    }

    // 6. Iron Axe: 3 iron + 2 sticks vertical
    if (!result) {
      if (items[0] === 'iron_ingot' && items[1] === 'iron_ingot' &&
          items[3] === 'iron_ingot' && items[4] === 'stick' && items[7] === 'stick' && nonNullCount === 5) {
        result = { id: 'iron_axe', count: 1 };
      }
    }

    // 7. Iron Sword: 2 iron vertically + 1 stick bottom
    if (!result) {
      if (items[1] === 'iron_ingot' && items[4] === 'iron_ingot' && items[7] === 'stick' && nonNullCount === 3) {
        result = { id: 'iron_sword', count: 1 };
      }
    }

    // 8. Torch: stick bottom, log/planks center
    if (!result && nonNullCount === 2) {
      if ((items[1] === 'wood_log' && items[4] === 'stick') ||
          (items[4] === 'wood_log' && items[7] === 'stick') ||
          (items[1] === 'wooden_planks' && items[4] === 'stick') ||
          (items[4] === 'wooden_planks' && items[7] === 'stick')) {
        result = { id: 'torch', count: 4 };
      }
    }

    // 9. TNT Recipe: 4 Sand + 5 Gunpowder/Rotten Flesh/Bone
    if (!result) {
      const sandCount = items.filter(i => i === 'sand').length;
      if (sandCount >= 4 && nonNullCount >= 5) {
        result = { id: 'tnt', count: 1 };
      }
    }

    // 10. Lever / Button / Copper Wire 3x3 Fallbacks
    if (!result) {
      if (nonNullCount === 1) {
        if (nonNullItems[0] === 'wooden_planks' || nonNullItems[0] === 'stone') result = { id: 'button', count: 1 };
        else if (nonNullItems[0] === 'iron_ingot' || nonNullItems[0] === 'cobblestone') result = { id: 'copper_wire', count: 4 };
      } else if (nonNullCount === 2) {
        if ((items[1] === 'stick' && items[4] === 'cobblestone') ||
            (items[4] === 'stick' && items[7] === 'cobblestone') ||
            (items[1] === 'stick' && items[4] === 'stone') ||
            (items[4] === 'stick' && items[7] === 'stone')) {
          result = { id: 'lever', count: 1 };
        }
      }
    }

    // 11. Slime Block 3x3: 4 or 9 leaves or rotten flesh
    if (!result) {
      const slimeMatCount = items.filter(i => i && (i.includes('leaves') || i === 'rotten_flesh')).length;
      if (slimeMatCount >= 4 && slimeMatCount === nonNullCount) {
        result = { id: 'slime_block', count: 1 };
      }
    }

    // 12. Chair 3x3: 3 wooden_planks + 2 sticks in chair formation
    if (!result) {
      const plankCount = items.filter(i => i === 'wooden_planks').length;
      const stickCount = items.filter(i => i === 'stick').length;
      if (plankCount >= 3 && stickCount >= 2 && (plankCount + stickCount === nonNullCount)) {
        result = { id: 'chair', count: 2 };
      }
    }

    // 13. Dining Table 3x3: 3 planks along a row + 2 or 4 sticks/planks underneath
    if (!result) {
      const plankCount = items.filter(i => i === 'wooden_planks').length;
      const stickCount = items.filter(i => i === 'stick').length;
      if ((items[0] === 'wooden_planks' && items[1] === 'wooden_planks' && items[2] === 'wooden_planks' && nonNullCount >= 5) ||
          (plankCount >= 3 && (stickCount >= 2 || plankCount >= 5))) {
        result = { id: 'dining_table', count: 1 };
      }
    }

    // 14. Painting 3x3: 8 sticks surrounding 1 wool in center (Classic Minecraft recipe)
    if (!result) {
      if (items[4] === 'wool' && items.every((id, idx) => idx === 4 || id === 'stick')) {
        result = { id: 'painting', count: 1 };
      } else {
        const stickCount = items.filter(i => i === 'stick').length;
        const woolCount = items.filter(i => i === 'wool').length;
        if (stickCount >= 4 && woolCount >= 1 && (stickCount + woolCount === nonNullCount)) {
          result = { id: 'painting', count: 1 };
        }
      }
    }

    // 15. Park Bench 3x3: 3 planks along row + 2 iron ingots / cobblestone / sticks as legs
    if (!result) {
      const plankCount = items.filter(i => i === 'wooden_planks').length;
      const legCount = items.filter(i => i === 'stick' || i === 'iron_ingot' || i === 'cobblestone').length;
      if (plankCount >= 3 && legCount >= 2 && (plankCount + legCount === nonNullCount)) {
        result = { id: 'bench', count: 1 };
      }
    }

    // 16. Bicycle 3x3: 2 iron ingots (gears/wheels) + 3 sticks (frame/fork/bars) + 1 wool/planks (saddle)
    if (!result) {
      const ironCount = items.filter(i => i === 'iron_ingot').length;
      const stickCount = items.filter(i => i === 'stick').length;
      const seatCount = items.filter(i => i === 'wool' || i === 'wooden_planks' || i === 'leather').length;
      if (ironCount >= 2 && stickCount >= 2 && (ironCount + stickCount + seatCount === nonNullCount)) {
        result = { id: 'bicycle', count: 1 };
      }
    }

    this.craft3Out = result;
  }

  consumeCraftingIngredients(gridSize) {
    const grid = gridSize === 2 ? this.craft2In : this.craft3In;
    for (let i = 0; i < grid.length; i++) {
      if (grid[i]) {
        grid[i].count--;
        if (grid[i].count <= 0) grid[i] = null;
      }
    }
    if (gridSize === 2) this.checkCrafting2();
    else this.checkCrafting3();
  }

  // Village Trading Logics
  renderTrades() {
    const tradeListDiv = document.getElementById('trade-list');
    if (tradeListDiv) tradeListDiv.innerHTML = '';
    
    if (!this.activeVillager) return;

    // Populate Villager Identity Header & Initial Dialogue
    const v = this.activeVillager;
    const nameLabel = document.getElementById('villager-name-label');
    const traitBadge = document.getElementById('villager-trait-badge');
    const titleLabel = document.getElementById('villager-title-label');
    const avatarEl = document.querySelector('.villager-avatar');
    const speechEl = document.getElementById('villager-speech-bubble');
    const compBadge = document.getElementById('villager-companion-badge');
    const trustScoreLabel = document.getElementById('villager-trust-score-label');
    const trustProgressFill = document.getElementById('villager-trust-progress-fill');

    if (nameLabel && v.name) nameLabel.textContent = v.name;
    if (traitBadge && v.trait) {
      traitBadge.textContent = v.age === 'child' ? '🧒 Child' : v.trait;
    }
    if (titleLabel && v.profession) titleLabel.textContent = v.profession;
    if (avatarEl && v.avatar) avatarEl.textContent = v.avatar;

    const activityPill = document.getElementById('villager-activity-pill');
    if (activityPill) {
      activityPill.textContent = v.activityLabel || 'Town Duties';
    }
    const familyPill = document.getElementById('villager-family-pill');
    if (familyPill) {
      if (v.familyMembers && v.familyMembers.length > 0) {
        const kin = v.familyMembers.map(m => m.name.split(' ')[0]).join(' & ');
        familyPill.textContent = `🏡 House ${v.surname || ''} • Family: ${kin}`;
      } else {
        familyPill.textContent = `🏡 Vivefall Resident`;
      }
    }

    // Companion status badge
    if (compBadge) {
      if (v.isCompanion) {
        compBadge.classList.remove('hidden');
        compBadge.textContent = v.companionOrder === 'wait' ? '🛡️ Guarding' : '👑 Following';
      } else {
        compBadge.classList.add('hidden');
      }
    }

    // Trust meter update
    if (v.getTrustTier) {
      const tier = v.getTrustTier();
      if (trustScoreLabel) {
        trustScoreLabel.textContent = `${v.trust} / 100 • ${tier.title}`;
        trustScoreLabel.style.color = tier.color;
      }
      if (trustProgressFill) {
        trustProgressFill.style.width = `${v.trust}%`;
        trustProgressFill.style.backgroundColor = tier.color;
      }
    }

    // Initial Greeting
    if (speechEl && v.getSkyrimDialogue && (!speechEl.textContent || speechEl.dataset.villagerId !== String(v.name))) {
      const greet = v.getSkyrimDialogue('greet');
      speechEl.textContent = typeof greet === 'string' ? greet : greet.response;
      speechEl.dataset.villagerId = String(v.name);
    }

    // Render Skyrim-Style Dialogue Choices
    this.renderSkyrimDialogue();

    if (!tradeListDiv) return;

    this.activeVillager.trades.forEach((trade, idx) => {
      const row = document.createElement('div');
      row.className = `trade-offer-row ${idx === this.selectedTradeIndex ? 'selected' : ''}`;
      row.dataset.tradeIdx = idx;

      // Inputs
      const iconIn1 = ITEM_SVGS[trade.input1.id];
      const iconOut = ITEM_SVGS[trade.output.id];

      row.innerHTML = `
        <div class="trade-visual">
          <div class="item-icon" style="width:24px;height:24px">${iconIn1}</div>
          <span style="font-size:16px;margin-right:8px">${trade.input1.count}</span>
          <span style="font-size:18px">&rarr;</span>
          <div class="item-icon" style="width:24px;height:24px">${iconOut}</div>
          <span style="font-size:16px">${trade.output.count}</span>
        </div>
      `;
      
      row.addEventListener('click', () => {
        this.selectedTradeIndex = idx;
        this.renderTrades();
        this.setupActiveTradeVisuals();
      });

      tradeListDiv.appendChild(row);
    });

    this.setupActiveTradeVisuals();
  }

  setupActiveTradeVisuals() {
    if (!this.activeVillager) return;
    const trade = this.activeVillager.trades[this.selectedTradeIndex];

    // Try auto-populate inputs from player inventory
    this.tradeIn1 = null;
    this.tradeOut = null;

    // Check if player has the items in their inventory (counts)
    let totalIn1 = 0;
    this.storage.forEach(i => { if (i && i.id === trade.input1.id) totalIn1 += i.count; });
    this.hotbar.forEach(i => { if (i && i.id === trade.input1.id) totalIn1 += i.count; });

    const executeBtn = document.getElementById('btn-trade-execute');
    
    if (totalIn1 >= trade.input1.count) {
      this.tradeIn1 = { id: trade.input1.id, count: trade.input1.count };
      this.tradeOut = { id: trade.output.id, count: trade.output.count };
      executeBtn.classList.remove('disabled');
    } else {
      executeBtn.classList.add('disabled');
    }
  }

  executeActiveTrade() {
    if (!this.activeVillager) return;
    const trade = this.activeVillager.trades[this.selectedTradeIndex];

    // Subtract materials from player inventory
    let remainingToSubtract = trade.input1.count;
    
    // Subtract from storage first
    for (let i = 0; i < 27; i++) {
      if (this.storage[i] && this.storage[i].id === trade.input1.id) {
        const take = Math.min(this.storage[i].count, remainingToSubtract);
        this.storage[i].count -= take;
        remainingToSubtract -= take;
        if (this.storage[i].count <= 0) this.storage[i] = null;
        if (remainingToSubtract <= 0) break;
      }
    }

    // Subtract from hotbar
    if (remainingToSubtract > 0) {
      for (let i = 0; i < 9; i++) {
        if (this.hotbar[i] && this.hotbar[i].id === trade.input1.id) {
          const take = Math.min(this.hotbar[i].count, remainingToSubtract);
          this.hotbar[i].count -= take;
          remainingToSubtract -= take;
          if (this.hotbar[i].count <= 0) this.hotbar[i] = null;
          if (remainingToSubtract <= 0) break;
        }
      }
    }

    // Give output to player! (Add directly to inventory)
    this.addItem(trade.output.id, trade.output.count);
    this.engine.unlockAchievement('trade');

    // A fair trade increases trust with the villager! (+5 Trust)
    if (this.activeVillager && typeof this.activeVillager.changeTrust === 'function') {
      this.activeVillager.changeTrust(5, "Fair trading");
    }

    // Refresh visuals
    this.renderAll();
    this.renderTrades();
  }

  getItemCount(itemId) {
    let count = 0;
    const checkItem = (item) => {
      if (!item) return;
      if (itemId === 'flower') {
        if (item.id === 'dandelion' || item.id === 'poppy' || item.id === 'flower' || item.id === 'rose') {
          count += item.count;
        }
      } else if (item.id === itemId) {
        count += item.count;
      }
    };
    this.storage.forEach(checkItem);
    this.hotbar.forEach(checkItem);
    return count;
  }

  consumeItem(itemId, amount = 1) {
    let remaining = amount;
    const processSlot = (slots, idx) => {
      const item = slots[idx];
      if (!item || remaining <= 0) return;
      let matches = false;
      if (itemId === 'flower') {
        matches = (item.id === 'dandelion' || item.id === 'poppy' || item.id === 'flower' || item.id === 'rose');
      } else {
        matches = (item.id === itemId);
      }
      if (matches) {
        const take = Math.min(item.count, remaining);
        item.count -= take;
        remaining -= take;
        if (item.count <= 0) slots[idx] = null;
      }
    };

    for (let i = 0; i < this.hotbar.length; i++) processSlot(this.hotbar, i);
    for (let i = 0; i < this.storage.length; i++) processSlot(this.storage, i);
    this.renderInventory();
    this.renderHotbar();
    return remaining <= 0;
  }

  renderSkyrimDialogue() {
    const container = document.getElementById('skyrim-dialogue-topics');
    if (!container) return;
    container.innerHTML = '';

    const v = this.activeVillager;
    if (!v) return;

    const achievements = this.engine.achievements || {};
    const breadCount = this.getItemCount('bread');
    const flowerCount = this.getItemCount('flower');
    const emeraldCount = this.getItemCount('emerald');
    const appleCount = this.getItemCount('apple');
    const hasDiamonds = this.getItemCount('diamond') > 0 || achievements['mine_diamond'];
    const hasIron = this.getItemCount('iron_sword') > 0 || this.getItemCount('iron_ingot') > 0 || achievements['smelt_iron'];

    const categories = [];

    // Category 1: Introductions & Inquiries
    const introOptions = [
      {
        id: 'who_is_zuzu',
        text: '🗣️ "I am Zuzu. I awoke in this realm and mean your folk no harm."',
        tag: !v.discussedTopics.has('who_is_zuzu') ? '+10 Trust' : 'Discussed',
        enabled: true
      },
      {
        id: 'about_villager',
        text: `🔍 "Tell me about your trade and duties as ${v.profession.split('•')[0].trim()}."`,
        tag: !v.discussedTopics.has('about_villager') ? '+6 Trust' : 'Discussed',
        enabled: true
      },
      {
        id: 'why_fear_night',
        text: '🌙 "Why do the villagers bar their doors and fear the night so deeply?"',
        tag: !v.discussedTopics.has('why_fear_night') ? '+6 Trust' : 'Discussed',
        enabled: true
      },
      {
        id: 'about_family',
        text: '🏡 "Tell me about your family and life here in town."',
        tag: !v.discussedTopics.has('about_family') ? '+8 Trust' : 'Discussed',
        enabled: true
      },
      {
        id: 'about_schedule',
        text: '⏰ "What does your daily routine look like?"',
        tag: !v.discussedTopics.has('about_schedule') ? '+6 Trust' : 'Discussed',
        enabled: true
      }
    ];
    categories.push({ title: 'Introductions & Village Inquiries', options: introOptions });

    // Category 2: Skyrim Gameplay Deed Recognition
    const deedOptions = [];
    if (achievements['defeat_mobs']) {
      deedOptions.push({
        id: 'deed_monsters',
        text: '⚔️ "I have slain the night fiends prowling near the village gates."',
        tag: !v.discussedTopics.has('deed_monsters') ? '+12 Trust' : 'Acknowledged',
        enabled: true
      });
    }
    if (hasDiamonds) {
      deedOptions.push({
        id: 'deed_diamond',
        text: '💎 "Look at these deep-cavern diamonds I have unearthed."',
        tag: !v.discussedTopics.has('deed_diamond') ? '+10 Trust' : 'Acknowledged',
        enabled: true
      });
    }
    if (hasIron) {
      deedOptions.push({
        id: 'deed_iron',
        text: '🔨 "I have mastered the furnace and forged tempered iron weapons."',
        tag: !v.discussedTopics.has('deed_iron') ? '+8 Trust' : 'Acknowledged',
        enabled: true
      });
    }
    if (achievements['craft_bow']) {
      deedOptions.push({
        id: 'deed_bow',
        text: '🏹 "I crafted a bow to deal with the nocturnal snipers."',
        tag: !v.discussedTopics.has('deed_bow') ? '+8 Trust' : 'Acknowledged',
        enabled: true
      });
    }
    if (this.engine.darkCastleReady) {
      deedOptions.push({
        id: 'deed_dark_castle',
        text: '🏰 "I have shattered all 5 Ancient Seals of the Dark Castle!"',
        tag: !v.discussedTopics.has('deed_dark_castle') ? '+20 Trust' : 'Legendary',
        enabled: true
      });
    }

    if (deedOptions.length > 0) {
      categories.push({ title: 'Gameplay Deeds & Heroic Feats', options: deedOptions });
    }

    // Category 3: Lore & Survival Wisdom
    const loreOptions = [
      { id: 'lore_dark_king', text: '📖 "Tell me more about the Dark King and his necrotic curse."', tag: 'Lore', enabled: true },
      { id: 'lore_survival_tips', text: '🗺️ "What survival secrets can you share about the wilderness?"', tag: 'Advice', enabled: true },
      { id: 'lore_village_rumors', text: '💬 "Have you heard any rumors or whispers from other settlements?"', tag: 'Rumor', enabled: true }
    ];
    categories.push({ title: 'Lore of Vivefall', options: loreOptions });

    // Category 4: Offer Gifts
    const giftOptions = [
      {
        id: 'gift_bread',
        text: `🍞 "Accept this loaf of warm bread." (${breadCount} in bag)`,
        tag: '+8 Trust',
        enabled: breadCount > 0
      },
      {
        id: 'gift_flower',
        text: `🌸 "I picked this wild flower for you." (${flowerCount} in bag)`,
        tag: '+12 Trust',
        enabled: flowerCount > 0
      },
      {
        id: 'gift_apple',
        text: `🍎 "Have a crisp fresh apple." (${appleCount} in bag)`,
        tag: '+10 Trust',
        enabled: appleCount > 0
      },
      {
        id: 'gift_emerald',
        text: `💎 "Accept this sparkling emerald." (${emeraldCount} in bag)`,
        tag: '+16 Trust',
        enabled: emeraldCount > 0
      }
    ];
    categories.push({ title: 'Offer a Gift (Build Trust)', options: giftOptions });

    // Category 5: Companion Orders & Alliance (Available at max trust = 100)
    const companionOptions = [];
    if (v.trust >= 100) {
      if (v.age === 'child') {
        companionOptions.push({
          id: 'recruit_companion',
          text: '⭐ "You\'re my best friend in the whole village, little one!"',
          tag: v.claimedChildGift ? 'Best Friends' : 'Lucky Gift!',
          enabled: true,
          gold: true
        });
      } else {
        if (!v.isCompanion) {
          companionOptions.push({
            id: 'recruit_companion',
            text: '⚔️ "Will you fight by my side as my sworn companion?" [Recruit]',
            tag: 'Follow & Defend',
            enabled: true,
            gold: true
          });
        } else {
          if (v.companionOrder === 'wait') {
            companionOptions.push({
              id: 'companion_follow',
              text: '🚶 "Follow me, let us continue our adventure."',
              tag: 'Follow Order',
              enabled: true,
              gold: true
            });
          } else {
            companionOptions.push({
              id: 'companion_wait',
              text: '✋ "Wait here and guard this position."',
              tag: 'Guard Order',
              enabled: true,
              gold: true
            });
          }
          companionOptions.push({
            id: 'companion_dismiss',
            text: '🕊️ "It is time for us to part ways for now. Return to the village."',
            tag: 'Dismiss Order',
            enabled: true
          });
        }
      }
      categories.push({ title: 'Companion Orders & Bond', options: companionOptions });
    }

    // Render categorized options
    categories.forEach(cat => {
      const catDiv = document.createElement('div');
      catDiv.className = 'skyrim-dialogue-category';

      const titleEl = document.createElement('div');
      titleEl.className = 'skyrim-category-title';
      titleEl.textContent = cat.title;
      catDiv.appendChild(titleEl);

      cat.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = `skyrim-dialogue-option ${opt.gold ? 'gold-companion' : ''} ${!opt.enabled ? 'disabled' : ''}`;
        
        btn.innerHTML = `
          <div class="skyrim-option-left">
            <span class="skyrim-option-chevron">›</span>
            <span class="skyrim-option-text">${opt.text}</span>
          </div>
          <span class="skyrim-trust-tag">${opt.tag}</span>
        `;

        if (opt.enabled) {
          btn.addEventListener('click', () => {
            this.handleSkyrimTopicSelect(opt.id);
          });
        }

        catDiv.appendChild(btn);
      });

      container.appendChild(catDiv);
    });
  }

  handleSkyrimTopicSelect(topicId) {
    const v = this.activeVillager;
    if (!v) return;

    this.engine.sounds?.playPop?.();

    const res = v.getSkyrimDialogue(topicId);

    // Consume gift items if applicable
    if (res.giftConsumed) {
      this.consumeItem(res.giftConsumed, 1);
    }

    // Child lucky reward
    if (res.childGift && !v.claimedChildGift) {
      v.claimedChildGift = true;
      this.addItem('emerald', 2);
      v.showTrustNotification(`🎁 ${v.name} gifted you 2 Lucky Emeralds!`, '#fbbf24');
    }

    // Apply trust gain
    if (res.trustDelta) {
      v.changeTrust(res.trustDelta);
    }

    // Handle companion orders
    if (res.companionAction === 'recruit') {
      v.isCompanion = true;
      v.companionOrder = 'follow';
      v.health = 40;
      v.maxHealth = 40;
      if (v.companionSwordMesh) v.companionSwordMesh.visible = true;
      v.showTrustNotification(`👑 ${v.name} is now your active companion! They will follow and defend you!`, '#fbbf24');
    } else if (res.companionAction === 'follow') {
      v.companionOrder = 'follow';
      v.showTrustNotification(`🚶 ${v.name} is following you closely.`, '#38bdf8');
    } else if (res.companionAction === 'wait') {
      v.companionOrder = 'wait';
      v.waitAnchorPos = v.position.clone();
      v.showTrustNotification(`✋ ${v.name} will guard this position.`, '#f59e0b');
    } else if (res.companionAction === 'dismiss') {
      v.isCompanion = false;
      v.companionOrder = 'none';
      if (v.companionSwordMesh) v.companionSwordMesh.visible = false;
      v.showTrustNotification(`🕊️ ${v.name} was dismissed and returned to village life.`, '#94a3b8');
    }

    // Update speech bubble with smooth fade
    const speechEl = document.getElementById('villager-speech-bubble');
    if (speechEl) {
      speechEl.style.opacity = '0.35';
      setTimeout(() => {
        speechEl.textContent = res.response;
        speechEl.style.opacity = '1';
      }, 120);
    }

    // Re-render UI to update trust bar, gift counts, and unlocked options
    this.renderTrades();
  }

  // Chest drawing updates
  renderChest() {
    const grid = document.getElementById('chest-grid');
    grid.innerHTML = '';

    const chestItems = this.chests.get(this.activeChestCoords);
    if (!chestItems) return;

    for (let i = 0; i < 27; i++) {
      const slot = document.createElement('div');
      slot.className = 'slot';
      slot.dataset.slot = `chest-tile-${i}`;
      
      const item = chestItems[i];
      if (item) {
        slot.innerHTML = `
          <div class="item-icon">${ITEM_SVGS[item.id] || ''}</div>
          <span class="item-count">${item.count > 1 ? item.count : ''}</span>
        `;
      }
      grid.appendChild(slot);
    }
  }

  // Refresh all DOM grid sections
  renderAll() {
    // 1. Cursor Item tracker
    const dragDiv = document.getElementById('dragged-item');
    if (this.cursorItem) {
      dragDiv.innerHTML = `
        <div class="item-icon" style="width:100%;height:100%">${ITEM_SVGS[this.cursorItem.id] || ''}</div>
        <span class="item-count" style="position:absolute;bottom:-2px;right:0px;font-size:18px;font-family:'VT323',monospace;color:#ffff55;text-shadow:1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000;">${this.cursorItem.count > 1 ? this.cursorItem.count : ''}</span>
      `;
      dragDiv.classList.remove('hidden');
    } else {
      dragDiv.innerHTML = '';
      dragDiv.classList.add('hidden');
    }

    // Helper to paint slots list
    const paintSlots = (container, prefix, list) => {
      container.innerHTML = '';
      for (let i = 0; i < list.length; i++) {
        const slot = document.createElement('div');
        slot.className = 'slot';
        slot.dataset.slot = `${prefix}-${i}`;
        
        const item = list[i];
        if (item) {
          slot.innerHTML = `
            <div class="item-icon">${ITEM_SVGS[item.id]}</div>
            <span class="item-count">${item.count > 1 ? item.count : ''}</span>
          `;
        }
        container.appendChild(slot);
      }
    };

    // 2. HUD Hotbar slots
    const hudHotbar = document.getElementById('hotbar');
    hudHotbar.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      const slot = document.createElement('div');
      slot.className = `slot hotbar-slot ${i === this.engine.player?.selectedHotbarIndex ? 'active' : ''}`;
      slot.dataset.slot = `hotbar-${i}`;
      
      const item = this.hotbar[i];
      if (item) {
        slot.innerHTML = `
          <div class="item-icon">${ITEM_SVGS[item.id] || ''}</div>
          <span class="item-count">${item.count > 1 ? item.count : ''}</span>
        `;
      }
      hudHotbar.appendChild(slot);
    }

    // 3. Screen 1: Inventory Panel grids
    paintSlots(document.getElementById('inventory-storage-grid'), 'storage', this.storage);
    paintSlots(document.getElementById('inventory-hotbar-grid'), 'hotbar', this.hotbar);

    // 2x2 Crafting inputs
    const craft2Inputs = document.querySelectorAll('.craft-in-2');
    craft2Inputs.forEach((slot, i) => {
      const item = this.craft2In[i];
      slot.innerHTML = item ? `<div class="item-icon">${ITEM_SVGS[item.id]}</div><span class="item-count">${item.count > 1 ? item.count : ''}</span>` : '';
    });
    
    // 2x2 Output
    const craft2OutSlot = document.querySelector('.craft-out-2');
    if (craft2OutSlot) {
      craft2OutSlot.innerHTML = this.craft2Out ? `<div class="item-icon">${ITEM_SVGS[this.craft2Out.id] || ''}</div><span class="item-count">${this.craft2Out.count > 1 ? this.craft2Out.count : ''}</span>` : '';
    }

    // 4. Creative palette scroll list (infinite picking)
    const creativePalette = document.getElementById('creative-item-grid');
    if (creativePalette) {
      creativePalette.innerHTML = '';
      Object.keys(ITEM_DEFS).forEach(itemId => {
        const slot = document.createElement('div');
        slot.className = 'slot';
        slot.dataset.slot = `creative-tile-${itemId}`;
        slot.innerHTML = `<div class="item-icon">${ITEM_SVGS[itemId] || ''}</div>`;
        creativePalette.appendChild(slot);
      });
      paintSlots(document.getElementById('creative-hotbar-grid'), 'hotbar', this.hotbar);
    }

    // 5. Crafting Table 3x3 grids
    const craft3InGrid = document.getElementById('craft3-inventory-grid');
    if (craft3InGrid) {
      paintSlots(craft3InGrid, 'storage', this.storage);
      paintSlots(document.getElementById('craft3-hotbar-grid'), 'hotbar', this.hotbar);

      // 3x3 inputs
      const craft3Inputs = document.querySelectorAll('.craft-in-3');
      craft3Inputs.forEach((slot, i) => {
        const item = this.craft3In[i];
        slot.innerHTML = item ? `<div class="item-icon">${ITEM_SVGS[item.id] || ''}</div><span class="item-count">${item.count > 1 ? item.count : ''}</span>` : '';
      });
      
      // 3x3 output
      const craft3OutSlot = document.querySelector('.craft-out-3');
      if (craft3OutSlot) {
        craft3OutSlot.innerHTML = this.craft3Out ? `<div class="item-icon">${ITEM_SVGS[this.craft3Out.id] || ''}</div><span class="item-count">${this.craft3Out.count > 1 ? this.craft3Out.count : ''}</span>` : '';
      }
    }

    // 6. Chest Storage Panel grids
    const chestPlayerGrid = document.getElementById('chest-player-inventory-grid');
    if (chestPlayerGrid) {
      paintSlots(chestPlayerGrid, 'storage', this.storage);
      paintSlots(document.getElementById('chest-player-hotbar-grid'), 'hotbar', this.hotbar);
      this.renderChest();
    }

    // 7. Trading Panel grids
    const tradePlayerGrid = document.getElementById('trade-player-inventory-grid');
    if (tradePlayerGrid) {
      paintSlots(tradePlayerGrid, 'storage', this.storage);
      paintSlots(document.getElementById('trade-player-hotbar-grid'), 'hotbar', this.hotbar);

      // Setup inputs visuals
      const in1 = document.querySelector('.slot[data-slot="trade-in-1"]');
      if (in1) in1.innerHTML = this.tradeIn1 ? `<div class="item-icon">${ITEM_SVGS[this.tradeIn1.id]}</div><span class="item-count">${this.tradeIn1.count > 1 ? this.tradeIn1.count : ''}</span>` : '';
      
      const out = document.querySelector('.slot[data-slot="trade-out"]');
      if (out) out.innerHTML = this.tradeOut ? `<div class="item-icon">${ITEM_SVGS[this.tradeOut.id]}</div><span class="item-count">${this.tradeOut.count > 1 ? this.tradeOut.count : ''}</span>` : '';
    }

    // 8. Armor slots UI
    if (this.armor) {
      ['head', 'chest', 'legs', 'feet'].forEach(part => {
        const slot = document.querySelector(`.slot[data-slot="armor-${part}"]`);
        if (slot) {
          const item = this.armor[part];
          slot.innerHTML = item ? `
            <div class="item-icon">${ITEM_SVGS[item.id] || ''}</div>
            <span class="item-count">${item.count > 1 ? item.count : ''}</span>
          ` : '';
        }
      });
    }

    // 9. Sync 3D Zuzu Preview Model with held item and armor
    if (this.zuzuPreviewModel) {
      const selectedIndex = this.engine.player?.selectedHotbarIndex ?? 0;
      const held = this.hotbar[selectedIndex];
      this.zuzuPreviewModel.setHeldItem(held ? held.id : null);

      if (this.armor) {
        ['head', 'chest', 'legs', 'feet'].forEach(part => {
          this.zuzuPreviewModel.setArmor(part, this.armor[part]?.id || null);
        });
      }
    }
  }
}
