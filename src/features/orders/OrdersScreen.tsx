import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../../components/ui/Card";
import { EmptyState } from "../../components/ui/EmptyState";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Colors, FontSize, Radius, Spacing } from "../../theme";

interface Order {
  id: string;
  restaurantName: string;
  total: number;
  date: string;
  status: "delivered" | "cancelled" | "in-progress";
  items: number;
  image?: string;
}

const MOCK_ORDERS: Order[] = [
  {
    id: "1",
    restaurantName: "Shuddh Veg Dhaba",
    total: 400.00,
    date: "Today at 12:30 PM",
    status: "delivered",
    items: 3,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
  },
  {
    id: "2",
    restaurantName: "Dakshin Delights",
    total: 320.00,
    date: "Yesterday",
    status: "delivered",
    items: 2,
    image: "https://images.unsplash.com/photo-1610190179968-1510e10cc674?w=400",
  },
  {
    id: "3",
    restaurantName: "Bombay Chaat House",
    total: 230.00,
    date: "3 days ago",
    status: "delivered",
    items: 1,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
  },
];

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize["3xl"],
    fontWeight: "700" as any,
    color: Colors.textPrimary,
  },
  filterRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  filterButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterButtonText: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  filterButtonTextActive: {
    color: Colors.textInverse,
  },
  orderCard: {
    marginBottom: Spacing.lg,
    overflow: "hidden",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: FontSize.base,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  orderDate: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
  },
  statusBadge: {
    paddingVertical: Spacing.xs / 2,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.sm,
    backgroundColor: Colors.successLight,
  },
  statusBadgeText: {
    fontSize: FontSize.xs,
    fontWeight: "600" as any,
    color: Colors.success,
    textTransform: "capitalize",
  },
  orderDetails: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
    marginTop: Spacing.md,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: Spacing.sm,
  },
  detailsLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  detailsValue: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  orderFooter: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  actionButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtonText: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.primary,
  },
});

export const OrdersScreen: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "active" | "completed"
  >("all");

  const filteredOrders =
    selectedFilter === "all"
      ? MOCK_ORDERS
      : selectedFilter === "active"
        ? MOCK_ORDERS.filter((o) => o.status === "in-progress")
        : MOCK_ORDERS.filter((o) => o.status === "delivered");

  if (filteredOrders.length === 0) {
    return (
      <ScreenContainer safeArea padding variant="view">
        <View style={styles.header}>
          <Text style={styles.title}>Orders</Text>
        </View>
        <EmptyState
          icon="time"
          title="No orders yet"
          description="Start ordering your favorite food today"
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>
      </View>

      <View style={styles.filterRow}>
        {(["all", "active", "completed"] as const).map((filter) => (
          <Pressable
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedFilter === filter && styles.filterButtonTextActive,
              ]}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.orderCard} variant="outlined">
            <View style={styles.orderHeader}>
              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>{item.restaurantName}</Text>
                <Text style={styles.orderDate}>{item.date}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>{item.status}</Text>
              </View>
            </View>

            <View style={styles.orderDetails}>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsLabel}>Items</Text>
                <Text style={styles.detailsValue}>{item.items}</Text>
              </View>
              <View style={styles.detailsRow}>
                <Text style={styles.detailsLabel}>Total</Text>
                <Text style={styles.detailsValue}>
                  Rs. {item.total.toFixed(2)}
                </Text>
              </View>
            </View>

            <View style={styles.orderFooter}>
              <Pressable style={styles.actionButton}>
                <Text style={styles.actionButtonText}>Reorder</Text>
              </Pressable>
              {item.status === "delivered" && (
                <Pressable style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Rate</Text>
                </Pressable>
              )}
            </View>
          </Card>
        )}
        scrollEnabled={false}
      />
    </ScreenContainer>
  );
};

