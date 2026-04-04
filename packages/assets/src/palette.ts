/**
 * labor.city isometric pixel art color palette.
 * Designed for clean, vibrant pixel art with good contrast.
 * Coordinate with Designer (LAB-5) for final palette swap if needed.
 */
export const palette = {
  // Primary brand colors
  brand: {
    primary: "#4A90D9",
    secondary: "#E85D75",
    accent: "#F5A623",
  },

  // Sky / background
  sky: {
    light: "#87CEEB",
    mid: "#6BB3D9",
    dark: "#4A8DB7",
  },

  // Ground tiles
  grass: {
    light: "#7EC850",
    mid: "#5DAE3B",
    dark: "#3D8C2A",
    accent: "#A3D977",
  },
  pavement: {
    light: "#C8C0B8",
    mid: "#A8A098",
    dark: "#888078",
    line: "#F0E8D8",
  },
  road: {
    surface: "#5A5A5A",
    light: "#6E6E6E",
    dark: "#3E3E3E",
    marking: "#F0E8D8",
  },

  // Buildings
  building: {
    // Office tower
    office: {
      wall: "#E8E0D8",
      wallShade: "#C8C0B8",
      window: "#6BB3D9",
      windowDark: "#4A8DB7",
      roof: "#888078",
      trim: "#4A90D9",
    },
    // Apartment
    apartment: {
      wall: "#F5D6B8",
      wallShade: "#D9B89A",
      window: "#87CEEB",
      windowDark: "#5A9AB5",
      roof: "#C85A3A",
      balcony: "#8B7355",
    },
    // Startup HQ
    startup: {
      wall: "#F0F0F0",
      wallShade: "#D0D0D0",
      window: "#4A90D9",
      windowDark: "#2E6BA6",
      roof: "#2E6BA6",
      accent: "#E85D75",
      logo: "#F5A623",
    },
    // Coffee shop
    coffee: {
      wall: "#8B6F47",
      wallShade: "#6B5237",
      window: "#F5E6C8",
      awning: "#C85A3A",
      awningShade: "#A0482E",
      door: "#5A4230",
      sign: "#F5A623",
    },
    // Warehouse / co-working
    warehouse: {
      wall: "#A09888",
      wallShade: "#807870",
      brick: "#C88060",
      brickShade: "#A06848",
      window: "#87CEEB",
      door: "#5A5A5A",
    },
    // Park pavilion
    park: {
      structure: "#8B7355",
      structureShade: "#6B5237",
      roof: "#5DAE3B",
      roofShade: "#3D8C2A",
    },
  },

  // Characters
  character: {
    skin: ["#F5D6B8", "#D9A87A", "#A0785A", "#6B4A32"],
    hair: ["#3A2A1A", "#8B6F47", "#C85A3A", "#F5A623", "#2E2E2E"],
    shirt: ["#4A90D9", "#E85D75", "#5DAE3B", "#F5A623", "#8B6FC0"],
    pants: ["#3E3E5A", "#5A5A6E", "#8B7355"],
  },

  // Decorations
  decor: {
    tree: {
      trunk: "#8B6F47",
      trunkShade: "#6B5237",
      leaves: "#5DAE3B",
      leavesLight: "#7EC850",
      leavesDark: "#3D8C2A",
    },
    lamppost: {
      pole: "#5A5A5A",
      light: "#F5E6C8",
      lightGlow: "#FFF8E0",
    },
    bench: {
      wood: "#A08060",
      woodShade: "#806848",
      legs: "#5A5A5A",
    },
  },

  // UI / outline
  outline: "#2A2A2A",
  shadow: "rgba(0, 0, 0, 0.15)",
  transparent: "rgba(0, 0, 0, 0)",
} as const;

export type Palette = typeof palette;
