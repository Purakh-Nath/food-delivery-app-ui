import { Platform, ViewStyle } from 'react-native';

type ShadowStyle = Pick<
  ViewStyle,
  'shadowColor' | 'shadowOffset' | 'shadowOpacity' | 'shadowRadius' | 'elevation'
>;

const createShadow = (
  color: string,
  offsetY: number,
  opacity: number,
  radius: number,
  elevation: number
): ShadowStyle => ({
  shadowColor: color,
  shadowOffset: { width: 0, height: offsetY },
  shadowOpacity: opacity,
  shadowRadius: radius,
  elevation,
});

export const Shadows = {
  none: {} as ShadowStyle,

  xs: createShadow('#1F2937', 1, 0.04, 2, 1),
  sm: createShadow('#1F2937', 2, 0.06, 4, 2),
  md: createShadow('#1F2937', 4, 0.08, 8, 4),
  base: createShadow('#1F2937', 6, 0.10, 12, 6),
  lg: createShadow('#1F2937', 8, 0.12, 16, 8),
  xl: createShadow('#1F2937', 12, 0.15, 24, 12),
  '2xl': createShadow('#1F2937', 20, 0.18, 32, 20),

  primary: createShadow('#F97316', 4, 0.25, 12, 6),
  primaryLarge: createShadow('#F97316', 8, 0.30, 20, 10),

  card: createShadow('#1F2937', 2, 0.06, 8, 3),
  cardHover: createShadow('#1F2937', 6, 0.12, 16, 8),

  tabBar: Platform.select({
    ios: createShadow('#1F2937', -4, 0.08, 12, 0),
    android: createShadow('#1F2937', -2, 0.1, 8, 8),
    default: createShadow('#1F2937', -4, 0.08, 12, 8),
  }) as ShadowStyle,

  button: createShadow('#F97316', 4, 0.3, 8, 6),
  input: createShadow('#1F2937', 1, 0.04, 3, 1),
  modal: createShadow('#000000', 8, 0.2, 32, 20),
} as const;