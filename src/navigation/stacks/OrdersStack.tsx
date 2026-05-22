import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { OrdersScreen } from "../../features/orders/OrdersScreen";
import { Colors } from "../../theme";
import { OrdersStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<OrdersStackParamList>();

export const OrdersStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: Colors.background },
        headerShown: false,
      }}
    >
      <Stack.Screen name="OrdersScreen" component={OrdersScreen} />
    </Stack.Navigator>
  );
};
