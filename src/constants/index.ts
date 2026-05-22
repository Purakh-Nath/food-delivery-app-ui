
export const STORAGE_KEYS = {
  AUTH_USER: '@foodapp/auth_user',
  CART: '@foodapp/cart',
  ONBOARDING_COMPLETE: '@foodapp/onboarding_complete',
  THEME: '@foodapp/theme',
  RECENT_SEARCHES: '@foodapp/recent_searches',
  SELECTED_ADDRESS: '@foodapp/selected_address',
} as const;

export const PAGE_SIZE = 10;

export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 350,
  verySlow: 500,
} as const;

export const TAB_BAR_HEIGHT = 64;

export const CATEGORIES = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'thali', name: 'Thali', emoji: '🍛' },
  { id: 'paneer', name: 'Paneer', emoji: '🧀' },
  { id: 'dosai', name: 'Dosai', emoji: '🥞' },
  { id: 'biryani', name: 'Biryani', emoji: '🥘' },
  { id: 'chaat', name: 'Chaat', emoji: '🥟' },
  { id: 'snacks', name: 'Snacks', emoji: '🥨' },
  { id: 'sweets', name: 'Sweets', emoji: '🍯' },
  { id: 'beverages', name: 'Beverages', emoji: '🥤' },
  { id: 'chinese', name: 'Desi Chinese', emoji: '🍜' },
] as const;

export const TRENDING_SEARCHES = [
  'Biryani near me',
  'Masala Dosa',
  'Paneer Butter Masala',
  'Pure Veg',
  'Chaat',
  'Sweets',
  'Thali',
  'Hakka Noodles',
];

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  ON_THE_WAY: 'on_the_way',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];