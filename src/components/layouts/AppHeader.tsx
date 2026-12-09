import {
  Text, 
  View, 
  TouchableOpacity,
} from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';

import { getTranslations , Locale } from '@/locales';


interface HeaderProps {
  initialLanguage?: Locale;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onProfilePress?: () => void;
}

export default function AppHeader({ 
  initialLanguage,
  isDark,
  onToggleTheme,
  onProfilePress,
 }: HeaderProps) {

   
  const t = getTranslations()

  const iconColor = isDark ? '#3FB68B' : '#00543B';
  const mutedIconColor = isDark ? '#A6B3AC' : '#6F7A73';
  const warningColor = isDark ? '#F5B83D' : '#7F5700';

  return (
    <View className="bg-header px-4 py-3 flex-row items-center justify-between shadow-sm">
      <View className="flex-row items-center gap-3">
        <View className="w-9 h-9 rounded-full bg-primary items-center justify-center">
          <MaterialIcons name="verified-user" size={20} color="#FFFFFF" />
        </View>
        <View>
          <View className="flex-row items-center gap-1.5">
            <Text className="text-lg font-bold text-header-foreground">
              {t.appName}
            </Text>
            <View className="bg-primary px-1.5 py-0.5 rounded-full">
              <Text className="text-[10px] font-semibold text-header-muted uppercase">
                {t.officialBadge}
              </Text>
            </View>
          </View>
          <Text className="text-xs text-header-muted">{t.appSubtitle}</Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onToggleTheme}
        className="w-9 h-9 rounded-full bg-primary items-center justify-center"
      >
        <MaterialIcons
          name={isDark ? 'light-mode' : 'person'}
          size={20}
          color="#FFFFFF"
        />
      </TouchableOpacity>
    </View>
  );
}
