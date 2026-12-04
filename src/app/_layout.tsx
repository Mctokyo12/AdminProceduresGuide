import { Stack, ThemeProvider } from "expo-router";
import "../../global.css";
import { StatusBar } from "react-native";
import { NAV_THEME } from "@/lib/theme";
import { useColorScheme } from 'nativewind';
import { useFonts } from 'expo-font';
import { LocaleProvider } from '@/locales/useLocale';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme ?? 'light';
  const [fontsLoaded, fontError] = useFonts({
    PublicSans: require('../../assets/fonts/PublicSans-Variable.ttf'),
  });

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={NAV_THEME[scheme]}>
      <LocaleProvider>
        <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
        <Stack />
      </LocaleProvider>
    </ThemeProvider>
  );
}
