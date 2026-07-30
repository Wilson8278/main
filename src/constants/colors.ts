// Dual-brand theme palettes from the Figma "Tutor Partner" design.
//   Light  = "Professional"  -> teal accent, white surfaces
//   Dark   = "Niche"         -> gold accent, near-black surfaces
// Both share the same shape (ThemeColors). `primary` is the theme ACCENT
// (teal/gold); the avatar keeps a constant brand teal via `avatarBg`.

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  bg: string;
  surface: string;
  surfaceAlt: string;
  primary: string; // theme accent (teal in light, gold in dark)
  primaryDark: string;
  onPrimary: string;
  avatarBg: string; // brand teal, constant-ish across themes
  onAvatar: string;
  verified: string;
  verifiedBg: string;
  text: string;
  textMuted: string;
  textFaint: string;
  border: string;
  online: string;
  danger: string;
  badgeBg: string;
  badgeFg: string;
  modeBg: string;
  modeFg: string;
  switchTrack: string;
  segTrack: string; // segmented-control container
  segActive: string; // segmented-control selected pill
  themeName: string; // shown in the Appearance row
}

export const lightColors: ThemeColors = {
  bg: '#F0F1F3',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F3F5',
  primary: '#0E7C66',
  primaryDark: '#0B5F4E',
  onPrimary: '#FFFFFF',
  avatarBg: '#0E7C66',
  onAvatar: '#FFFFFF',
  verified: '#12996A',
  verifiedBg: '#DBF3E7',
  text: '#0F172A',
  textMuted: '#64748B',
  textFaint: '#94A3B8',
  border: '#E8EBEF',
  online: '#22C55E',
  danger: '#DC2626',
  badgeBg: '#FDEBD0',
  badgeFg: '#C07A17',
  modeBg: '#EEF2F6',
  modeFg: '#51607A',
  switchTrack: '#CBD5E1',
  segTrack: '#E7EAEE',
  segActive: '#FFFFFF',
  themeName: 'Light — Professional',
};

export const darkColors: ThemeColors = {
  bg: '#0C0C0D',
  surface: '#1A1A1C',
  surfaceAlt: '#262629',
  primary: '#E9B84C', // Niche gold
  primaryDark: '#C99A2E',
  onPrimary: '#1A1400', // dark text on gold buttons
  avatarBg: '#17A986',
  onAvatar: '#04231B',
  verified: '#3FCB8E',
  verifiedBg: '#15382B',
  text: '#F4F5F5',
  textMuted: '#A0A3A8',
  textFaint: '#6B6E74',
  border: '#2A2A2E',
  online: '#2ED16E',
  danger: '#F87171',
  badgeBg: '#3A2E1A',
  badgeFg: '#E0A94A',
  modeBg: '#26262A',
  modeFg: '#A7AAB0',
  switchTrack: '#3A3A40',
  segTrack: '#141416',
  segActive: '#2C2C30',
  themeName: 'Dark — Niche',
};

const lightSubjects: Record<string, { bg: string; fg: string }> = {
  Mathematics: { bg: '#E6EEFF', fg: '#2C5BE0' },
  'Add Maths': { bg: '#FEF1D6', fg: '#C98A12' },
  Physics: { bg: '#F1E9FE', fg: '#7C3AED' },
  Chemistry: { bg: '#FFE6E9', fg: '#D9435A' },
  Biology: { bg: '#EDE9FE', fg: '#7C3AED' },
  English: { bg: '#DEF7EA', fg: '#12996A' },
};

const darkSubjects: Record<string, { bg: string; fg: string }> = {
  Mathematics: { bg: '#1E2A44', fg: '#7FA6FF' },
  'Add Maths': { bg: '#3A2E17', fg: '#E7B75A' },
  Physics: { bg: '#2C2444', fg: '#B98CFF' },
  Chemistry: { bg: '#3A1F26', fg: '#F58AA0' },
  Biology: { bg: '#291F44', fg: '#B98CFF' },
  English: { bg: '#14342A', fg: '#57D6A0' },
};

export const getSubjectColor = (subject: string, isDark: boolean) => {
  const map = isDark ? darkSubjects : lightSubjects;
  const fallback = isDark
    ? { bg: '#26262A', fg: '#A7AAB0' }
    : { bg: '#EEF2F6', fg: '#51607A' };
  return map[subject] ?? fallback;
};

// Uniform colour for booked sessions shown on the Schedule (always purple).
export const getSessionColor = (isDark: boolean) =>
  isDark ? { bg: '#2C2444', fg: '#B98CFF' } : { bg: '#F1E9FE', fg: '#7C3AED' };
