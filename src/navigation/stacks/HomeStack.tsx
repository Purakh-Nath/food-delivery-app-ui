import { Ionicons } from "@expo/vector-icons";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Pressable } from "react-native";
import { CartScreen } from "../../features/cart/CartScreen";
import { HomeScreen } from "../../features/home/HomeScreen";
import { RestaurantScreen } from "../../features/restaurant/RestaurantScreen";
import { Colors, FontSize, FontWeight } from "../../theme";
import { HomeStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: Colors.background },
        headerShadowVisible: false,
        headerTintColor: Colors.primary,
        headerTitleStyle: {
          fontSize: FontSize.lg,
          fontWeight: FontWeight.bold as any,
          color: Colors.textPrimary,
        },
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="RestaurantDetail"
        component={RestaurantScreen}
        options={({ navigation }) => ({
          title: "",
          headerLeft: () => (
            <Pressable onPress={() => navigation.goBack()}>
              <Ionicons
                name="arrow-back"
                size={24}
                color={Colors.textPrimary}
              />
            </Pressable>
          ),
        })}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: "Your Cart",
          headerBackTitle: "Back",
        }}
      />
    </Stack.Navigator>
  );
};
