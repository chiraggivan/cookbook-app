import { Text, TextProps } from "react-native";
import { useUnstableNativeVariable } from "nativewind";

type ScreenTextProps = TextProps & {
  className?: string;
};

export function ScreenText({ className = "", ...props }: ScreenTextProps) {
  // const textColor = useUnstableNativeVariable("--color-text");

  return <Text {...props} className={className} />;
  //  return <Text {...props} style={[{ color: textColor }, props.style]} className={className} />;
}
