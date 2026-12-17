import { Appearance } from 'react-native';

// Forest green + warm cream, with a terracotta accent.
const light = {
  brand50: '#eef5f0',
  brand100: '#dcebe1',
  brand500: '#3f7a64',
  brand600: '#2f5d50',
  brand700: '#244a40',
  brand900: '#16302a',
  bg: '#fbf8f1',
  surface: '#ffffff',
  border: '#e8e2d4',
  text: '#1f2a26',
  textMuted: '#5a6761',
  textFaint: '#66726c',
  success: '#2f7d5d',
  successBg: '#dcf1e6',
  warning: '#a8681a',
  warningBg: '#fbefd2',
  danger: '#b94434',
  dangerBg: '#fbe4df',
  info: '#2f6f8f',
  infoBg: '#dfeef5',
  neutralBg: '#f1ede2',
  heroStart: '#16302a',
  heroMid: '#2f5d50',
  heroEnd: '#101c18',
  onHeroMuted: '#cfe3d8',
  heroAccent: '#efb795',
  heroBorder: '#d9825b',
};

type Palette = typeof light;

const dark: Palette = {
  brand50: '#1a2b26',
  brand100: '#223a33',
  brand500: '#6fb59a',
  brand600: '#36806a',
  brand700: '#8fcdb5',
  brand900: '#e8f1ec',
  bg: '#101614',
  surface: '#172019',
  border: '#2a3a33',
  text: '#e8efe9',
  textMuted: '#a6b8ae',
  textFaint: '#7f9187',
  success: '#5fcf9f',
  successBg: '#14392b',
  warning: '#f0b95a',
  warningBg: '#3f3213',
  danger: '#f08a7a',
  dangerBg: '#4a2019',
  info: '#7cc0dc',
  infoBg: '#173543',
  neutralBg: '#1e2a24',
  heroStart: '#16302a',
  heroMid: '#2f5d50',
  heroEnd: '#101c18',
  onHeroMuted: '#cfe3d8',
  heroAccent: '#efb795',
  heroBorder: '#d9825b',
};

// The palette follows the device appearance when the app starts; styles are created once per launch.
export const isDark = Appearance.getColorScheme() === 'dark';
export const colors: Palette = isDark ? dark : light;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const;

export type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export const toneColors: Record<Tone, { fg: string; bg: string }> = {
  success: { fg: colors.success, bg: colors.successBg },
  warning: { fg: colors.warning, bg: colors.warningBg },
  danger: { fg: colors.danger, bg: colors.dangerBg },
  info: { fg: colors.info, bg: colors.infoBg },
  neutral: { fg: colors.textMuted, bg: colors.neutralBg },
};

export const shadow = {
  shadowColor: '#16302a',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
} as const;
