# 🎨 MemoryBox Developer Guide

## Adding Custom Filters & Overlays

MemoryBox has an **extensible filter system** that lets you create and add custom filters and AR overlays!

---

## 📸 How to Add Custom Filters

Filters process the image data in real-time. Here's how to create one:

### 1. Import the registration function
```typescript
import { registerCustomFilter } from "./lib/filters";
```

### 2. Create your filter
```typescript
registerCustomFilter({
  id: "my-filter",           // Unique ID
  label: "My Filter",        // Display name
  emoji: "🎨",               // Icon emoji
  category: "artistic",      // "beauty" | "color" | "artistic"
  apply: (imageData) => {    // Filter function
    const data = imageData.data;
    
    // Process pixels (RGBA format: R, G, B, A, R, G, B, A, ...)
    for (let i = 0; i < data.length; i += 4) {
      data[i] = data[i] * 1.2;       // Red channel
      data[i + 1] = data[i + 1] * 1.1; // Green channel
      data[i + 2] = data[i + 2] * 0.9; // Blue channel
      // data[i + 3] is Alpha (transparency)
    }
    
    return imageData;
  },
});
```

### Filter Examples

**Grayscale:**
```typescript
registerCustomFilter({
  id: "grayscale",
  label: "B&W",
  emoji: "⚫",
  category: "artistic",
  apply: (imageData) => {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
      data[i] = data[i + 1] = data[i + 2] = gray;
    }
    return imageData;
  },
});
```

**Invert Colors:**
```typescript
registerCustomFilter({
  id: "invert",
  label: "Invert",
  emoji: "🔄",
  category: "artistic",
  apply: (imageData) => {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = 255 - data[i];
      data[i + 1] = 255 - data[i + 1];
      data[i + 2] = 255 - data[i + 2];
    }
    return imageData;
  },
});
```

---

## 🎭 How to Add Custom Overlays

Overlays are AR-style elements like dog ears, bows, etc. They use SVG graphics!

### 1. Import the registration function
```typescript
import { registerCustomOverlay } from "./lib/overlays";
```

### 2. Create your overlay
```typescript
registerCustomOverlay({
  id: "my-overlay",
  label: "My Overlay",
  emoji: "✨",
  svg: `
    <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Your SVG content here -->
      <circle cx="100" cy="50" r="40" fill="#FF69B4"/>
    </svg>
  `,
  defaultPosition: { x: 0.5, y: 0.2 },  // x: 0-1 (left to right), y: 0-1 (top to bottom)
  defaultSize: 0.8,                      // Scale factor (1 = 100%)
});
```

### Overlay Examples

**Heart:**
```typescript
registerCustomOverlay({
  id: "heart",
  label: "Heart",
  emoji: "❤️",
  svg: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 50,30 C 50,20 40,15 30,20 C 20,25 20,40 50,70 C 80,40 80,25 70,20 C 60,15 50,20 50,30 Z" 
            fill="#FF69B4"/>
    </svg>
  `,
  defaultPosition: { x: 0.5, y: 0.15 },
  defaultSize: 0.6,
});
```

**Sparkles:**
```typescript
registerCustomOverlay({
  id: "sparkles",
  label: "Sparkles",
  emoji: "✨",
  svg: `
    <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.8">
        <polygon points="50,10 52,20 62,22 52,24 50,34 48,24 38,22 48,20" fill="#FFD700"/>
        <polygon points="100,5 102,12 110,14 102,16 100,24 98,16 90,14 98,12" fill="#FFA500"/>
        <polygon points="150,8 152,16 160,18 152,20 150,28 148,20 140,18 148,16" fill="#FFD700"/>
      </g>
    </svg>
  `,
  defaultPosition: { x: 0.5, y: 0.1 },
  defaultSize: 0.7,
});
```

---

## 📝 Tips & Best Practices

### For Filters:
- Test with different lighting conditions
- Avoid extreme transformations that make text unreadable
- Consider performance - simple operations are faster
- Use `Math.min(255, ...)` and `Math.max(0, ...)` to clamp values
- Categories help organize filters: `beauty`, `color`, `artistic`

### For Overlays:
- Use `viewBox="0 0 200 100"` for consistency
- Keep SVG simple for better performance
- Use relative positioning (0-1 range) for different screen sizes
- Test on different face positions
- Add opacity for subtle effects

### Position Guidelines:
- **Top of head**: `{ x: 0.5, y: 0.05-0.15 }` - Good for crowns, hats, halos
- **Eyes level**: `{ x: 0.5, y: 0.3-0.4 }` - Good for glasses, masks
- **Cheeks**: `{ x: 0.3 or 0.7, y: 0.4-0.5 }` - Good for blush, stickers

---

## 🚀 Example: Complete Custom Filter Pack

Create a file like `src/lib/myCustomFilters.ts`:

```typescript
import { registerCustomFilter, registerCustomOverlay } from "@/lib/filters";

// Cyberpunk Filter
registerCustomFilter({
  id: "cyberpunk",
  label: "Cyberpunk",
  emoji: "🌃",
  category: "artistic",
  apply: (imageData) => {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = Math.min(255, data[i] * 0.9 + 50);
      data[i + 1] = Math.max(0, data[i + 1] * 0.7);
      data[i + 2] = Math.min(255, data[i + 2] * 1.3);
    }
    return imageData;
  },
});

// Party Overlay
registerCustomOverlay({
  id: "party",
  label: "Party",
  emoji: "🎉",
  svg: `
    <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="50" font-size="40" text-anchor="middle" fill="#FFD700">🎉</text>
    </svg>
  `,
  defaultPosition: { x: 0.5, y: 0.1 },
  defaultSize: 0.5,
});

console.log("🎨 Custom filter pack loaded!");
```

Then import it in `App.tsx`:
```typescript
import "./lib/myCustomFilters";
```

---

## 🔧 Advanced: Face Detection

For more advanced AR filters that track facial features, you can integrate face detection libraries like:
- `@vladmandic/face-api`
- `@mediapipe/face_mesh`
- `@tensorflow/tfjs`

The overlay system is designed to work with face detection coordinates!

---

## 💡 Community Filters

Share your custom filters with the community! Create a PR with your filters in `src/lib/communityFilters/`.

**Happy creating! 🎨✨**
