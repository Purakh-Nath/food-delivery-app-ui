import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Switch,
    Text,
    View
} from "react-native";
import { Card } from "../../components/ui/Card";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Colors, FontSize, Spacing } from "../../theme";

interface SettingItem {
  id: string;
  label: string;
  description?: string;
  type: "toggle" | "action";
  value?: boolean;
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize["3xl"],
    fontWeight: "700" as any,
    color: Colors.textPrimary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.sm,
    fontWeight: "700" as any,
    color: Colors.textTertiary,
    textTransform: "uppercase",
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingLabel: {
    flex: 1,
  },
  settingLabelText: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  settingDescription: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
  },
  toggle: {
    marginLeft: Spacing.md,
  },
  arrow: {
    marginLeft: Spacing.md,
  },
});

export const SettingsScreen: React.FC = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    pushNotifications: true,
    orderUpdates: true,
    deals: false,
    darkMode: false,
    savePaymentInfo: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const notificationSettings: SettingItem[] = [
    {
      id: "1",
      label: "Push Notifications",
      description: "Get notified about orders",
      type: "toggle",
      value: settings.pushNotifications,
    },
    {
      id: "2",
      label: "Order Updates",
      description: "Receive real-time delivery updates",
      type: "toggle",
      value: settings.orderUpdates,
    },
    {
      id: "3",
      label: "Promotional Deals",
      description: "Get offers and special deals",
      type: "toggle",
      value: settings.deals,
    },
  ];

  const appSettings: SettingItem[] = [
    {
      id: "4",
      label: "Dark Mode",
      description: "Coming soon",
      type: "toggle",
      value: settings.darkMode,
    },
    {
      id: "5",
      label: "Save Payment Info",
      description: "Store payment methods for faster checkout",
      type: "toggle",
      value: settings.savePaymentInfo,
    },
  ];

  const otherSettings: SettingItem[] = [
    {
      id: "6",
      label: "About FoodApp",
      type: "action",
    },
    {
      id: "7",
      label: "Privacy Policy",
      type: "action",
    },
    {
      id: "8",
      label: "Terms of Service",
      type: "action",
    },
    {
      id: "9",
      label: "Contact Support",
      type: "action",
    },
  ];

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Card variant="outlined" padding={false}>
          {notificationSettings.map((setting, index) => (
            <View
              key={setting.id}
              style={[
                styles.settingItem,
                index === notificationSettings.length - 1 &&
                  styles.settingItemLast,
              ]}
            >
              <View style={styles.settingLabel}>
                <Text style={styles.settingLabelText}>{setting.label}</Text>
                {setting.description && (
                  <Text style={styles.settingDescription}>
                    {setting.description}
                  </Text>
                )}
              </View>
              {setting.type === "toggle" && (
                <Switch
                  style={styles.toggle}
                  value={setting.value || false}
                  onValueChange={() =>
                    handleToggle(
                      ["pushNotifications", "orderUpdates", "deals"][
                        notificationSettings.indexOf(setting)
                      ] as any,
                    )
                  }
                  trackColor={{
                    false: Colors.border,
                    true: Colors.primaryLight,
                  }}
                  thumbColor={
                    setting.value ? Colors.primary : Colors.textTertiary
                  }
                />
              )}
            </View>
          ))}
        </Card>
      </View>

      {/* App Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App</Text>
        <Card variant="outlined" padding={false}>
          {appSettings.map((setting, index) => (
            <View
              key={setting.id}
              style={[
                styles.settingItem,
                index === appSettings.length - 1 && styles.settingItemLast,
              ]}
            >
              <View style={styles.settingLabel}>
                <Text style={styles.settingLabelText}>{setting.label}</Text>
                {setting.description && (
                  <Text style={styles.settingDescription}>
                    {setting.description}
                  </Text>
                )}
              </View>
              {setting.type === "toggle" && (
                <Switch
                  style={styles.toggle}
                  value={setting.value || false}
                  onValueChange={() =>
                    handleToggle(
                      ["darkMode", "savePaymentInfo"][
                        appSettings.indexOf(setting)
                      ] as any,
                    )
                  }
                  trackColor={{
                    false: Colors.border,
                    true: Colors.primaryLight,
                  }}
                  thumbColor={
                    setting.value ? Colors.primary : Colors.textTertiary
                  }
                  disabled={setting.id === "4"}
                />
              )}
            </View>
          ))}
        </Card>
      </View>

      {/* Other */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Other</Text>
        <Card variant="outlined" padding={false}>
          {otherSettings.map((setting, index) => (
            <Pressable
              key={setting.id}
              style={[
                styles.settingItem,
                index === otherSettings.length - 1 && styles.settingItemLast,
              ]}
            >
              <View style={styles.settingLabel}>
                <Text style={styles.settingLabelText}>{setting.label}</Text>
              </View>
              {setting.type === "action" && (
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.textTertiary}
                  style={styles.arrow}
                />
              )}
            </Pressable>
          ))}
        </Card>
      </View>
    </ScreenContainer>
  );
};
