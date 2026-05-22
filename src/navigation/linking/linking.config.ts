import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation.types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [
    'foodapp://',
    'https://foodapp.com',
    'https://www.foodapp.com',
  ],

  getPathFromState(state, config) {

    return '';
  },

  config: {
    screens: {
      Auth: {
        screens: {
          Onboarding: 'onboarding',
          Login: 'login',
          Register: 'register',
        },
      },
      MainApp: {
        screens: {

          Home: {
            screens: {
              HomeScreen: 'home',
              RestaurantDetail: {

                path: 'restaurant/:restaurantId',
                parse: {
                  restaurantId: (id: string) => id,
                  rating: (r: string) => parseFloat(r),
                },

                stringify: {
                  restaurantId: (id: string) => id,
                  rating: (r: number) => r.toString(),
                },
              },
              Cart: 'cart',
            },
          },

          Search: {
            screens: {
              SearchScreen: {
                path: 'search',
                parse: {
                  initialQuery: (q: string) => decodeURIComponent(q),
                },
              },
            },
          },

          Orders: {
            screens: {
              OrdersScreen: 'orders',
              OrderDetail: {
                path: 'orders/:orderId',
                parse: {
                  orderId: (id: string) => id,
                },
              },
              OrderTracking: {
                path: 'tracking/:orderId',
              },
            },
          },

          Profile: {
            screens: {
              ProfileDrawer: {
                screens: {
                  ProfileScreen: 'profile',
                  Settings: 'settings',
                  Help: 'help',
                  MyOrders: 'my-orders',
                },
              },
            },
          },
        },
      },
    },
  },
};