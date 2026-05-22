import { createDrawerNavigator } from "@react-navigation/drawer";
import React from "react";
import { HelpScreen } from "../../features/profile/HelpScreen";
import { ProfileScreen } from "../../features/profile/ProfileScreen";
import { SettingsScreen } from "../../features/profile/SettingsScreen";
import { Colors } from "../../theme";
import { ProfileDrawerParamList } from "../types/navigation.types";

const Drawer = createDrawerNavigator<ProfileDrawerParamList>();

export const ProfileDrawer: React.FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: Colors.background },
        drawerActiveTintColor: Colors.primary,
        drawerInactiveTintColor: Colors.textSecondary,
      }}
    >
      <Drawer.Screen name="ProfileScreen" component={ProfileScreen} options={{ title: "My Profile" }} />
      
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name="Help" component={HelpScreen} options={{ title: "Help & Support" }} />
    </Drawer.Navigator>
  );
};
