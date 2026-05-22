import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { useAuth } from "../../context/AuthContext";
import { Colors, FontSize, Spacing } from "../../theme";

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  onPress: () => void;
}

const styles = StyleSheet.create({
  profileCard: {
    marginBottom: Spacing.xl,
    alignItems: "center",
    width: "100%",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: Spacing.md,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 40,
  },
  name: {
    fontSize: FontSize.xl,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stat: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
  },
  statValue: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.primary,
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
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    marginRight: Spacing.lg,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  menuValue: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
  },
  menuArrow: {
    marginLeft: Spacing.md,
  },
  dangerButton: {
    marginVertical: Spacing.xl,
  },
});

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  const menuItems: MenuItem[] = [
    {
      id: "1",
      label: "My Orders",
      icon: "receipt",
      onPress: () => {},
    },
    {
      id: "2",
      label: "Addresses",
      icon: "location",
      onPress: () => {},
    },
    {
      id: "3",
      label: "Payment Methods",
      icon: "card",
      onPress: () => {},
    },
    {
      id: "4",
      label: "Favorites",
      icon: "heart",
      onPress: () => {},
    },
    {
      id: "5",
      label: "Notifications",
      icon: "notifications",
      onPress: () => {},
    },
    {
      id: "6",
      label: "Settings",
      icon: "settings",
      onPress: () => {},
    },
  ];

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      {/* Profile Header */}
      <Card variant="flat" style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color={Colors.surface} />
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>Rs. 128.50</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>
      </Card>

      {/* Menu Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <Card variant="outlined" padding={false}>
          {menuItems.slice(0, 3).map((item, index) => (
            <Pressable
              key={item.id}
              style={[styles.menuItem, index === 2 && styles.menuItemLast]}
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={Colors.primary}
                style={styles.menuIcon}
              />
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textTertiary}
                style={styles.menuArrow}
              />
            </Pressable>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>More</Text>
        <Card variant="outlined" padding={false}>
          {menuItems.slice(3).map((item, index) => (
            <Pressable
              key={item.id}
              style={[
                styles.menuItem,
                index === menuItems.slice(3).length - 1 && styles.menuItemLast,
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={Colors.primary}
                style={styles.menuIcon}
              />
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textTertiary}
                style={styles.menuArrow}
              />
            </Pressable>
          ))}
        </Card>
      </View>

      {/* Logout Button */}
      <Button
        title="Sign Out"
        variant="danger"
        onPress={handleLogout}
        style={styles.dangerButton}
      />
    </ScreenContainer>
  );
};

