import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Colors } from "../../theme";
import { ProfileDrawer } from "../drawer/ProfileDrawer";
import { ProfileStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export const ProfileStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: Colors.background },
        headerShown: false,
      }}
    >
      <Stack.Screen name="ProfileDrawer" component={ProfileDrawer} />
    </Stack.Navigator>
  );
};

