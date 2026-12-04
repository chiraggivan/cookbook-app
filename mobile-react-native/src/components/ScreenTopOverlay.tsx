import { StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  intensity?: number;
  tint?: "light" | "dark" | "default";
  enabled?: boolean;
};

export function ScreenTopOverlay({ intensity = 40, tint = "default", enabled = true }: Props) {
  const insets = useSafeAreaInsets();

  if (!enabled || insets.top === 0) return null;

  return (
    <View pointerEvents="none" style={[styles.overlay, { height: insets.top }]}>
      <BlurView intensity={intensity} tint={tint} style={StyleSheet.absoluteFill} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    overflow: "hidden",
  },
});
