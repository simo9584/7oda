// Theme System - Advanced Glassmorphism with Mesh Gradients
export type ThemeName =
  | "holographic-soft"
  | "deep-space"
  | "emerald-crystal"
  | "iridescent-ocean"
  | "vibrant-cyberpunk"
  | "volcanic-flare"
  | "sunset-aurora"
  | "mint-frost"
  | "royal-purple"
  | "crimson-nights"

export interface Theme {
  name: ThemeName
  displayName: string
  displayNameAr: string
  description: string
  descriptionAr: string
  colors: {
    background: string
    foreground: string
    card: string
    cardForeground: string
    primary: string
    primaryForeground: string
    secondary: string
    secondaryForeground: string
    accent: string
    accentForeground: string
    muted: string
    mutedForeground: string
    border: string
    ring: string
  }
  meshGradient: {
    color1: string
    color2: string
    color3: string
    color4: string
  }
  effects: {
    glassBlur: string
    glassOpacity: string
    glowColor: string
    glowIntensity: string
    borderGradient: string
    saturation: string
  }
}

export const themes: Record<ThemeName, Theme> = {
  "holographic-soft": {
    name: "holographic-soft",
    displayName: "Holographic Soft Glass",
    displayNameAr: "الزجاج الناعم المتدرج",
    description: "Soft pearl white with lavender and sky blue mesh - Calm and ethereal",
    descriptionAr: "أبيض لؤلؤي ناعم مع خزامي وأزرق سماوي - هادئ وأثيري",
    colors: {
      background: "oklch(0.98 0.02 270)",
      foreground: "oklch(0.15 0.03 270)",
      card: "oklch(0.99 0.01 270 / 0.4)",
      cardForeground: "oklch(0.15 0.03 270)",
      primary: "oklch(0.68 0.18 280)",
      primaryForeground: "oklch(0.99 0 0)",
      secondary: "oklch(0.85 0.12 240)",
      secondaryForeground: "oklch(0.15 0.03 270)",
      accent: "oklch(0.88 0.10 320)",
      accentForeground: "oklch(0.15 0.03 270)",
      muted: "oklch(0.94 0.04 270)",
      mutedForeground: "oklch(0.52 0.06 270)",
      border: "oklch(0.92 0.06 270 / 0.5)",
      ring: "oklch(0.68 0.18 280)",
    },
    meshGradient: {
      color1: "oklch(0.98 0.04 270)",
      color2: "oklch(0.92 0.12 285)",
      color3: "oklch(0.88 0.15 240)",
      color4: "oklch(0.96 0.06 260)",
    },
    effects: {
      glassBlur: "16px",
      glassOpacity: "0.4",
      glowColor: "oklch(0.75 0.20 320 / 0.3)",
      glowIntensity: "0.3",
      borderGradient: "linear-gradient(135deg, oklch(0.99 0.02 270 / 0.5) 0%, oklch(0.85 0.15 280 / 0.3) 100%)",
      saturation: "100%",
    },
  },
  "deep-space": {
    name: "deep-space",
    displayName: "Deep Space Nebula",
    displayNameAr: "سديم الفضاء العميق",
    description: "Midnight black with deep purple and neon cyan - Professional and mysterious",
    descriptionAr: "أسود منتصف الليل مع بنفسجي عميق وسماوي نيون - احترافي وغامض",
    colors: {
      background: "oklch(0.08 0.02 280)",
      foreground: "oklch(0.95 0.03 280)",
      card: "oklch(0.12 0.04 280 / 0.2)",
      cardForeground: "oklch(0.95 0.03 280)",
      primary: "oklch(0.55 0.28 285)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.22 0.10 280)",
      secondaryForeground: "oklch(0.95 0.03 280)",
      accent: "oklch(0.72 0.24 195)",
      accentForeground: "oklch(0.08 0.02 280)",
      muted: "oklch(0.18 0.05 280)",
      mutedForeground: "oklch(0.62 0.08 280)",
      border: "oklch(0.28 0.12 280 / 0.45)",
      ring: "oklch(0.55 0.28 285)",
    },
    meshGradient: {
      color1: "oklch(0.08 0.02 280)",
      color2: "oklch(0.15 0.15 285)",
      color3: "oklch(0.12 0.08 270)",
      color4: "oklch(0.18 0.12 195)",
    },
    effects: {
      glassBlur: "16px",
      glassOpacity: "0.2",
      glowColor: "oklch(0.65 0.28 195 / 0.5)",
      glowIntensity: "0.5",
      borderGradient: "linear-gradient(135deg, oklch(0.72 0.24 195) 0%, oklch(0.55 0.28 285) 100%)",
      saturation: "100%",
    },
  },
  "emerald-crystal": {
    name: "emerald-crystal",
    displayName: "Emerald Crystal",
    displayNameAr: "كريستال الزمرد",
    description: "Dark emerald with lime green and gold accents - Rich and luxurious",
    descriptionAr: "زمردي غامق مع أخضر ليموني ولمسات ذهبية - غني وفاخر",
    colors: {
      background: "oklch(0.12 0.08 155)",
      foreground: "oklch(0.96 0.03 155)",
      card: "oklch(0.18 0.10 155 / 0.25)",
      cardForeground: "oklch(0.96 0.03 155)",
      primary: "oklch(0.65 0.24 155)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.28 0.16 150)",
      secondaryForeground: "oklch(0.96 0.03 155)",
      accent: "oklch(0.78 0.18 95)",
      accentForeground: "oklch(0.12 0.08 155)",
      muted: "oklch(0.22 0.10 155)",
      mutedForeground: "oklch(0.68 0.12 155)",
      border: "oklch(0.32 0.16 155 / 0.45)",
      ring: "oklch(0.65 0.24 155)",
    },
    meshGradient: {
      color1: "oklch(0.12 0.08 155)",
      color2: "oklch(0.20 0.18 150)",
      color3: "oklch(0.25 0.22 160)",
      color4: "oklch(0.30 0.15 100)",
    },
    effects: {
      glassBlur: "16px",
      glassOpacity: "0.25",
      glowColor: "oklch(0.75 0.20 95 / 0.4)",
      glowIntensity: "0.4",
      borderGradient: "linear-gradient(135deg, oklch(0.70 0.22 160) 0%, oklch(0.78 0.18 95) 100%)",
      saturation: "150%",
    },
  },
  "iridescent-ocean": {
    name: "iridescent-ocean",
    displayName: "Iridescent Ocean",
    displayNameAr: "المحيط المتلألئ",
    description: "Deep navy with turquoise and teal waves - Calm and deep",
    descriptionAr: "أزرق داكن مع فيروزي وأمواج زرقاء مخضرة - هادئ وعميق",
    colors: {
      background: "oklch(0.10 0.06 235)",
      foreground: "oklch(0.96 0.03 235)",
      card: "oklch(0.16 0.08 235 / 0.25)",
      cardForeground: "oklch(0.96 0.03 235)",
      primary: "oklch(0.62 0.22 235)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.26 0.14 230)",
      secondaryForeground: "oklch(0.96 0.03 235)",
      accent: "oklch(0.70 0.20 185)",
      accentForeground: "oklch(0.10 0.06 235)",
      muted: "oklch(0.20 0.08 235)",
      mutedForeground: "oklch(0.66 0.10 235)",
      border: "oklch(0.30 0.14 235 / 0.45)",
      ring: "oklch(0.62 0.22 235)",
    },
    meshGradient: {
      color1: "oklch(0.10 0.06 235)",
      color2: "oklch(0.18 0.16 240)",
      color3: "oklch(0.22 0.20 185)",
      color4: "oklch(0.15 0.12 220)",
    },
    effects: {
      glassBlur: "20px",
      glassOpacity: "0.25",
      glowColor: "oklch(0.70 0.20 185 / 0.35)",
      glowIntensity: "0.35",
      borderGradient: "linear-gradient(135deg, oklch(0.85 0.10 235 / 0.4) 0%, oklch(0.92 0.08 185 / 0.3) 100%)",
      saturation: "100%",
    },
  },
  "vibrant-cyberpunk": {
    name: "vibrant-cyberpunk",
    displayName: "Vibrant Cyberpunk",
    displayNameAr: "سايبربانك النيون",
    description: "Dark violet with magenta and electric blue - Futuristic and energetic",
    descriptionAr: "بنفسجي غامق مع قرمزي وأزرق كهربائي - مستقبلي ومفعم بالطاقة",
    colors: {
      background: "oklch(0.09 0.06 295)",
      foreground: "oklch(0.96 0.04 295)",
      card: "oklch(0.14 0.08 295 / 0.2)",
      cardForeground: "oklch(0.96 0.04 295)",
      primary: "oklch(0.58 0.30 320)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.24 0.14 290)",
      secondaryForeground: "oklch(0.96 0.04 295)",
      accent: "oklch(0.68 0.28 240)",
      accentForeground: "oklch(0.09 0.06 295)",
      muted: "oklch(0.19 0.08 295)",
      mutedForeground: "oklch(0.64 0.12 295)",
      border: "oklch(0.28 0.16 295 / 0.45)",
      ring: "oklch(0.58 0.30 320)",
    },
    meshGradient: {
      color1: "oklch(0.09 0.06 295)",
      color2: "oklch(0.16 0.20 320)",
      color3: "oklch(0.14 0.18 285)",
      color4: "oklch(0.20 0.22 240)",
    },
    effects: {
      glassBlur: "14px",
      glassOpacity: "0.2",
      glowColor: "oklch(0.65 0.30 320 / 0.6)",
      glowIntensity: "0.6",
      borderGradient: "linear-gradient(135deg, oklch(0.58 0.30 320) 0%, oklch(0.68 0.28 240) 100%)",
      saturation: "120%",
    },
  },
  "volcanic-flare": {
    name: "volcanic-flare",
    displayName: "Volcanic Flare",
    displayNameAr: "اللهب البركاني",
    description: "Deep charcoal with blood red and burnt orange - Intense and powerful",
    descriptionAr: "فحمي عميق مع أحمر دموي وبرتقالي محروق - مكثف وقوي",
    colors: {
      background: "oklch(0.11 0.06 25)",
      foreground: "oklch(0.96 0.03 25)",
      card: "oklch(0.16 0.08 25 / 0.25)",
      cardForeground: "oklch(0.96 0.03 25)",
      primary: "oklch(0.52 0.28 25)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.26 0.16 20)",
      secondaryForeground: "oklch(0.96 0.03 25)",
      accent: "oklch(0.65 0.24 45)",
      accentForeground: "oklch(0.11 0.06 25)",
      muted: "oklch(0.21 0.10 25)",
      mutedForeground: "oklch(0.66 0.12 25)",
      border: "oklch(0.30 0.16 25 / 0.45)",
      ring: "oklch(0.52 0.28 25)",
    },
    meshGradient: {
      color1: "oklch(0.11 0.06 25)",
      color2: "oklch(0.18 0.20 25)",
      color3: "oklch(0.22 0.24 15)",
      color4: "oklch(0.26 0.18 45)",
    },
    effects: {
      glassBlur: "16px",
      glassOpacity: "0.25",
      glowColor: "oklch(0.60 0.26 25 / 0.5)",
      glowIntensity: "0.5",
      borderGradient: "linear-gradient(135deg, oklch(0.52 0.28 25) 0%, oklch(0.65 0.24 45) 100%)",
      saturation: "110%",
    },
  },
  "sunset-aurora": {
    name: "sunset-aurora",
    displayName: "Sunset Aurora",
    displayNameAr: "شفق الغروب",
    description: "Warm sunset with pink, coral and golden rays - Romantic and inspiring",
    descriptionAr: "غروب دافئ مع وردي ومرجاني وأشعة ذهبية - رومانسي وملهم",
    colors: {
      background: "oklch(0.13 0.06 35)",
      foreground: "oklch(0.96 0.03 35)",
      card: "oklch(0.18 0.08 35 / 0.25)",
      cardForeground: "oklch(0.96 0.03 35)",
      primary: "oklch(0.60 0.24 355)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.28 0.16 25)",
      secondaryForeground: "oklch(0.96 0.03 35)",
      accent: "oklch(0.72 0.20 65)",
      accentForeground: "oklch(0.13 0.06 35)",
      muted: "oklch(0.23 0.10 35)",
      mutedForeground: "oklch(0.68 0.12 35)",
      border: "oklch(0.32 0.16 35 / 0.45)",
      ring: "oklch(0.60 0.24 355)",
    },
    meshGradient: {
      color1: "oklch(0.13 0.06 35)",
      color2: "oklch(0.22 0.22 355)",
      color3: "oklch(0.28 0.18 15)",
      color4: "oklch(0.32 0.16 65)",
    },
    effects: {
      glassBlur: "18px",
      glassOpacity: "0.28",
      glowColor: "oklch(0.65 0.24 355 / 0.45)",
      glowIntensity: "0.45",
      borderGradient: "linear-gradient(135deg, oklch(0.60 0.24 355) 0%, oklch(0.72 0.20 65) 100%)",
      saturation: "115%",
    },
  },

  "mint-frost": {
    name: "mint-frost",
    displayName: "Mint Frost",
    displayNameAr: "صقيع النعناع",
    description: "Cool mint with icy blue and silver shimmer - Fresh and clean",
    descriptionAr: "نعناع بارد مع أزرق جليدي وبريق فضي - منعش ونظيف",
    colors: {
      background: "oklch(0.95 0.04 165)",
      foreground: "oklch(0.18 0.04 165)",
      card: "oklch(0.98 0.02 165 / 0.45)",
      cardForeground: "oklch(0.18 0.04 165)",
      primary: "oklch(0.62 0.20 170)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.82 0.12 175)",
      secondaryForeground: "oklch(0.18 0.04 165)",
      accent: "oklch(0.75 0.14 200)",
      accentForeground: "oklch(0.18 0.04 165)",
      muted: "oklch(0.88 0.06 165)",
      mutedForeground: "oklch(0.48 0.08 165)",
      border: "oklch(0.85 0.08 165 / 0.5)",
      ring: "oklch(0.62 0.20 170)",
    },
    meshGradient: {
      color1: "oklch(0.95 0.04 165)",
      color2: "oklch(0.88 0.14 170)",
      color3: "oklch(0.82 0.18 175)",
      color4: "oklch(0.90 0.10 200)",
    },
    effects: {
      glassBlur: "14px",
      glassOpacity: "0.45",
      glowColor: "oklch(0.70 0.18 170 / 0.35)",
      glowIntensity: "0.35",
      borderGradient: "linear-gradient(135deg, oklch(0.95 0.04 165 / 0.6) 0%, oklch(0.82 0.14 175 / 0.4) 100%)",
      saturation: "105%",
    },
  },

  "royal-purple": {
    name: "royal-purple",
    displayName: "Royal Purple",
    displayNameAr: "الأرجواني الملكي",
    description: "Deep royal purple with indigo and gold accents - Majestic and elegant",
    descriptionAr: "أرجواني ملكي عميق مع نيلي ولمسات ذهبية - فخم وأنيق",
    colors: {
      background: "oklch(0.10 0.08 295)",
      foreground: "oklch(0.96 0.03 295)",
      card: "oklch(0.15 0.10 295 / 0.25)",
      cardForeground: "oklch(0.96 0.03 295)",
      primary: "oklch(0.50 0.26 295)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.25 0.16 290)",
      secondaryForeground: "oklch(0.96 0.03 295)",
      accent: "oklch(0.70 0.18 75)",
      accentForeground: "oklch(0.10 0.08 295)",
      muted: "oklch(0.20 0.10 295)",
      mutedForeground: "oklch(0.65 0.12 295)",
      border: "oklch(0.28 0.16 295 / 0.45)",
      ring: "oklch(0.50 0.26 295)",
    },
    meshGradient: {
      color1: "oklch(0.10 0.08 295)",
      color2: "oklch(0.18 0.24 300)",
      color3: "oklch(0.22 0.20 285)",
      color4: "oklch(0.26 0.14 75)",
    },
    effects: {
      glassBlur: "16px",
      glassOpacity: "0.25",
      glowColor: "oklch(0.55 0.26 295 / 0.5)",
      glowIntensity: "0.5",
      borderGradient: "linear-gradient(135deg, oklch(0.50 0.26 295) 0%, oklch(0.70 0.18 75) 100%)",
      saturation: "125%",
    },
  },

  "crimson-nights": {
    name: "crimson-nights",
    displayName: "Crimson Nights",
    displayNameAr: "ليالي قرمزية",
    description: "Dark burgundy with deep rose and wine red - Sophisticated and warm",
    descriptionAr: "عنابي داكن مع وردي عميق وأحمر نبيذي - راقي ودافئ",
    colors: {
      background: "oklch(0.12 0.08 355)",
      foreground: "oklch(0.96 0.03 355)",
      card: "oklch(0.17 0.10 355 / 0.25)",
      cardForeground: "oklch(0.96 0.03 355)",
      primary: "oklch(0.48 0.24 355)",
      primaryForeground: "oklch(0.98 0 0)",
      secondary: "oklch(0.27 0.16 350)",
      secondaryForeground: "oklch(0.96 0.03 355)",
      accent: "oklch(0.65 0.20 15)",
      accentForeground: "oklch(0.12 0.08 355)",
      muted: "oklch(0.22 0.10 355)",
      mutedForeground: "oklch(0.66 0.12 355)",
      border: "oklch(0.30 0.16 355 / 0.45)",
      ring: "oklch(0.48 0.24 355)",
    },
    meshGradient: {
      color1: "oklch(0.12 0.08 355)",
      color2: "oklch(0.20 0.22 350)",
      color3: "oklch(0.24 0.18 340)",
      color4: "oklch(0.28 0.16 15)",
    },
    effects: {
      glassBlur: "16px",
      glassOpacity: "0.25",
      glowColor: "oklch(0.55 0.24 355 / 0.45)",
      glowIntensity: "0.45",
      borderGradient: "linear-gradient(135deg, oklch(0.48 0.24 355) 0%, oklch(0.65 0.20 15) 100%)",
      saturation: "120%",
    },
  },
}

export function getTheme(name: ThemeName): Theme {
  return themes[name]
}

export function getAllThemes(): Theme[] {
  return Object.values(themes)
}
