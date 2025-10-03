// 🎨 DEVELOPER GUIDE: How to add custom filters and overlays!
// Import this file in your app to see examples of custom filters

import { registerCustomFilter } from "./filters";
import { registerCustomOverlay } from "./overlays";

// ===== EXAMPLE: Custom Filter =====
// Create your own image processing filter!

registerCustomFilter({
  id: "cyberpunk",
  label: "Cyberpunk",
  emoji: "🌃",
  category: "artistic",
  apply: (imageData) => {
    const data = imageData.data;
    // Cyberpunk purple/cyan effect
    for (let i = 0; i < data.length; i += 4) {
      data[i] = Math.min(255, data[i] * 0.9 + 50); // Add red
      data[i + 1] = Math.max(0, data[i + 1] * 0.7); // Reduce green
      data[i + 2] = Math.min(255, data[i + 2] * 1.3); // Boost blue
    }
    return imageData;
  },
});

registerCustomFilter({
  id: "neon",
  label: "Neon",
  emoji: "💡",
  category: "artistic",
  apply: (imageData) => {
    const data = imageData.data;
    // Neon glow effect
    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (brightness > 128) {
        data[i] = Math.min(255, data[i] * 1.5);
        data[i + 1] = Math.min(255, data[i + 1] * 1.3);
        data[i + 2] = Math.min(255, data[i + 2] * 1.5);
      }
    }
    return imageData;
  },
});

// ===== EXAMPLE: Custom Overlay =====
// Create your own AR overlay with SVG!

registerCustomOverlay({
  id: "stars",
  label: "Stars",
  emoji: "⭐",
  svg: `
    <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.9">
        <polygon points="40,10 45,30 65,30 50,42 55,62 40,50 25,62 30,42 15,30 35,30" fill="#FFD700"/>
        <polygon points="100,5 103,18 116,18 106,26 109,39 100,31 91,39 94,26 84,18 97,18" fill="#FFA500"/>
        <polygon points="160,10 165,30 185,30 170,42 175,62 160,50 145,62 150,42 135,30 155,30" fill="#FFD700"/>
      </g>
    </svg>
  `,
  defaultPosition: { x: 0.5, y: 0.15 },
  defaultSize: 0.8,
});

registerCustomOverlay({
  id: "halo",
  label: "Halo",
  emoji: "😇",
  svg: `
    <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="30" rx="50" ry="8" fill="none" stroke="#FFD700" stroke-width="6" opacity="0.8"/>
      <ellipse cx="100" cy="30" rx="50" ry="8" fill="#FFFF00" opacity="0.2"/>
    </svg>
  `,
  defaultPosition: { x: 0.5, y: 0.05 },
  defaultSize: 0.6,
});

// ===== YOUR CUSTOM FILTERS HERE =====
// Copy the examples above and create your own!
// 
// Tips:
// - Use category: "beauty" | "color" | "artistic" 
// - imageData.data is a Uint8ClampedArray [R, G, B, A, R, G, B, A, ...]
// - For overlays, use SVG with viewBox for scalability
// - defaultPosition: { x: 0-1, y: 0-1 } relative to video
// - defaultSize: scale factor (1 = 100%)

console.log("🎨 Custom filters loaded! Check out the Cyberpunk and Neon filters!");
console.log("✨ Custom overlays loaded! Try the Stars and Halo overlays!");
