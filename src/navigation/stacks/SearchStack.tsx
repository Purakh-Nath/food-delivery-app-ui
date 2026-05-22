import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { SearchScreen } from "../../features/search/SearchScreen";
import { Colors } from "../../theme";
import { SearchStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<SearchStackParamList>();

export const SearchStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: Colors.background },
        headerShown: false,
      }}
    >
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
    </Stack.Navigator>
  );
};
