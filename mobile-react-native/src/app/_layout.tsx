import "../../global.css";
import { DarkTheme, DefaultTheme, Redirect, router, Stack, ThemeProvider } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { AnimatedSplashOverlay } from "../components/animated-icon"; // your existing splash
import { useEffect, useState } from "react";
import { Text, useColorScheme, View } from "react-native";
import { AppThemeProvider } from "@/components/theme-provider";

import { usePathname } from "expo-router";

function RootNavigator() {
  const pathname = usePathname();

  const { token, loading } = useAuth();
  const [timer, setTimer] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setTimer(true), 1000);
    return () => clearTimeout(timeout);
  }, []);

  // keep splash while reading storage and timer completed
  if (loading || !timer)
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </View>
    );

  // Redirect unauthenticated users to the sign-in screen
  // useEffect(() => {
  //   if (
  //     !loading &&
  //     !token &&
  //     pathname !== "/sign-in" &&
  //     pathname !== "/register" &&
  //     pathname !== "/forgot-password"
  //   ) {
  //     router.replace("/sign-in");
  //   }
  // }, [token, loading, pathname]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!token}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!token}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppThemeProvider>
        {/* <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}> */}
        <RootNavigator />
        {/* </ThemeProvider> */}
      </AppThemeProvider>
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
