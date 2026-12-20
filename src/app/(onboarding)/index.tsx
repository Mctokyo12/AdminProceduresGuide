import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Si vous utilisez Expo, remplacez par :
// import { MaterialIcons } from '@expo/vector-icons';

import { getTranslations , Locale } from '@/locales';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';


const PAYS = [
  { code: 'CM', label: 'Cameroun' },
  // ajoute d'autres pays plus tard
];

interface BienvenueScreenProps {
  isDark?: boolean;
  bannerImage?: ImageSourcePropType;
}

export default function BienvenueScreen({
  isDark = false,
  bannerImage,
}: BienvenueScreenProps) {

  const { completeOnboarding , theme , language} = useAppStore();
  const [country , setCountry] = useState<string>('');
  const [langue, setLanguage] = useState<Locale>(language);

  const t = getTranslations(langue);
  const b = t.bienvenue;

  const primaryColor = isDark ? '#3FB68B' : '#00543B';
  const mutedColor = isDark ? '#A6B3AC' : '#6F7A73';
  const router = useRouter();
  
  const handleLanguagePick = () => {
    completeOnboarding(langue , country)
  };

  return (
    <View className={`flex-1 bg-background ${isDark ? 'dark' : ''}`}>
      {/* En-tête fixe */}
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
          onPress={() => router.push("/(tabs)/setting")}
          className="w-9 h-9 rounded-full bg-primary items-center justify-center"
        >
          <MaterialIcons name="person" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 bg-background px-4"
        contentContainerClassName="pt-5 pb-24 gap-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Emblème et titre d'accueil */}
        <View className="items-center gap-2.5">
          <View className="w-14 h-14 rounded-full bg-primary items-center justify-center shadow-sm">
            <MaterialIcons name="verified-user" size={28} color="#FEB316" />
          </View>

          <View className="flex-row items-center gap-1.5 px-3 py-1 rounded-full bg-surface-muted">
            <View className="w-2 h-2 rounded-full bg-warning-border" />
            <Text className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              {b.countryTag}
            </Text>
          </View>

          <Text className="text-2xl font-bold text-foreground text-center">
            {b.title}
          </Text>
          <Text className="text-sm text-muted-foreground text-center leading-5 max-w-xs">
            {b.subtitle}
          </Text>
        </View>

        {/* Visuel service public numérique */}
        <View className="rounded-2xl overflow-hidden bg-header h-36 justify-end">
          {bannerImage ? (
            <Image
              source={bannerImage}
              className="absolute inset-0 w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="absolute inset-0 bg-primary-container items-center justify-center opacity-25">
              <MaterialIcons name="account-balance" size={72} color="#FFFFFF" />
            </View>
          )}
          <View className="bg-black/40 px-4 py-3 flex-row items-center gap-2">
            <MaterialIcons name="verified" size={18} color="#FEB316" />
            <Text className="text-xs font-bold text-white flex-1">
              {b.heroCaption}
            </Text>
          </View>
        </View>

        {/* 3 Cartes de valeur */}
        <View className="gap-2.5">
          {b.features.map((feat, idx) => (
            <View
              key={feat.title}
              className="bg-card rounded-xl border border-border p-3.5 flex-row items-center gap-3"
            >
              <View className="w-10 h-10 rounded-lg bg-primary-tint items-center justify-center">
                <MaterialIcons name={feat.icon} size={20} color={primaryColor} />
              </View>
              <View className="flex-1">
                <View className="flex-row items-center justify-between gap-2">
                  <Text className="text-sm font-bold text-card-foreground">
                    {feat.title}
                  </Text>
                  <View
                    className={`px-2 py-0.5 rounded-full ${
                      idx === 1 ? 'bg-warning-surface' : 'bg-primary-tint'
                    }`}
                  >
                    <Text
                      className={`text-[10px] font-bold ${
                        idx === 1 ? 'text-warning' : 'text-primary'
                      }`}
                    >
                      {feat.badge}
                    </Text>
                  </View>
                </View>
                <Text
                  className="text-xs text-muted-foreground mt-0.5"
                  numberOfLines={1}
                >
                  {feat.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Pays de résidence */}
        <View className="gap-2">
          <Text className="text-sm font-bold text-foreground px-0.5">
            {b.countryHeading}
          </Text>

          <View className="bg-card rounded-xl border-2 border-primary p-3.5 flex-row items-center justify-between">
            <View className="flex-row items-center gap-3 flex-1">
              <Text className="text-2xl">🇨🇲</Text>
              <View className="flex-1">
                {PAYS.map((p)=>(
                  <Pressable
                    key={p.code}
                    onPress={()=>setCountry(p.code)}
                    className="text-sm font-bold text-card-foreground"
                  >
                    <Text>
                      {b.cameroonTitle}
                    </Text>
                  </Pressable>
                ))}
                
                
                <Text className="text-xs text-muted-foreground">
                  {b.cameroonSub}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="px-2 py-0.5 rounded-full bg-primary-tint">
                <Text className="text-[11px] font-bold text-primary">
                  {b.activeBadge}
                </Text>
              </View>
              <MaterialIcons name="check-circle" size={20} color={primaryColor} />
            </View>
          </View>

          <View className="bg-surface-muted rounded-xl border border-border p-3.5 flex-row items-center justify-between opacity-75">
            <View className="flex-row items-center gap-3 flex-1">
              <View className="w-9 h-7 rounded bg-card items-center justify-center border border-border">
                <Text className="text-[10px] font-bold text-muted-foreground">
                  CEMAC
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {b.cemacTitle}
                </Text>
                <Text className="text-xs text-muted-foreground">
                  {b.cemacSub}
                </Text>
              </View>
            </View>
            <View className="px-2 py-0.5 rounded-full bg-card border border-border">
              <Text className="text-[11px] font-medium text-muted-foreground">
                {b.soonBadge}
              </Text>
            </View>
          </View>
        </View>

        {/* Sélecteur bilingue Français / English */}
        <View className="gap-2">
          <View className="flex-row items-center justify-between px-0.5">
            <Text className="text-sm font-bold text-foreground">
              {b.langHeading}
            </Text>
            <Text className="text-xs text-muted-foreground">
              {b.bilingualBadge}
            </Text>
          </View>

          <View className="flex-row bg-surface-muted p-1 rounded-xl gap-1">
            {(
              [
                { code: 'fr' as Locale, label: 'Français' },
                { code: 'en' as Locale, label: 'English' },
              ] as const
            ).map((opt) => {
              const selected = language === opt.code;
              return (
                <TouchableOpacity
                  key={opt.code}
                  activeOpacity={0.8}
                  onPress={() => setLanguage(opt.code)}
                  className={`flex-1 py-3 rounded-lg flex-row items-center justify-center gap-2 ${
                    selected ? 'bg-primary' : 'bg-transparent'
                  }`}
                >
                  <MaterialIcons
                    name={selected ? 'check-circle-outline' : 'radio-button-unchecked'}
                    size={18}
                    color={selected ? '#FFFFFF' : mutedColor}
                  />
                  <Text
                    className={`text-sm font-bold ${
                      selected ? 'text-primary-foreground' : 'text-foreground'
                    }`}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Bouton principal */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => handleLanguagePick}
          className="py-3.5 rounded-xl bg-primary flex-row items-center justify-center gap-2 mt-1"
        >
          <Text className="text-base font-bold text-primary-foreground">
            {b.startCta}
          </Text>
          <MaterialIcons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Mentions de confidentialité */}
        <View className="items-center gap-1 pt-1">
          <View className="flex-row items-center gap-1.5">
            <MaterialIcons name="lock-outline" size={14} color={mutedColor} />
            <Text className="text-xs text-muted-foreground text-center">
              {b.privacyNote}
            </Text>
          </View>
          <Text className="text-[11px] text-subtle text-center">
            {b.editionNote}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
