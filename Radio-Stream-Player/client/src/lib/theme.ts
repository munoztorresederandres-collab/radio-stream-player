export type ThemeColor = {
  name: string;
  value: string;
};

export const THEME_COLORS: ThemeColor[] = [
  { name: 'Yellow (Default)', value: '47 100% 50%' }, // #FFD700
  { name: 'Electric Blue', value: '210 100% 55%' },   // #1A8CFF
  { name: 'Neon Pink', value: '320 100% 55%' },       // #FF1A8C
  { name: 'Toxic Green', value: '142 76% 50%' },      // #1EE05A
  { name: 'Crimson Red', value: '350 100% 55%' },     // #FF1A33
  { name: 'Cyber Purple', value: '270 100% 60%' },    // #9933FF
];

export const DEFAULT_THEME_COLOR = THEME_COLORS[0];
