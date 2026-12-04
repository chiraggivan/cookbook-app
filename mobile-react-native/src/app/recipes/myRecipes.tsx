import { View, Text, ScrollView } from "react-native";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AnimatedIcon } from "@/components/animated-icon";
import { HintRow } from "@/components/hint-row";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { WebBadge } from "@/components/web-badge";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { ScreenView } from "@/components/ScreenView";
import { ScreenTopOverlay } from "@/components/ScreenTopOverlay";
import { useColorScheme } from "react-native";

export default function MyRecipes() {
  const colorScheme = useColorScheme();
  return (
    // <ScreenView>
    //   <Text className="text-text">Theme test</Text>
    // </ScreenView>
    <ScreenView>
      <ScrollView className="">
        <SafeAreaView>
          <Text className="text-text">
            # Exploring the World of Cooking Cooking is much more than simply preparing food. It is
            an experience that brings together creativity, culture, tradition, and experimentation.
            Every ingredient has its own characteristics, and understanding how different
            ingredients work together can completely change the way we approach a recipe. From
            simple everyday meals to elaborate dishes prepared for special occasions, cooking gives
            us an opportunity to explore new flavours and develop skills. One of the most
            interesting aspects of cooking is how small changes can produce completely different
            results. Adjusting the quantity of spices, changing the cooking temperature, or allowing
            ingredients to rest for a little longer can influence the final taste and texture. This
            is why following a recipe is useful, but understanding the process behind it is equally
            important. ## Understanding Ingredients Ingredients are the foundation of every recipe.
            Fresh vegetables, aromatic spices, grains, dairy products, herbs, and cooking oils all
            contribute something unique to a dish. Some ingredients provide flavour, while others
            influence texture, colour, aroma, and consistency. For example, onions can be used to
            create a sweet base for gravies, while tomatoes introduce acidity and help develop a
            thicker consistency. Spices such as cumin, coriander, turmeric, and chilli powder can
            transform an otherwise simple preparation into something rich and flavourful. ##
            Planning Your Meals Meal planning can make everyday cooking considerably easier. Instead
            of deciding what to prepare at the last moment, planning meals for the entire week helps
            organise ingredients, manage shopping lists, and reduce unnecessary food waste. A
            well-organised weekly meal plan should consider the number of people eating, available
            ingredients, preparation time, and nutritional variety. It is also useful to reuse
            ingredients across different recipes so that products purchased for one meal can be used
            in another. ## The Importance of Recipe Management Keeping recipes organised is
            particularly useful when you regularly prepare different dishes. A digital recipe
            collection allows you to store ingredients, cooking instructions, preparation notes,
            serving quantities, and photographs in one place. It also makes it easier to revisit
            older recipes, adjust ingredient quantities, compare preparation methods, and calculate
            the estimated cost of preparing a particular dish. ## Experimenting With New Recipes
            Experimentation is an important part of becoming a better cook. You might discover that
            replacing one ingredient with another produces an interesting flavour, or that changing
            the cooking method improves the texture of a dish. However, experimentation does not
            always produce the expected results. Sometimes a preparation becomes too spicy,
            sometimes the consistency is not right, and occasionally the final result tastes
            completely different from what you imagined. Keeping notes about these experiments helps
            you understand what worked and what should be changed the next time you prepare the same
            dish. ## Conclusion Cooking is an ongoing learning experience. Every recipe provides an
            opportunity to understand ingredients, improve techniques, explore different cuisines,
            and develop your own approach to preparing food. With proper organisation, thoughtful
            planning, and a willingness to experiment, even ordinary everyday cooking can become an
            enjoyable and rewarding activity.
          </Text>
        </SafeAreaView>
      </ScrollView>

      <ScreenTopOverlay intensity={100} tint={colorScheme === "dark" ? "dark" : "light"} />
    </ScreenView>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     flexDirection: "row",
//   },
//   safeArea: {
//     flex: 1,
//     paddingHorizontal: Spacing.four,
//     alignItems: "center",
//     gap: Spacing.three,
//     paddingBottom: BottomTabInset + Spacing.three,
//     maxWidth: MaxContentWidth,
//   },
//   heroSection: {
//     alignItems: "center",
//     justifyContent: "center",
//     flex: 1,
//     paddingHorizontal: Spacing.four,
//     gap: Spacing.four,
//   },
//   title: {
//     textAlign: "center",
//   },
//   code: {
//     textTransform: "uppercase",
//   },
//   stepContainer: {
//     gap: Spacing.three,
//     alignSelf: "stretch",
//     paddingHorizontal: Spacing.three,
//     paddingVertical: Spacing.four,
//     borderRadius: Spacing.four,
//   },
// });
