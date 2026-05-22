import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Button } from "../../components/ui/Button";
import { Colors, FontSize, Spacing } from "../../theme";

const slides = [
  {
    id: "1",
    title: "Welcome to FoodApp",
    description:
      "Order delicious food from your favorite restaurants in minutes.",
    icon: "🥘",
  },
  {
    id: "2",
    title: "Fast Delivery",
    description: "Get your food delivered hot and fresh to your doorstep.",
    icon: "🛵",
  },
  {
    id: "3",
    title: "Great Deals",
    description: "Enjoy exclusive offers and discounts on every order.",
    icon: "💰",
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  slide: {
    width: "100%",
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
  },
  icon: {
    fontSize: 120,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  content: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: FontSize["3xl"],
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    alignItems: "center",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.sm,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 24,
  },
  buttons: {
    gap: Spacing.md,
    width: "100%",
  },
});

export const OnboardingScreen: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollViewRef = React.useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const navigation = useNavigation<any>();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      const nextSlide = currentSlide + 1;
      setCurrentSlide(nextSlide);
      scrollViewRef.current?.scrollTo({
        x: nextSlide * width,
        animated: true,
      });
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      const prevSlide = currentSlide - 1;
      setCurrentSlide(prevSlide);
      scrollViewRef.current?.scrollTo({
        x: prevSlide * width,
        animated: true,
      });
    }
  };

  const handleSkip = () => {
    navigation.replace("Login");
  };

  const handleGetStarted = () => {
    handleSkip();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(event) => {
          const slideIndex = Math.round(
            event.nativeEvent.contentOffset.x /
              event.nativeEvent.layoutMeasurement.width,
          );
          setCurrentSlide(slideIndex);
        }}
      >
        {slides.map((slide) => (
          <View key={slide.id} style={[styles.slide, { width }]}>
            <View />
            <View style={styles.content}>
              <Text style={styles.icon}>{slide.icon}</Text>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.description}>{slide.description}</Text>
            </View>
            <View />
          </View>
        ))}
      </ScrollView>

      <View style={[styles.slide, styles.footer]}>
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === currentSlide && styles.dotActive]}
            />
          ))}
        </View>

        <View style={styles.buttons}>
          {currentSlide === slides.length - 1 ? (
            <Button title="Get Started" onPress={handleGetStarted} />
          ) : (
            <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%", gap: Spacing.md }}>
              {currentSlide > 0 ? (
                <Button title="Previous" variant="secondary" onPress={handlePrevious} style={{ flex: 1 }} />
              ) : (
                <Button title="Skip" variant="ghost" onPress={handleSkip} style={{ flex: 1 }} />
              )}
              <Button title="Next" onPress={handleNext} style={{ flex: 1 }} />
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
