import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { CartItem } from "../../components/ui/CartItem";
import { EmptyState } from "../../components/ui/EmptyState";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { useCart } from "../../context/CartContext";
import { Colors, FontSize, Spacing } from "../../theme";

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize["3xl"],
    fontWeight: "700" as any,
    color: Colors.textPrimary,
  },
  cartList: {
    paddingBottom: Spacing.lg,
  },
  summaryCard: {
    marginVertical: Spacing.xl,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  summaryRowLast: {
    borderBottomWidth: 0,
  },
  summaryLabel: {
    fontSize: FontSize.base,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  totalRow: {
    paddingVertical: Spacing.md,
  },
  totalLabel: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
  },
  totalValue: {
    fontSize: FontSize.xl,
    fontWeight: "700" as any,
    color: Colors.primary,
  },
  checkoutButton: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  continueShoppingButton: {
    marginBottom: Spacing.xl,
  },
});

export const CartScreen: React.FC = () => {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    tax,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <ScreenContainer safeArea padding variant="view">
        <EmptyState
          icon="basket"
          title="Your cart is empty"
          description="Add some delicious items to get started"
          action={{
            label: "Start Shopping",
            onPress: () => {},
          }}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      <View style={styles.header}>
        <Text style={styles.title}>Your Cart</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onIncrease={(id) => updateQuantity(id, item.quantity + 1)}
            onDecrease={(id) =>
              item.quantity > 1
                ? updateQuantity(id, item.quantity - 1)
                : removeItem(id)
            }
            onRemove={removeItem}
          />
        )}
        scrollEnabled={false}
        contentContainerStyle={styles.cartList}
      />

      {/* Order Summary */}
      <Card variant="flat" padding={false}>
        <View style={{ padding: Spacing.lg }}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Subtotal ({totalItems} items)
            </Text>
            <Text style={styles.summaryValue}>Rs. {subtotal.toFixed(2)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>
              {deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee.toFixed(2)}`}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>Rs. {tax.toFixed(2)}</Text>
          </View>

          <View
            style={[styles.summaryRow, styles.totalRow, styles.summaryRowLast]}
          >
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>Rs. {totalPrice.toFixed(2)}</Text>
          </View>
        </View>
      </Card>

      {/* Checkout Button */}
      <Button
        title={`Checkout - Rs. ${totalPrice.toFixed(2)}`}
        onPress={() => {}}
        style={styles.checkoutButton}
      />
    </ScreenContainer>
  );
};
