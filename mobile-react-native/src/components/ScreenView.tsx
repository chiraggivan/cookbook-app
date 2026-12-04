import { View, ViewProps } from "react-native";

type ScreenViewProps = ViewProps & {
  className?: string;
};

export function ScreenView({ className = "", ...props }: ScreenViewProps) {
  return <View {...props} className={`flex-1 bg-background text-text ${className}`} />;
}
