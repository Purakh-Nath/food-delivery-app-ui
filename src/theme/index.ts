export { Colors } from './colors';
export { Spacing } from './spacing';
export { FontFamily, FontSize, FontWeight, LineHeight, TextStyles } from './typography';
export { Radius } from './radius';
export { Shadows } from './shadows';

import { Colors } from './colors';
import { Spacing } from './spacing';
import { FontFamily, FontSize, FontWeight, LineHeight, TextStyles } from './typography';
import { Radius } from './radius';
import { Shadows } from './shadows';

export const Theme = {
  colors: Colors,
  spacing: Spacing,
  fontFamily: FontFamily,
  fontSize: FontSize,
  fontWeight: FontWeight,
  lineHeight: LineHeight,
  textStyles: TextStyles,
  radius: Radius,
  shadows: Shadows,
} as const;

export type AppTheme = typeof Theme;