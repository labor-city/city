#!/usr/bin/env node
/**
 * Sprite atlas generator for labor.city pixel art.
 *
 * Reads sprite definitions from src/sprites/*.ts, renders each to a PNG,
 * packs them into a single atlas sheet, and writes:
 *   - sprites/atlas.png  (packed spritesheet)
 *   - sprites/atlas.json (PixiJS-compatible atlas descriptor)
 *   - sprites/individual/*.png (individual sprites for preview)
 *
 * Uses Node.js built-in APIs only — no native canvas dependency.
 * Sprites are encoded as BMP-style raw RGBA then converted to PNG
 * via a minimal PNG encoder (no dependencies).
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const SPRITES_DIR = join(ROOT, "sprites");
const INDIVIDUAL_DIR = join(SPRITES_DIR, "individual");

// Ensure output dirs
mkdirSync(INDIVIDUAL_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// Minimal PNG encoder (RGBA buffer -> PNG file bytes)
// ---------------------------------------------------------------------------

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typeB = Buffer.from(type, "ascii");
  const crcB = Buffer.alloc(4);
  const combined = Buffer.concat([typeB, data]);
  crcB.writeUInt32BE(crc32(combined));
  return Buffer.concat([len, combined, crcB]);
}

function encodePNG(width, height, rgbaBuffer) {
  // Build raw scanlines with filter byte 0 (None) per row
  const rawLen = height * (1 + width * 4);
  const raw = Buffer.alloc(rawLen);
  let offset = 0;
  for (let y = 0; y < height; y++) {
    raw[offset++] = 0; // filter: None
    for (let x = 0; x < width; x++) {
      const srcIdx = (y * width + x) * 4;
      raw[offset++] = rgbaBuffer[srcIdx];
      raw[offset++] = rgbaBuffer[srcIdx + 1];
      raw[offset++] = rgbaBuffer[srcIdx + 2];
      raw[offset++] = rgbaBuffer[srcIdx + 3];
    }
  }

  const compressed = deflateSync(raw);

  // IHDR
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const iend = pngChunk("IEND", Buffer.alloc(0));

  return Buffer.concat([sig, pngChunk("IHDR", ihdr), pngChunk("IDAT", compressed), iend]);
}

// ---------------------------------------------------------------------------
// Color parsing
// ---------------------------------------------------------------------------

function hexToRGBA(hex) {
  if (!hex || hex === "" || hex === "transparent") return [0, 0, 0, 0];
  const h = hex.replace("#", "");
  if (h.length === 6) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
      255,
    ];
  }
  if (h.length === 8) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
      parseInt(h.slice(6, 8), 16),
    ];
  }
  return [0, 0, 0, 0];
}

// ---------------------------------------------------------------------------
// Sprite definitions (inline — avoids TS compilation dependency at gen time)
// ---------------------------------------------------------------------------

// Shorthand palette refs
const _ = ""; // transparent
const O = "#2A2A2A"; // outline

// --- GROUND TILES (64x32 isometric diamond) ---

function makeIsoDiamond(w, h, topColor, leftColor, rightColor) {
  const pixels = Array.from({ length: h }, () => Array(w).fill(_));
  const midX = w / 2;
  const midY = h / 2;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Isometric diamond: |x - midX| / midX + |y - midY| / midY <= 1
      const dx = Math.abs(x - midX + 0.5) / midX;
      const dy = Math.abs(y - midY + 0.5) / midY;
      if (dx + dy <= 1.0) {
        if (y < midY) {
          pixels[y][x] = topColor;
        } else if (x < midX) {
          pixels[y][x] = leftColor;
        } else {
          pixels[y][x] = rightColor;
        }
      }
      // Outline on diamond edge
      if (Math.abs(dx + dy - 1.0) < 0.06) {
        pixels[y][x] = O;
      }
    }
  }
  return pixels;
}

const tiles = [
  {
    name: "tile_grass",
    category: "tiles",
    width: 64,
    height: 32,
    pixels: makeIsoDiamond(64, 32, "#7EC850", "#5DAE3B", "#3D8C2A"),
  },
  {
    name: "tile_pavement",
    category: "tiles",
    width: 64,
    height: 32,
    pixels: makeIsoDiamond(64, 32, "#C8C0B8", "#A8A098", "#888078"),
  },
  {
    name: "tile_road_h",
    category: "tiles",
    width: 64,
    height: 32,
    pixels: (() => {
      const p = makeIsoDiamond(64, 32, "#5A5A5A", "#4A4A4A", "#3E3E3E");
      // Add center road marking
      for (let x = 20; x < 44; x++) {
        if (p[15]?.[x] && p[15][x] !== _) p[15][x] = "#F0E8D8";
        if (p[16]?.[x] && p[16][x] !== _) p[16][x] = "#F0E8D8";
      }
      return p;
    })(),
  },
  {
    name: "tile_road_v",
    category: "tiles",
    width: 64,
    height: 32,
    pixels: (() => {
      const p = makeIsoDiamond(64, 32, "#5A5A5A", "#4A4A4A", "#3E3E3E");
      // Vertical road marking (iso-rotated)
      for (let y = 8; y < 24; y++) {
        if (p[y]?.[31] && p[y][31] !== _) p[y][31] = "#F0E8D8";
        if (p[y]?.[32] && p[y][32] !== _) p[y][32] = "#F0E8D8";
      }
      return p;
    })(),
  },
  {
    name: "tile_intersection",
    category: "tiles",
    width: 64,
    height: 32,
    pixels: makeIsoDiamond(64, 32, "#5A5A5A", "#4A4A4A", "#3E3E3E"),
  },
];

// --- BUILDINGS (isometric boxes) ---

function makeIsoBuilding(
  w,
  h,
  wallColor,
  wallShade,
  roofColor,
  windowColor,
  windowDarkColor,
  floors,
  opts = {},
) {
  const pixels = Array.from({ length: h }, () => Array(w).fill(_));
  const midX = Math.floor(w / 2);
  const roofH = Math.floor(h * 0.15);
  const bodyTop = roofH;
  const bodyH = h - roofH;

  // Roof (top diamond shape)
  for (let y = 0; y < roofH + 8; y++) {
    const span = Math.floor((y / (roofH + 8)) * midX);
    for (let x = midX - span; x < midX + span; x++) {
      if (x >= 0 && x < w) pixels[y][x] = roofColor;
    }
  }

  // Left wall
  for (let y = roofH; y < h; y++) {
    const wallStart = Math.max(0, Math.floor(midX - w * 0.45));
    for (let x = wallStart; x < midX; x++) {
      if (pixels[y][x] === _) pixels[y][x] = wallShade;
    }
  }

  // Right wall
  for (let y = roofH; y < h; y++) {
    for (let x = midX; x < Math.min(w, Math.floor(midX + w * 0.45)); x++) {
      if (pixels[y][x] === _) pixels[y][x] = wallColor;
    }
  }

  // Windows
  const floorH = Math.floor(bodyH / (floors + 1));
  for (let f = 0; f < floors; f++) {
    const wy = bodyTop + floorH * (f + 1) - Math.floor(floorH * 0.3);
    // Left side windows
    for (let i = 0; i < 2; i++) {
      const wx = midX - 12 - i * 10;
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 5; dx++) {
          const py = wy + dy;
          const px = wx + dx;
          if (py >= 0 && py < h && px >= 0 && px < w) {
            pixels[py][px] = dy < 2 ? windowColor : windowDarkColor;
          }
        }
      }
    }
    // Right side windows
    for (let i = 0; i < 2; i++) {
      const wx = midX + 4 + i * 10;
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 5; dx++) {
          const py = wy + dy;
          const px = wx + dx;
          if (py >= 0 && py < h && px >= 0 && px < w) {
            pixels[py][px] = dy < 2 ? windowColor : windowDarkColor;
          }
        }
      }
    }
  }

  // Door (optional)
  if (opts.doorColor) {
    const doorY = h - 8;
    const doorX = midX - 3;
    for (let dy = 0; dy < 7; dy++) {
      for (let dx = 0; dx < 6; dx++) {
        if (doorY + dy < h && doorX + dx < w) {
          pixels[doorY + dy][doorX + dx] = opts.doorColor;
        }
      }
    }
  }

  // Accent stripe (optional)
  if (opts.accentColor) {
    for (let x = Math.floor(midX * 0.3); x < Math.floor(midX * 1.7); x++) {
      if (x >= 0 && x < w && bodyTop + 2 < h) {
        pixels[bodyTop + 2][x] = opts.accentColor;
      }
    }
  }

  // Outline bottom
  for (let x = 0; x < w; x++) {
    // Find bottom-most non-transparent pixel in each column and outline it
    for (let y = h - 1; y >= 0; y--) {
      if (pixels[y][x] !== _) {
        if (y + 1 < h && pixels[y + 1][x] === _ && pixels[y + 1]?.[x] !== undefined) {
          pixels[Math.min(y + 1, h - 1)][x] = O;
        }
        break;
      }
    }
  }

  return pixels;
}

const buildings = [
  {
    name: "building_office",
    category: "buildings",
    width: 64,
    height: 80,
    pixels: makeIsoBuilding(64, 80, "#E8E0D8", "#C8C0B8", "#888078", "#6BB3D9", "#4A8DB7", 4, {
      accentColor: "#4A90D9",
    }),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "building_apartment",
    category: "buildings",
    width: 56,
    height: 72,
    pixels: makeIsoBuilding(56, 72, "#F5D6B8", "#D9B89A", "#C85A3A", "#87CEEB", "#5A9AB5", 3),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "building_startup",
    category: "buildings",
    width: 64,
    height: 64,
    pixels: makeIsoBuilding(64, 64, "#F0F0F0", "#D0D0D0", "#2E6BA6", "#4A90D9", "#2E6BA6", 2, {
      accentColor: "#E85D75",
      doorColor: "#2E6BA6",
    }),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "building_coffee",
    category: "buildings",
    width: 48,
    height: 48,
    pixels: makeIsoBuilding(48, 48, "#8B6F47", "#6B5237", "#C85A3A", "#F5E6C8", "#D9C8A0", 1, {
      doorColor: "#5A4230",
      accentColor: "#F5A623",
    }),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "building_warehouse",
    category: "buildings",
    width: 64,
    height: 56,
    pixels: makeIsoBuilding(64, 56, "#A09888", "#807870", "#6E6E6E", "#87CEEB", "#5A9AB5", 2, {
      doorColor: "#5A5A5A",
    }),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "building_park",
    category: "buildings",
    width: 48,
    height: 40,
    pixels: makeIsoBuilding(48, 40, "#8B7355", "#6B5237", "#5DAE3B", "#A3D977", "#7EC850", 0),
    anchor: { x: 0.5, y: 1.0 },
  },
];

// --- CHARACTERS (small pixel people, 16x24) ---

function makeCharacter(shirtColor, pantsColor, skinColor, hairColor) {
  const S = skinColor;
  const H = hairColor;
  const T = shirtColor;
  const P = pantsColor;
  const Sh = "#3E3E3E"; // shoes

  // 16x24 character facing south-east (isometric)
  return [
    [_, _, _, _, _, _, H, H, H, H, _, _, _, _, _, _],
    [_, _, _, _, _, H, H, H, H, H, H, _, _, _, _, _],
    [_, _, _, _, _, H, H, H, H, H, H, _, _, _, _, _],
    [_, _, _, _, _, S, S, S, S, S, S, _, _, _, _, _],
    [_, _, _, _, _, S, O, S, S, O, S, _, _, _, _, _],
    [_, _, _, _, _, S, S, S, S, S, S, _, _, _, _, _],
    [_, _, _, _, _, _, S, S, S, S, _, _, _, _, _, _],
    [_, _, _, _, _, _, _, S, S, _, _, _, _, _, _, _],
    [_, _, _, _, _, T, T, T, T, T, T, _, _, _, _, _],
    [_, _, _, _, T, T, T, T, T, T, T, T, _, _, _, _],
    [_, _, _, S, T, T, T, T, T, T, T, T, S, _, _, _],
    [_, _, _, S, T, T, T, T, T, T, T, T, S, _, _, _],
    [_, _, _, S, _, T, T, T, T, T, T, _, S, _, _, _],
    [_, _, _, _, _, T, T, T, T, T, T, _, _, _, _, _],
    [_, _, _, _, _, _, T, T, T, T, _, _, _, _, _, _],
    [_, _, _, _, _, P, P, P, P, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, P, P, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, Sh, Sh, _, _, Sh, Sh, _, _, _, _, _],
    [_, _, _, _, Sh, Sh, Sh, _, _, Sh, Sh, Sh, _, _, _, _],
    [_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _],
  ];
}

function makeCharacterIdle2(shirtColor, pantsColor, skinColor, hairColor) {
  // Slight arm raise variant for idle animation
  const S = skinColor;
  const H = hairColor;
  const T = shirtColor;
  const P = pantsColor;
  const Sh = "#3E3E3E";

  return [
    [_, _, _, _, _, _, H, H, H, H, _, _, _, _, _, _],
    [_, _, _, _, _, H, H, H, H, H, H, _, _, _, _, _],
    [_, _, _, _, _, H, H, H, H, H, H, _, _, _, _, _],
    [_, _, _, _, _, S, S, S, S, S, S, _, _, _, _, _],
    [_, _, _, _, _, S, O, S, S, O, S, _, _, _, _, _],
    [_, _, _, _, _, S, S, S, S, S, S, _, _, _, _, _],
    [_, _, _, _, _, _, S, S, S, S, _, _, _, _, _, _],
    [_, _, _, _, _, _, _, S, S, _, _, _, _, _, _, _],
    [_, _, _, _, _, T, T, T, T, T, T, _, _, _, _, _],
    [_, _, _, S, T, T, T, T, T, T, T, T, S, _, _, _],
    [_, _, S, S, T, T, T, T, T, T, T, T, S, S, _, _],
    [_, _, _, _, T, T, T, T, T, T, T, T, _, _, _, _],
    [_, _, _, _, _, T, T, T, T, T, T, _, _, _, _, _],
    [_, _, _, _, _, T, T, T, T, T, T, _, _, _, _, _],
    [_, _, _, _, _, _, T, T, T, T, _, _, _, _, _, _],
    [_, _, _, _, _, P, P, P, P, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, P, P, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, P, P, _, _, P, P, _, _, _, _, _],
    [_, _, _, _, _, Sh, Sh, _, _, Sh, Sh, _, _, _, _, _],
    [_, _, _, _, Sh, Sh, Sh, _, _, Sh, Sh, Sh, _, _, _, _],
    [_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _],
  ];
}

const characters = [
  {
    name: "char_dev1_idle1",
    category: "characters",
    width: 16,
    height: 24,
    pixels: makeCharacter("#4A90D9", "#3E3E5A", "#F5D6B8", "#3A2A1A"),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "char_dev1_idle2",
    category: "characters",
    width: 16,
    height: 24,
    pixels: makeCharacterIdle2("#4A90D9", "#3E3E5A", "#F5D6B8", "#3A2A1A"),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "char_dev2_idle1",
    category: "characters",
    width: 16,
    height: 24,
    pixels: makeCharacter("#E85D75", "#5A5A6E", "#D9A87A", "#8B6F47"),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "char_dev2_idle2",
    category: "characters",
    width: 16,
    height: 24,
    pixels: makeCharacterIdle2("#E85D75", "#5A5A6E", "#D9A87A", "#8B6F47"),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "char_dev3_idle1",
    category: "characters",
    width: 16,
    height: 24,
    pixels: makeCharacter("#5DAE3B", "#8B7355", "#A0785A", "#2E2E2E"),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "char_dev3_idle2",
    category: "characters",
    width: 16,
    height: 24,
    pixels: makeCharacterIdle2("#5DAE3B", "#8B7355", "#A0785A", "#2E2E2E"),
    anchor: { x: 0.5, y: 1.0 },
  },
];

// --- DECORATIONS ---

function makeTree() {
  const T = "#8B6F47";
  const Ts = "#6B5237";
  const L = "#5DAE3B";
  const Ll = "#7EC850";
  const Ld = "#3D8C2A";

  // 24x32 tree
  const pixels = Array.from({ length: 32 }, () => Array(24).fill(_));

  // Trunk
  for (let y = 20; y < 32; y++) {
    pixels[y][11] = T;
    pixels[y][12] = T;
    pixels[y][10] = Ts;
    pixels[y][13] = Ts;
  }

  // Canopy (layered circles)
  const canopyCenter = [
    [12, 10],
    [10, 12],
    [14, 12],
    [12, 14],
  ];
  for (let y = 2; y < 22; y++) {
    for (let x = 2; x < 22; x++) {
      const dx = x - 12;
      const dy = y - 12;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 9) {
        if (dist < 5) pixels[y][x] = Ll;
        else if (dist < 7) pixels[y][x] = L;
        else pixels[y][x] = Ld;
      }
    }
  }

  return pixels;
}

function makeLamppost() {
  const P = "#5A5A5A";
  const Lt = "#F5E6C8";
  const G = "#FFF8E0";

  // 8x32 lamppost
  const pixels = Array.from({ length: 32 }, () => Array(8).fill(_));

  // Pole
  for (let y = 6; y < 32; y++) {
    pixels[y][3] = P;
    pixels[y][4] = P;
  }

  // Light housing
  pixels[4][2] = P;
  pixels[4][3] = P;
  pixels[4][4] = P;
  pixels[4][5] = P;
  pixels[5][2] = P;
  pixels[5][3] = P;
  pixels[5][4] = P;
  pixels[5][5] = P;

  // Light glow
  pixels[2][2] = G;
  pixels[2][3] = G;
  pixels[2][4] = G;
  pixels[2][5] = G;
  pixels[3][1] = G;
  pixels[3][2] = Lt;
  pixels[3][3] = Lt;
  pixels[3][4] = Lt;
  pixels[3][5] = Lt;
  pixels[3][6] = G;

  // Base
  pixels[30][2] = P;
  pixels[30][5] = P;
  pixels[31][1] = P;
  pixels[31][2] = P;
  pixels[31][3] = P;
  pixels[31][4] = P;
  pixels[31][5] = P;
  pixels[31][6] = P;

  return pixels;
}

function makeBench() {
  const W = "#A08060";
  const Ws = "#806848";
  const Lg = "#5A5A5A";

  // 24x16 bench (isometric view)
  const pixels = Array.from({ length: 16 }, () => Array(24).fill(_));

  // Seat planks
  for (let x = 2; x < 22; x++) {
    pixels[6][x] = W;
    pixels[7][x] = W;
    pixels[8][x] = Ws;
  }

  // Back rest
  for (let x = 2; x < 22; x++) {
    pixels[3][x] = W;
    pixels[4][x] = Ws;
    pixels[5][x] = Ws;
  }

  // Legs
  for (let y = 9; y < 15; y++) {
    pixels[y][4] = Lg;
    pixels[y][5] = Lg;
    pixels[y][18] = Lg;
    pixels[y][19] = Lg;
  }
  // Feet
  pixels[15][3] = Lg;
  pixels[15][4] = Lg;
  pixels[15][5] = Lg;
  pixels[15][6] = Lg;
  pixels[15][17] = Lg;
  pixels[15][18] = Lg;
  pixels[15][19] = Lg;
  pixels[15][20] = Lg;

  return pixels;
}

const decorations = [
  {
    name: "deco_tree",
    category: "decorations",
    width: 24,
    height: 32,
    pixels: makeTree(),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "deco_lamppost",
    category: "decorations",
    width: 8,
    height: 32,
    pixels: makeLamppost(),
    anchor: { x: 0.5, y: 1.0 },
  },
  {
    name: "deco_bench",
    category: "decorations",
    width: 24,
    height: 16,
    pixels: makeBench(),
    anchor: { x: 0.5, y: 1.0 },
  },
];

// ---------------------------------------------------------------------------
// All sprites
// ---------------------------------------------------------------------------

const allSprites = [...tiles, ...buildings, ...characters, ...decorations];

// ---------------------------------------------------------------------------
// Render sprites to RGBA buffers and write individual PNGs
// ---------------------------------------------------------------------------

function renderSprite(sprite) {
  const { width, height, pixels } = sprite;
  const buf = Buffer.alloc(width * height * 4);

  for (let y = 0; y < height; y++) {
    const row = pixels[y] || [];
    for (let x = 0; x < width; x++) {
      const color = row[x] || "";
      const [r, g, b, a] = hexToRGBA(color);
      const idx = (y * width + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }

  return buf;
}

console.log(`Generating ${allSprites.length} sprites...`);

const renderedSprites = allSprites.map((sprite) => {
  const buf = renderSprite(sprite);
  const png = encodePNG(sprite.width, sprite.height, buf);
  writeFileSync(join(INDIVIDUAL_DIR, `${sprite.name}.png`), png);
  console.log(`  [OK] ${sprite.name} (${sprite.width}x${sprite.height})`);
  return { ...sprite, buffer: buf, png };
});

// ---------------------------------------------------------------------------
// Pack into atlas (simple row-based bin packing)
// ---------------------------------------------------------------------------

const PADDING = 2;

// Sort by height descending for better packing
const sorted = [...renderedSprites].sort((a, b) => b.height - a.height);

// Simple shelf packing
const maxAtlasWidth = 512;
let shelfY = 0;
let shelfH = 0;
let cursorX = 0;

const placements = new Map();

for (const sprite of sorted) {
  if (cursorX + sprite.width + PADDING > maxAtlasWidth) {
    // New shelf
    shelfY += shelfH + PADDING;
    shelfH = 0;
    cursorX = 0;
  }
  placements.set(sprite.name, { x: cursorX, y: shelfY });
  cursorX += sprite.width + PADDING;
  shelfH = Math.max(shelfH, sprite.height);
}

const atlasWidth = maxAtlasWidth;
const atlasHeight = shelfY + shelfH;

// Round up to power of 2 for GPU texture
const po2Height = 2 ** Math.ceil(Math.log2(atlasHeight));
const po2Width = 2 ** Math.ceil(Math.log2(atlasWidth));

// Render atlas
const atlasBuf = Buffer.alloc(po2Width * po2Height * 4); // all transparent

for (const sprite of renderedSprites) {
  const { x: px, y: py } = placements.get(sprite.name);
  for (let y = 0; y < sprite.height; y++) {
    for (let x = 0; x < sprite.width; x++) {
      const srcIdx = (y * sprite.width + x) * 4;
      const dstIdx = ((py + y) * po2Width + (px + x)) * 4;
      atlasBuf[dstIdx] = sprite.buffer[srcIdx];
      atlasBuf[dstIdx + 1] = sprite.buffer[srcIdx + 1];
      atlasBuf[dstIdx + 2] = sprite.buffer[srcIdx + 2];
      atlasBuf[dstIdx + 3] = sprite.buffer[srcIdx + 3];
    }
  }
}

const atlasPng = encodePNG(po2Width, po2Height, atlasBuf);
writeFileSync(join(SPRITES_DIR, "atlas.png"), atlasPng);
console.log(`\nAtlas: ${po2Width}x${po2Height} → sprites/atlas.png`);

// ---------------------------------------------------------------------------
// Write PixiJS atlas JSON
// ---------------------------------------------------------------------------

const frames = {};
for (const sprite of renderedSprites) {
  const { x, y } = placements.get(sprite.name);
  frames[sprite.name] = {
    frame: { x, y, w: sprite.width, h: sprite.height },
    rotated: false,
    trimmed: false,
    spriteSourceSize: { x: 0, y: 0, w: sprite.width, h: sprite.height },
    sourceSize: { w: sprite.width, h: sprite.height },
    ...(sprite.anchor ? { anchor: sprite.anchor } : {}),
  };
}

const atlas = {
  frames,
  meta: {
    app: "@labor-city/assets",
    version: "0.1.0",
    image: "atlas.png",
    format: "RGBA8888",
    size: { w: po2Width, h: po2Height },
    scale: "1",
  },
  animations: {
    char_dev1_idle: ["char_dev1_idle1", "char_dev1_idle2"],
    char_dev2_idle: ["char_dev2_idle1", "char_dev2_idle2"],
    char_dev3_idle: ["char_dev3_idle1", "char_dev3_idle2"],
  },
};

writeFileSync(join(SPRITES_DIR, "atlas.json"), JSON.stringify(atlas, null, 2));
console.log("Atlas JSON → sprites/atlas.json");
console.log("\nDone! Generated:");
console.log(`  - ${allSprites.length} individual sprites`);
console.log(`  - 1 packed atlas (${po2Width}x${po2Height})`);
console.log(`  - 3 character idle animations`);
