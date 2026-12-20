import { Stack, ThemeProvider, useRoute, useRouter, useSegments } from "expo-router";
import "../../global.css";
import { StatusBar } from "react-native";
import { NAV_THEME } from "@/lib/theme";
import { useColorScheme } from 'nativewind';
import { useFonts } from 'expo-font';
import { LocaleProvider } from '@/locales/useLocale';
import { MaterialIcons } from '@expo/vector-icons';
import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen"
import { useAppStore } from "@/store/useAppStore";

SplashScreen.preventAutoHideAsync();


export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme ?? 'light';
  const [fontsLoaded, fontError] = useFonts({...MaterialIcons.font});
  const router = useRouter();
  
  if (fontError)  throw fontError;
  if (!fontsLoaded)  return null;
  
  const hasHydrated = useAppStore((s)=>s.hasHydrated);
  const onboardingDone = useAppStore((s)=>s.onboardingDone);



  useEffect(()=>{
    if (hasHydrated) SplashScreen.hideAsync();       
  },[hasHydrated])

  if (!hasHydrated) return null; // le splash reste affiche

  return (
    <SafeAreaView>
      <ThemeProvider value={NAV_THEME[scheme]}>
        <LocaleProvider>
          <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
          <Stack screenOptions={{ headerShown: false}}>
            
            <Stack.Protected guard={!onboardingDone}>
              <Stack.Screen name="(onboarding)" />
            </Stack.Protected>

            <Stack.Protected guard={onboardingDone}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="search" options={{animation: 'fade'}}/>

              <Stack.Screen 
                name="report-issue"
                options={{presentation: "modal"}}
              />

              
            </Stack.Protected>


          </Stack>


        </LocaleProvider>
      </ThemeProvider>
    </SafeAreaView>

  );
}
