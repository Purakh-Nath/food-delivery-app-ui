export const Radius = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 8,
  base: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  full: 9999,

  button: 12,
  buttonSmall: 8,
  buttonPill: 9999,
  card: 16,
  cardLarge: 20,
  input: 12,
  chip: 9999,
  badge: 9999,
  avatar: 9999,
  modal: 24,
  bottomSheet: 24,
  image: 12,
  imageLarge: 16,
} as const;

export type RadiusKey = keyof typeof Radius;