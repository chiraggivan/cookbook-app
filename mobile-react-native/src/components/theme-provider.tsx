import { VariableContextProvider } from "nativewind";
import { useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const colorScheme = useColorScheme() ?? "light";

  const theme = {
    "--color-text": Colors[colorScheme].text,
    "--color-background": Colors[colorScheme].background,
    "--color-background-element": Colors[colorScheme].backgroundElement,
    "--color-background-selected": Colors[colorScheme].backgroundSelected,
    "--color-text-secondary": Colors[colorScheme].textSecondary,
  };

  // console.log("COLOR SCHEME:", colorScheme);
  // console.log("THEME TEXT:", theme["--color-text"]);

  return <VariableContextProvider value={theme}>{children}</VariableContextProvider>;
}
