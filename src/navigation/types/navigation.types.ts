import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabNavigationProp, BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { DrawerNavigationProp, DrawerScreenProps } from '@react-navigation/drawer';
import { CompositeNavigationProp, CompositeScreenProps } from '@react-navigation/native';

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: { redirectTo?: string } | undefined;
  Register: undefined;
};

export type RestaurantParams = {
  restaurantId: string;
  restaurantName: string;
  deliveryTime: string;
  rating: number;
  deliveryPrice: string;
  cuisine: string;
  imageUrl?: string;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  RestaurantDetail: RestaurantParams;
  Cart: undefined;
  ItemDetail: {
    itemId: string;
    itemName: string;
    restaurantId: string;
  };
};

export type SearchStackParamList = {
  SearchScreen: { initialQuery?: string } | undefined;
  SearchResults: { query: string };
};

export type OrdersStackParamList = {
  OrdersScreen: undefined;
  OrderDetail: {
    orderId: string;
    restaurantName: string;
  };
  OrderTracking: {
    orderId: string;
  };
};

export type ProfileDrawerParamList = {
  ProfileScreen: undefined;
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
  Notifications: undefined;
  PaymentMethods: undefined;
};

export type ProfileStackParamList = {
  ProfileDrawer: NavigatorScreenParams<ProfileDrawerParamList>;
  EditProfile: undefined;
  AddressBook: undefined;
};

export type BottomTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Search: NavigatorScreenParams<SearchStackParamList>;
  Orders: NavigatorScreenParams<OrdersStackParamList>;
  Profile: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  MainApp: NavigatorScreenParams<BottomTabParamList>;

  CartModal: undefined;
  NotificationModal: undefined;
};

export type RootStackNavProp = NativeStackNavigationProp<RootStackParamList>;

export type AuthStackNavProp = NativeStackNavigationProp<AuthStackParamList>;
export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type OnboardingScreenProps = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

export type HomeStackNavProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList>,
  CompositeNavigationProp<
    BottomTabNavigationProp<BottomTabParamList>,
    NativeStackNavigationProp<RootStackParamList>
  >
>;

export type HomeScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'HomeScreen'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

export type RestaurantDetailScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'RestaurantDetail'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

export type CartScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'Cart'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

export type SearchScreenProps = CompositeScreenProps<
  NativeStackScreenProps<SearchStackParamList, 'SearchScreen'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

export type OrdersScreenProps = CompositeScreenProps<
  NativeStackScreenProps<OrdersStackParamList, 'OrdersScreen'>,
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

export type ProfileDrawerNavProp = CompositeNavigationProp<
  DrawerNavigationProp<ProfileDrawerParamList>,
  CompositeNavigationProp<
    NativeStackNavigationProp<ProfileStackParamList>,
    CompositeNavigationProp<
      BottomTabNavigationProp<BottomTabParamList>,
      NativeStackNavigationProp<RootStackParamList>
    >
  >
>;

export type ProfileScreenProps = CompositeScreenProps<
  DrawerScreenProps<ProfileDrawerParamList, 'ProfileScreen'>,
  CompositeScreenProps<
    NativeStackScreenProps<ProfileStackParamList>,
    CompositeScreenProps<
      BottomTabScreenProps<BottomTabParamList>,
      NativeStackScreenProps<RootStackParamList>
    >
  >
>;

export type SettingsScreenProps = CompositeScreenProps<
  DrawerScreenProps<ProfileDrawerParamList, 'Settings'>,
  NativeStackScreenProps<ProfileStackParamList>
>;

export type HelpScreenProps = CompositeScreenProps<
  DrawerScreenProps<ProfileDrawerParamList, 'Help'>,
  NativeStackScreenProps<ProfileStackParamList>
>;