// Extensible filter system - developers can add custom filters here!

export interface Filter {
  id: string;
  label: string;
  emoji: string;
  category: "beauty" | "color" | "artistic" | "overlay";
  apply: (imageData: ImageData) => ImageData;
}

// Beauty Filters
export const beautyFilters: Filter[] = [
  {
    id: "none",
    label: "None",
    emoji: "✨",
    category: "beauty",
    apply: (imageData) => imageData,
  },
  {
    id: "beauty",
    label: "Beauty",
    emoji: "🌸",
    category: "beauty",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        // Soft skin effect - increase red channel slightly, smooth overall
        data[i] = Math.min(255, data[i] * 1.08);
        data[i + 1] = Math.min(255, data[i + 1] * 1.03);
        data[i + 2] = Math.min(255, data[i + 2] * 1.02);
      }
      return imageData;
    },
  },
  {
    id: "glow",
    label: "Glow",
    emoji: "✨",
    category: "beauty",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        // Radiant glow effect
        data[i] = Math.min(255, data[i] * 1.15);
        data[i + 1] = Math.min(255, data[i + 1] * 1.12);
        data[i + 2] = Math.min(255, data[i + 2] * 1.1);
      }
      return imageData;
    },
  },
  {
    id: "smooth",
    label: "Smooth",
    emoji: "💎",
    category: "beauty",
    apply: (imageData) => {
      const data = imageData.data;
      // Simple smoothing by reducing contrast
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        data[i] = data[i] * 0.7 + avg * 0.3;
        data[i + 1] = data[i + 1] * 0.7 + avg * 0.3;
        data[i + 2] = data[i + 2] * 0.7 + avg * 0.3;
      }
      return imageData;
    },
  },
];

// Color Filters
export const colorFilters: Filter[] = [
  {
    id: "vintage",
    label: "Vintage",
    emoji: "📷",
    category: "color",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
        data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
        data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
      }
      return imageData;
    },
  },
  {
    id: "bright",
    label: "Bright",
    emoji: "☀️",
    category: "color",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.3);
        data[i + 1] = Math.min(255, data[i + 1] * 1.3);
        data[i + 2] = Math.min(255, data[i + 2] * 1.3);
      }
      return imageData;
    },
  },
  {
    id: "cool",
    label: "Cool",
    emoji: "❄️",
    category: "color",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.max(0, data[i] * 0.9);
        data[i + 1] = Math.max(0, data[i + 1] * 0.95);
        data[i + 2] = Math.min(255, data[i + 2] * 1.15);
      }
      return imageData;
    },
  },
  {
    id: "warm",
    label: "Warm",
    emoji: "🔥",
    category: "color",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.15);
        data[i + 1] = Math.min(255, data[i + 1] * 1.05);
        data[i + 2] = Math.max(0, data[i + 2] * 0.9);
      }
      return imageData;
    },
  },
  {
    id: "sunset",
    label: "Sunset",
    emoji: "🌅",
    category: "color",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.2);
        data[i + 1] = Math.min(255, data[i + 1] * 0.95);
        data[i + 2] = Math.max(0, data[i + 2] * 0.8);
      }
      return imageData;
    },
  },
];

// Artistic Filters
export const artisticFilters: Filter[] = [
  {
    id: "grayscale",
    label: "B&W",
    emoji: "⚫",
    category: "artistic",
    apply: (imageData) => {
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
      }
      return imageData;
    },
  },
  {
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
  },
  {
    id: "contrast",
    label: "Contrast",
    emoji: "⚡",
    category: "artistic",
    apply: (imageData) => {
      const data = imageData.data;
      const factor = 1.5;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, Math.max(0, ((data[i] - 128) * factor) + 128));
        data[i + 1] = Math.min(255, Math.max(0, ((data[i + 1] - 128) * factor) + 128));
        data[i + 2] = Math.min(255, Math.max(0, ((data[i + 2] - 128) * factor) + 128));
      }
      return imageData;
    },
  },
  {
    id: "blur",
    label: "Dream",
    emoji: "💭",
    category: "artistic",
    apply: (imageData) => {
      const data = imageData.data;
      // Soft blur effect by averaging with neighbors
      for (let i = 0; i < data.length; i += 4) {
        if (i > 4 && i < data.length - 4) {
          data[i] = (data[i] + data[i - 4] + data[i + 4]) / 3;
          data[i + 1] = (data[i + 1] + data[i - 3] + data[i + 5]) / 3;
          data[i + 2] = (data[i + 2] + data[i - 2] + data[i + 6]) / 3;
        }
      }
      return imageData;
    },
  },
];

// Combine all filters
export const allFilters = [...beautyFilters, ...colorFilters, ...artisticFilters];

// Helper function to get filter by ID
export const getFilterById = (id: string): Filter | undefined => {
  return allFilters.find((filter) => filter.id === id);
};

// Function for developers to register custom filters
const customFilters: Filter[] = [];

export const registerCustomFilter = (filter: Filter) => {
  customFilters.push(filter);
  console.log(`✅ Custom filter "${filter.label}" registered!`);
};

export const getAllFilters = (): Filter[] => {
  return [...allFilters, ...customFilters];
};
