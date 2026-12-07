import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { AnimatedSplashOverlay } from "../components/animated-icon"; // your existing splash
import { useEffect, useState } from "react";

function RootNavigator() {
  const { token, loading } = useAuth();
  const [timer, setTimer] = useState(false);

  if (loading && timer) return <AnimatedSplashOverlay />; // keep splash while reading storage

  useEffect(() => {
    setTimeout(() => setTimer(true), 1000);
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!token}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!token}>
        <Stack.Screen name="(auth)/login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

// import "../../global.css";
// import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
// import * as SplashScreen from "expo-splash-screen";
// import { useColorScheme } from "react-native";

// import { AnimatedSplashOverlay } from "@/components/animated-icon";
// import AppTabs from "@/components/app-tabs";
// import { AppThemeProvider } from "@/components/theme-provider";

// SplashScreen.preventAutoHideAsync();

// export default function TabLayout() {
//   const colorScheme = useColorScheme();
//   return (
//     <AppThemeProvider>
//       <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
//         <AnimatedSplashOverlay />
//         <AppTabs />
//       </ThemeProvider>
//     </AppThemeProvider>
//   );
// }
