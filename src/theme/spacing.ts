export const Spacing = {

  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
  '6xl': 80,

  screenPadding: 16,
  screenPaddingLarge: 24,
  cardPadding: 16,
  cardPaddingSmall: 12,
  sectionGap: 24,
  itemGap: 12,
  inputPadding: 14,
  buttonPadding: 16,
  iconSize: 24,
  iconSizeSmall: 20,
  iconSizeLarge: 32,
  avatarSmall: 36,
  avatarMedium: 48,
  avatarLarge: 72,
  avatarXL: 96,

  tabBarHeight: 64,
  tabBarPaddingBottom: 8,

  headerHeight: 56,

  cardRadiusBase: 16,
  restaurantCardHeight: 200,
  bannerHeight: 160,
  categoryIconSize: 56,
} as const;

export type SpacingKey = keyof typeof Spacing;