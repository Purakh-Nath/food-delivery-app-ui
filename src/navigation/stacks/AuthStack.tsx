import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { LoginScreen } from "../../features/auth/LoginScreen";
import { OnboardingScreen } from "../../features/onboarding/OnboardingScreen";
import { Colors } from "../../theme";
import { AuthStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
      }}
    >
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{
          animationTypeForReplace: "pop",
        }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          animation: "fade",
        }}
      />
    </Stack.Navigator>
  );
};
