import {
  SafeAreaView as NativeSafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";

type Props = SafeAreaViewProps & {
  className?: string;
};

export function SafeAreaView({ className = "", ...props }: Props) {
  return <NativeSafeAreaView className={`flex-1 bg-background ${className}`} {...props} />;
}
