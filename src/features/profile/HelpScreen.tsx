import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";
import { Card } from "../../components/ui/Card";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Colors, FontSize, Spacing } from "../../theme";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "1",
    question: "How do I track my order?",
    answer:
      "You can track your order in real-time from the \"Orders\" section. You'll see the delivery person's location and estimated arrival time.",
  },
  {
    id: "2",
    question: "What if my order arrives late?",
    answer:
      "If your order is significantly delayed, you'll be notified in the app. You can contact support for assistance and potential refunds.",
  },
  {
    id: "3",
    question: "How do I report an issue with my order?",
    answer:
      'Go to the specific order in your history and tap "Report an Issue". Describe the problem and we\'ll resolve it quickly.',
  },
  {
    id: "4",
    question: "Can I cancel an order?",
    answer:
      "You can cancel orders that haven't been confirmed by the restaurant yet. Once confirmed, cancellation may incur a fee.",
  },
  {
    id: "5",
    question: "What payment methods are accepted?",
    answer:
      "We accept credit cards, debit cards, digital wallets, and prepaid credits. All payments are secure and encrypted.",
  },
  {
    id: "6",
    question: "How can I save money?",
    answer:
      "Use promo codes, subscribe to our premium membership, and follow restaurants for exclusive offers and discounts.",
  },
];

const CONTACT_OPTIONS = [
  {
    id: "1",
    label: "Email Support",
    description: "support@foodapp.com",
    icon: "mail",
  },
  {
    id: "2",
    label: "Call Us",
    description: "1-800-FOOD-APP",
    icon: "call",
  },
  {
    id: "3",
    label: "Chat with Us",
    description: "Available 24/7",
    icon: "chatbubble",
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
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  contactCard: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  contactIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primarySurface,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  contactContent: {
    flex: 1,
    justifyContent: "center",
  },
  contactLabel: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  contactDescription: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  faqItem: {
    marginBottom: Spacing.md,
  },
  faqQuestion: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faqQuestionText: {
    flex: 1,
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  faqAnswer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  faqAnswerText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});

export const HelpScreen: React.FC = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      <View style={styles.header}>
        <Text style={styles.title}>Help & Support</Text>
      </View>

      {/* Contact Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Get in Touch</Text>
        {CONTACT_OPTIONS.map((option) => (
          <Pressable key={option.id} style={styles.contactCard}>
            <Card variant="flat" padding={false} style={styles.contactIcon}>
              <Ionicons
                name={option.icon as any}
                size={24}
                color={Colors.primary}
              />
            </Card>
            <View style={styles.contactContent}>
              <Text style={styles.contactLabel}>{option.label}</Text>
              <Text style={styles.contactDescription}>
                {option.description}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      {/* FAQs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {FAQ_ITEMS.map((item) => (
          <Card
            key={item.id}
            variant="outlined"
            padding={false}
            style={styles.faqItem}
          >
            <Pressable
              style={styles.faqQuestion}
              onPress={() => toggleFAQ(item.id)}
            >
              <Text style={styles.faqQuestionText}>{item.question}</Text>
              <Ionicons
                name={expandedFAQ === item.id ? "chevron-up" : "chevron-down"}
                size={20}
                color={Colors.primary}
              />
            </Pressable>
            {expandedFAQ === item.id && (
              <View style={styles.faqAnswer}>
                <Text style={styles.faqAnswerText}>{item.answer}</Text>
              </View>
            )}
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
};
