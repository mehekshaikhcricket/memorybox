// AR-style overlays system - add dog ears, bows, etc!

export interface Overlay {
  id: string;
  label: string;
  emoji: string;
  svg: string; // SVG content for the overlay
  defaultPosition: { x: number; y: number }; // relative to face (0-1 range)
  defaultSize: number; // relative size
}

export const overlays: Overlay[] = [
  {
    id: "none",
    label: "None",
    emoji: "✨",
    svg: "",
    defaultPosition: { x: 0.5, y: 0.3 },
    defaultSize: 1,
  },
  {
    id: "dog-ears",
    label: "Dog Ears",
    emoji: "🐶",
    svg: `
      <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Left ear -->
        <ellipse cx="40" cy="50" rx="35" ry="45" fill="#8B4513" transform="rotate(-20 40 50)"/>
        <ellipse cx="40" cy="50" rx="25" ry="35" fill="#D2691E" transform="rotate(-20 40 50)"/>
        <!-- Right ear -->
        <ellipse cx="160" cy="50" rx="35" ry="45" fill="#8B4513" transform="rotate(20 160 50)"/>
        <ellipse cx="160" cy="50" rx="25" ry="35" fill="#D2691E" transform="rotate(20 160 50)"/>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.15 },
    defaultSize: 0.8,
  },
  {
    id: "cat-ears",
    label: "Cat Ears",
    emoji: "🐱",
    svg: `
      <svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
        <!-- Left ear -->
        <path d="M 30 70 L 10 10 L 60 50 Z" fill="#FFB6C1" stroke="#FF69B4" stroke-width="2"/>
        <path d="M 30 60 L 20 25 L 50 50 Z" fill="#FFC0CB"/>
        <!-- Right ear -->
        <path d="M 170 70 L 190 10 L 140 50 Z" fill="#FFB6C1" stroke="#FF69B4" stroke-width="2"/>
        <path d="M 170 60 L 180 25 L 150 50 Z" fill="#FFC0CB"/>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.1 },
    defaultSize: 0.7,
  },
  {
    id: "bow",
    label: "Bow",
    emoji: "🎀",
    svg: `
      <svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
        <!-- Bow -->
        <ellipse cx="50" cy="40" rx="40" ry="35" fill="#FF69B4"/>
        <ellipse cx="150" cy="40" rx="40" ry="35" fill="#FF69B4"/>
        <circle cx="100" cy="40" r="20" fill="#FF1493"/>
        <ellipse cx="50" cy="40" rx="25" ry="20" fill="#FFB6C1"/>
        <ellipse cx="150" cy="40" rx="25" ry="20" fill="#FFB6C1"/>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.1 },
    defaultSize: 0.6,
  },
  {
    id: "crown",
    label: "Crown",
    emoji: "👑",
    svg: `
      <svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
        <!-- Crown -->
        <path d="M 20 70 L 30 30 L 60 50 L 100 20 L 140 50 L 170 30 L 180 70 Z" fill="#FFD700" stroke="#FFA500" stroke-width="3"/>
        <circle cx="30" cy="30" r="8" fill="#FF0000"/>
        <circle cx="100" cy="20" r="10" fill="#FF0000"/>
        <circle cx="170" cy="30" r="8" fill="#FF0000"/>
        <rect x="20" y="70" width="160" height="8" fill="#FFD700"/>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.05 },
    defaultSize: 0.7,
  },
  {
    id: "heart",
    label: "Hearts",
    emoji: "💕",
    svg: `
      <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.8">
          <path d="M 40,50 C 40,35 25,30 15,40 C 5,50 15,70 40,80 C 65,70 75,50 65,40 C 55,30 40,35 40,50 Z" fill="#FF69B4"/>
          <path d="M 160,50 C 160,35 145,30 135,40 C 125,50 135,70 160,80 C 185,70 195,50 185,40 C 175,30 160,35 160,50 Z" fill="#FF1493"/>
        </g>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.2 },
    defaultSize: 0.6,
  },
  {
    id: "sunglasses",
    label: "Shades",
    emoji: "😎",
    svg: `
      <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
        <!-- Bridge -->
        <rect x="85" y="25" width="30" height="8" rx="4" fill="#333"/>
        <!-- Left lens -->
        <rect x="15" y="20" width="65" height="35" rx="10" fill="#1a1a1a" stroke="#333" stroke-width="3"/>
        <ellipse cx="47" cy="30" rx="20" ry="8" fill="#666" opacity="0.3"/>
        <!-- Right lens -->
        <rect x="120" y="20" width="65" height="35" rx="10" fill="#1a1a1a" stroke="#333" stroke-width="3"/>
        <ellipse cx="152" cy="30" rx="20" ry="8" fill="#666" opacity="0.3"/>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.35 },
    defaultSize: 0.7,
  },
  {
    id: "bunny",
    label: "Bunny",
    emoji: "🐰",
    svg: `
      <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
        <!-- Left ear -->
        <ellipse cx="50" cy="60" rx="20" ry="55" fill="#FFB6C1" transform="rotate(-15 50 60)"/>
        <ellipse cx="50" cy="60" rx="12" ry="45" fill="#FFC0CB" transform="rotate(-15 50 60)"/>
        <!-- Right ear -->
        <ellipse cx="150" cy="60" rx="20" ry="55" fill="#FFB6C1" transform="rotate(15 150 60)"/>
        <ellipse cx="150" cy="60" rx="12" ry="45" fill="#FFC0CB" transform="rotate(15 150 60)"/>
      </svg>
    `,
    defaultPosition: { x: 0.5, y: 0.1 },
    defaultSize: 0.75,
  },
];

export const getOverlayById = (id: string): Overlay | undefined => {
  return overlays.find((overlay) => overlay.id === id);
};

// Custom overlay registration for developers
const customOverlays: Overlay[] = [];

export const registerCustomOverlay = (overlay: Overlay) => {
  customOverlays.push(overlay);
  console.log(`✅ Custom overlay "${overlay.label}" registered!`);
};

export const getAllOverlays = (): Overlay[] => {
  return [...overlays, ...customOverlays];
};
