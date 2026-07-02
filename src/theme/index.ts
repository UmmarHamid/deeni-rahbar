export const tokens = {
  colors: {
    primary: {
      deepTeal: '#0F4C4C',
      sageGreen: '#6B8F71',
      mossGreen: '#8DAF8A',
    },
    accent: {
      saffronGold: '#D4A017',
      warmSand: '#EAD7B5',
      skyBlue: '#A7C7E7',
      softIndigo: '#5E6FA3',
      copperRose: '#B8735A',
      lavenderMist: '#CAC7E0',
    },
    semantic: {
      success: '#27AE60',
      warning: '#F0B429',
      error: '#E05D5D',
      info: '#4A90E2',
    },
    light: {
      bgMain: '#F6F8FA',
      bgSurface: '#FFFFFF',
      bgSurfaceVariant: '#F1F3F5',
      borderDefault: '#E1E4E8',
      textPrimary: '#1C1F24',
      textSecondary: '#586069',
    },
    dark: {
      bgMain: '#0F1114',
      bgSurface: '#181B22',
      bgSurfaceVariant: '#1F2630',
      borderDefault: '#2A313C',
      textPrimary: '#F5F7FA',
      textSecondary: '#A8B0BC',
    },
  },
  typography: {
    fontFamilies: {
      ui: 'Plus Jakarta Sans',
      arabic: 'Tajawal',
      quranic: 'Amiri Quran',
      system: 'System',
    },
    sizes: {
      caption: 12,
      small: 14,
      body: 16,
      h3: 20,
      h2: 24,
      h1: 28,
      display: 32,
    },
    lineHeights: {
      caption: 16,
      small: 20,
      body: 24,
      h3: 28,
      h2: 32,
      h1: 36,
      display: 40,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
  elevation: {
    level0: {
      shadow: 'none',
      native: {
        elevation: 0,
        shadowOpacity: 0,
      },
    },
    level1: {
      shadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
      native: {
        elevation: 1,
        shadowColor: '#101828',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
    },
    level2: {
      shadow: '0px 4px 8px rgba(16, 24, 40, 0.08)',
      native: {
        elevation: 2,
        shadowColor: '#101828',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
    },
    level3: {
      shadow: '0px 8px 16px rgba(16, 24, 40, 0.10)',
      native: {
        elevation: 3,
        shadowColor: '#101828',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
      },
    },
    level4: {
      shadow: '0px 20px 40px rgba(16, 24, 40, 0.12)',
      native: {
        elevation: 4,
        shadowColor: '#101828',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.12,
        shadowRadius: 40,
      },
    },
  },
  zIndex: {
    base: 0,
    sticky: 100,
    fab: 200,
    navigation: 300,
    sheet: 400,
    modal: 500,
  },
  motion: {
    duration: {
      fast: 150,
      standard: 300,
    },
    easing: {
      standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },
} as const;

export type ThemeTokens = typeof tokens;

type NavigationTheme = {
  dark: boolean;
  colors: {
    primary: string;
    background: string;
    card: string;
    text: string;
    border: string;
    notification: string;
  };
  fonts: {
    regular: {
      fontFamily: string;
      fontWeight: string;
    };
    medium: {
      fontFamily: string;
      fontWeight: string;
    };
    bold: {
      fontFamily: string;
      fontWeight: string;
    };
    heavy: {
      fontFamily: string;
      fontWeight: string;
    };
  };
};

const commonNavigationTheme = {
  fonts: {
    regular: {
      fontFamily: tokens.typography.fontFamilies.system,
      fontWeight: tokens.typography.weights.regular,
    },
    medium: {
      fontFamily: tokens.typography.fontFamilies.system,
      fontWeight: tokens.typography.weights.medium,
    },
    bold: {
      fontFamily: tokens.typography.fontFamilies.system,
      fontWeight: tokens.typography.weights.bold,
    },
    heavy: {
      fontFamily: tokens.typography.fontFamilies.system,
      fontWeight: tokens.typography.weights.bold,
    },
  },
} satisfies Pick<NavigationTheme, 'fonts'>;

export const navigationThemes = {
  light: {
    dark: false,
    colors: {
      primary: tokens.colors.primary.deepTeal,
      background: tokens.colors.light.bgMain,
      card: tokens.colors.light.bgSurface,
      text: tokens.colors.light.textPrimary,
      border: tokens.colors.light.borderDefault,
      notification: tokens.colors.accent.saffronGold,
    },
    ...commonNavigationTheme,
  },
  dark: {
    dark: true,
    colors: {
      primary: tokens.colors.primary.mossGreen,
      background: tokens.colors.dark.bgMain,
      card: tokens.colors.dark.bgSurface,
      text: tokens.colors.dark.textPrimary,
      border: tokens.colors.dark.borderDefault,
      notification: tokens.colors.accent.saffronGold,
    },
    ...commonNavigationTheme,
  },
} satisfies Record<'light' | 'dark', NavigationTheme>;
