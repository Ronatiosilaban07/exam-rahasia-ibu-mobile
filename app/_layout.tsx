import { AuthProvider, useAuth } from '@/context/Auth';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import 'react-native-reanimated';
import "./global.css";

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 1000, fade: true });

function LayoutContent() {
  const colorScheme = useColorScheme();
    const [loaded] = useFonts({
    Jakarta_Regular: require('@/assets/fonts/PlusJakartaSans-Regular.ttf'),
    Jakarta_Medium: require('@/assets/fonts/PlusJakartaSans-Medium.ttf'),
    Jakarta_SemiBold: require('@/assets/fonts/PlusJakartaSans-SemiBold.ttf'),
    Jakarta_Bold: require('@/assets/fonts/PlusJakartaSans-Bold.ttf'),
  });
  const [appIsReady, setAppIsReady] = useState(false);
  let {loading} = useAuth()
  useEffect(() => {
    let isMounted = true;

    (async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error) {
        console.warn(error);
      } finally {
        if (isMounted) setAppIsReady(true);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const onLayoutRootView = useCallback(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady || !loaded || loading) {
    return null;
  }
console.log('sempat masul');

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <StatusBar style="auto" />
    </View>
  );
}

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
            <LayoutContent />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}