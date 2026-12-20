import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// import MaterialIcons from "react-native-vector-icons/MaterialIcons";
// Si vous utilisez Expo, remplacez par :
import { SafeAreaView } from "react-native-safe-area-context"
import { MaterialIcons } from '@expo/vector-icons';
import type { ComponentProps } from "react";
import { getTranslations , Locale } from '@/locales';
import AppHeader from '@/components/layouts/AppHeader';
import { Link, router } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';

interface AccueilScreenProps {
  isDark?: boolean;
  onOpenSearch?: (categoryId?: string) => void;
  onOpenProcedure?: (procedureId: string) => void;
}

export default function AccueilScreen({
  isDark = false,
  onOpenSearch,
  onOpenProcedure,
}: AccueilScreenProps) {
  
  const {language} = useAppStore()
  const [localLang, setLocalLang] = useState<Locale>(language ?? 'fr');
  
  const t = getTranslations(localLang);
  const a = t.accueil;
  const primaryColor = isDark ? '#3FB68B' : '#00543B';
  const mutedColor = isDark ? '#A6B3AC' : '#6F7A73';
  const warningColor = isDark ? '#F5B83D' : '#6A4800';
  
  type IconName = ComponentProps<typeof MaterialIcons>["name"];


  return (
    <View className={`flex-1 bg-background ${isDark ? 'dark' : ''}`}>
      {/* En-tête fixe */}
      <AppHeader/>
    
      <ScrollView
        className="flex-1 bg-background px-4"
        contentContainerClassName="pt-4 pb-24 gap-4"
        showsVerticalScrollIndicator={false}
      >
        {/* <Link href='/index'>onboarding</Link> */}
        
        {/* Statut hors-ligne */}
        <View className="bg-surface-muted rounded-xl px-3.5 py-2.5 flex-row items-center justify-between">
          <View className="flex-row items-center gap-2.5 flex-1">
            <View className="w-2.5 h-2.5 rounded-full bg-primary" />
            <View>
              <Text className="text-xs font-bold text-foreground">
                {a.offlineTitle}
              </Text>
              <Text className="text-[11px] text-muted-foreground">
                {a.offlineSub}
              </Text>
            </View>
          </View>
          <View className="px-2.5 py-1 rounded-full bg-card border border-border flex-row items-center gap-1">
            <MaterialIcons name="cloud-done" size={14} color={primaryColor} />
            <Text className="text-[11px] font-bold text-primary">
              {a.upToDateBadge}
            </Text>
          </View>
        </View>

        {/* Barre de recherche */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push("/search")}
          className="bg-card rounded-full border border-border px-4 py-3 flex-row items-center justify-between"
        >
          <View className="flex-row items-center gap-2.5 flex-1">
            <MaterialIcons name="search" size={20} color={mutedColor} />
            <Text className="text-sm text-muted-foreground" numberOfLines={1}>
              {a.searchPlaceholder}
            </Text>
          </View>
          <MaterialIcons name="mic" size={20} color={mutedColor} />
        </TouchableOpacity>

        {/* Garantie barème officiel */}
        <View className="bg-card rounded-xl border border-border p-3.5 flex-row items-start gap-3">
          <View className="w-10 h-10 rounded-full bg-warning-surface items-center justify-center">
            <MaterialIcons name="verified-user" size={20} color={warningColor} />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center gap-2">
              <Text className="text-sm font-bold text-card-foreground">
                {a.guaranteeTitle}
              </Text>
              <View className="px-1.5 py-0.5 rounded bg-warning-border">
                <Text className="text-[10px] font-bold text-[#181D1B]">
                  {a.lawBadge}
                </Text>
              </View>
            </View>
            <Text className="text-xs text-muted-foreground mt-1 leading-4">
              {a.guaranteeDesc}
            </Text>
          </View>
        </View>

        {/* Pôles administratifs (grille 2x2) */}
        <View className="gap-2.5">
          <View className="flex-row items-center justify-between px-0.5">
            <Text className="text-base font-bold text-foreground">
              {a.polesTitle}
            </Text>
            <Text className="text-xs font-semibold text-primary">
              {a.polesCount}
            </Text>
          </View>

          <View className="flex-row flex-wrap justify-between gap-y-3">
            {a.poles.map((pole) => (
              <TouchableOpacity
                key={pole.id}
                activeOpacity={0.8}
                onPress={() => onOpenSearch?.(pole.id)}
                className="w-[48.5%] bg-card rounded-xl border border-border p-3.5 gap-2"
              >
                <View className="w-9 h-9 rounded-lg bg-primary-tint items-center justify-center">
                  <MaterialIcons name={pole.icon as IconName} size={20} color={primaryColor} />
                </View>
                <View>
                  <Text className="text-sm font-bold text-card-foreground">
                    {pole.title}
                  </Text>
                  <Text
                    className="text-xs text-muted-foreground mt-0.5"
                    numberOfLines={1}
                  >
                    {pole.sub}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Démarches prioritaires */}
        <View className="gap-3">
          <View className="flex-row items-center justify-between px-0.5">
            <View>
              <Text className="text-base font-bold text-foreground">
                {a.priorityTitle}
              </Text>
              <Text className="text-xs text-muted-foreground">
                {a.prioritySub}
              </Text>
            </View>
            <View className="px-2.5 py-1 rounded-full bg-surface-muted flex-row items-center gap-1">
              <MaterialIcons name="shield" size={13} color={primaryColor} />
              <Text className="text-[11px] font-bold text-primary">
                {a.priorityBadge}
              </Text>
            </View>
          </View>

          {/* Carte 1 : CNI */}
          <View className="bg-card rounded-2xl border border-border p-4 gap-3">
            <View className="flex-row items-start justify-between gap-2">
              <View className="flex-row items-start gap-2.5 flex-1">
                <View className="w-10 h-10 rounded-lg bg-primary-tint items-center justify-center">
                  <MaterialIcons name="badge" size={20} color={primaryColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-[11px] font-bold text-primary uppercase">
                    {a.cniSource}
                  </Text>
                  <Text className="text-base font-bold text-card-foreground">
                    {a.cniTitle}
                  </Text>
                </View>
              </View>
              <View className="px-2 py-1 rounded-full bg-warning-surface flex-row items-center gap-1">
                <MaterialIcons name="schedule" size={12} color={warningColor} />
                <Text className="text-[10px] font-semibold text-warning">
                  {a.cniDate}
                </Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.cniFeeLabel}
                </Text>
                <Text className="text-base font-bold text-primary mt-0.5">
                  2 800
                </Text>
                <Text className="text-[10px] text-muted-foreground">FCFA</Text>
              </View>
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.cniDelayLabel}
                </Text>
                <Text className="text-xs font-bold text-foreground mt-1">
                  {a.cniDelayVal}
                </Text>
              </View>
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.cniFolderLabel}
                </Text>
                <Text className="text-xs font-bold text-foreground mt-1">
                  {a.cniFolderVal}
                </Text>
              </View>
            </View>

            <View className="bg-surface-muted rounded-lg px-3 py-2 flex-row items-center gap-2">
              <MaterialIcons name="checklist" size={15} color={mutedColor} />
              <Text className="text-xs text-muted-foreground flex-1" numberOfLines={1}>
                {a.cniDocsInline}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onOpenProcedure?.('cni-biometrique')}
              className="py-3 rounded-xl bg-primary flex-row items-center justify-center gap-1.5"
            >
              <Text className="text-sm font-bold text-primary-foreground">
                {a.cniBtn}
              </Text>
              <MaterialIcons name="arrow-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Carte 2 : Acte de Naissance */}
          <View className="bg-card rounded-2xl border border-border p-4 gap-3">
            <View className="flex-row items-start justify-between gap-2">
              <View className="flex-row items-start gap-2.5 flex-1">
                <View className="w-10 h-10 rounded-lg bg-primary-tint items-center justify-center">
                  <MaterialIcons name="child-friendly" size={20} color={primaryColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-[11px] font-bold text-primary uppercase">
                    {a.birthSource}
                  </Text>
                  <Text className="text-base font-bold text-card-foreground">
                    {a.birthTitle}
                  </Text>
                </View>
              </View>
              <View className="px-2 py-1 rounded-full bg-warning-surface">
                <Text className="text-[10px] font-semibold text-warning">
                  {a.birthDate}
                </Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.birthCostLabel}
                </Text>
                <Text className="text-xs font-bold text-primary mt-0.5">
                  {a.birthCostVal}
                </Text>
                <Text className="text-[10px] text-muted-foreground mt-0.5">
                  {a.birthCostNote}
                </Text>
              </View>
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.birthDelayLabel}
                </Text>
                <Text className="text-xs font-bold text-foreground mt-0.5">
                  {a.birthDelayVal}
                </Text>
                <Text className="text-[10px] text-muted-foreground mt-0.5">
                  {a.birthDelayNote}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onOpenProcedure?.('acte-naissance-bunec')}
              className="py-2.5 rounded-xl bg-surface-muted flex-row items-center justify-center gap-1"
            >
              <Text className="text-xs font-bold text-foreground">
                {a.birthBtn}
              </Text>
              <MaterialIcons name="chevron-right" size={16} color={mutedColor} />
            </TouchableOpacity>
          </View>

          {/* Carte 3 : Passeport biométrique */}
          <View className="bg-card rounded-2xl border border-border p-4 gap-3">
            <View className="flex-row items-start justify-between gap-2">
              <View className="flex-row items-start gap-2.5 flex-1">
                <View className="w-10 h-10 rounded-lg bg-primary-tint items-center justify-center">
                  <MaterialIcons name="menu-book" size={20} color={primaryColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-[11px] font-bold text-primary uppercase">
                    {a.passSource}
                  </Text>
                  <Text className="text-base font-bold text-card-foreground">
                    {a.passTitle}
                  </Text>
                </View>
              </View>
              <View className="px-2 py-1 rounded-full bg-warning-surface">
                <Text className="text-[10px] font-semibold text-warning">
                  {a.passDate}
                </Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.passCostLabel}
                </Text>
                <Text className="text-base font-bold text-primary mt-1">
                  110 000 <Text className="text-[11px] font-normal">FCFA</Text>
                </Text>
              </View>
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.passDelayLabel}
                </Text>
                <Text className="text-xs font-bold text-foreground mt-0.5">
                  {a.passDelayVal}
                </Text>
                <Text className="text-[10px] text-muted-foreground mt-0.5">
                  {a.passDelayNote}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center gap-1.5 px-1">
              <MaterialIcons name="public" size={14} color={primaryColor} />
              <Text className="text-[11px] text-muted-foreground flex-1">
                {a.passOnlineNote}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onOpenProcedure?.('passeport-biometrique')}
              className="py-2.5 rounded-xl bg-surface-muted flex-row items-center justify-center gap-1"
            >
              <Text className="text-xs font-bold text-foreground">
                {a.passBtn}
              </Text>
              <MaterialIcons name="chevron-right" size={16} color={mutedColor} />
            </TouchableOpacity>
          </View>

          {/* Carte 4 : Extrait de Casier Judiciaire */}
          <View className="bg-card rounded-2xl border border-border p-4 gap-3">
            <View className="flex-row items-start justify-between gap-2">
              <View className="flex-row items-start gap-2.5 flex-1">
                <View className="w-10 h-10 rounded-lg bg-primary-tint items-center justify-center">
                  <MaterialIcons name="assignment" size={20} color={primaryColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-[11px] font-bold text-primary uppercase">
                    {a.b3Source}
                  </Text>
                  <Text className="text-base font-bold text-card-foreground">
                    {a.b3Title}
                  </Text>
                </View>
              </View>
              <View className="px-2 py-1 rounded-full bg-warning-surface">
                <Text className="text-[10px] font-semibold text-warning">
                  {a.b3Date}
                </Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.b3CostLabel}
                </Text>
                <Text className="text-base font-bold text-primary mt-1">
                  1 500 <Text className="text-[11px] font-normal">FCFA</Text>
                </Text>
              </View>
              <View className="flex-1 bg-surface-muted rounded-xl p-2.5">
                <Text className="text-[11px] text-muted-foreground">
                  {a.b3PlaceLabel}
                </Text>
                <Text className="text-xs font-bold text-foreground mt-0.5">
                  {a.b3PlaceVal}
                </Text>
                <Text className="text-[10px] text-muted-foreground mt-0.5">
                  {a.b3DelayNote}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onOpenProcedure?.('casier-judiciaire-b3')}
              className="py-2.5 rounded-xl bg-surface-muted flex-row items-center justify-center gap-1"
            >
              <Text className="text-xs font-bold text-foreground">
                {a.b3Btn}
              </Text>
              <MaterialIcons name="chevron-right" size={16} color={mutedColor} />
            </TouchableOpacity>
          </View>

        </View>

        {/* Carte Assistance Civique & Dénonciation */}
        <View className="bg-primary rounded-2xl p-4 gap-3.5">
          <View className="flex-row items-start gap-3">
            <View className="w-10 h-10 rounded-full bg-white/15 items-center justify-center">
              <MaterialIcons name="support-agent" size={22} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-bold text-primary-foreground">
                {a.civicTitle}
              </Text>
              <Text className="text-xs text-header-muted mt-0.5">
                {a.civicSub}
              </Text>
            </View>
          </View>

          <Text className="text-xs text-primary-foreground/90 leading-4">
            {a.civicDesc}
          </Text>

          <View className="flex-row gap-2.5">
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => Linking.openURL('tel:1500')}
              className="flex-1 py-2.5 rounded-xl bg-white flex-row items-center justify-center gap-1.5"
            >
              <MaterialIcons name="call" size={16} color="#00543B" />
              <Text className="text-xs font-bold text-[#00543B]">
                {a.call1500}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => Linking.openURL('tel:117')}
              className="flex-1 py-2.5 rounded-xl bg-white/15 border border-white/25 flex-row items-center justify-center gap-1.5"
            >
              <MaterialIcons name="shield" size={16} color="#FFFFFF" />
              <Text className="text-xs font-bold text-white">{a.call117}</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

    </View>
  );

}
