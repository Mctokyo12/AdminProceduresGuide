import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Si vous utilisez Expo, remplacez par :
import { MaterialIcons } from '@expo/vector-icons';
import { getTranslations , Locale } from '@/locales';


const EMBLEM_URI =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDRQqtm2StbtyF03chYBXastyODCoq6niUfRN2M-Hn3JFEYI0yvzzfxhJf0Vw4bDdahw1bwNBC58W1jh02NXTgG5Qwyvp3NSOt8XE7ZTTCSQK8QcKHVmAVaW_TpG-9DoLtB7Nj9nLh57KRP9eZ5qQXBc59LU1mMLqJbGBcHjl_6LnUmvjAaAro2Am4BUIBPW9hproFErh64dUl3ZPyTRwst_CoWSti-tWOMNfbIMcgYcnamFroDlFf8fg';

type SyncPhase = 'idle' | 'checking' | 'downloading' | 'done';

interface ParametresScreenProps {
  initialLanguage?: Locale;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onNavigateTab?: (tab: 'accueil' | 'mes-fiches' | 'assistant' | 'parametres') => void;
  onOpenAbout?: () => void;
  onOpenPrivacy?: () => void;
  onOpenReport?: () => void;
}

export default function ParametresScreen({
  initialLanguage = 'fr',
  isDark = false,
  onToggleTheme,
  onNavigateTab,
  onOpenAbout,
  onOpenPrivacy,
  onOpenReport,
}: ParametresScreenProps) {
  const [language, setLanguage] = useState<Locale>(initialLanguage);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [wifiOnlyEnabled, setWifiOnlyEnabled] = useState(true);
  const [packSynced, setPackSynced] = useState(true);
  const [syncPhase, setSyncPhase] = useState<SyncPhase>('idle');
  const [progress, setProgress] = useState(100);
  const [lastCheckTime, setLastCheckTime] = useState('06:45');
  const [langModalVisible, setLangModalVisible] = useState(false);

  const s = getTranslations()
  const t = s.parametre;


  const iconColor = isDark ? '#3FB68B' : '#00543B';
  const mutedIconColor = isDark ? '#A6B3AC' : '#6F7A73';
  const warningColor = isDark ? '#F5B83D' : '#7F5700';

  const handleSyncPack = () => {
    if (syncPhase !== 'idle') return;
    setSyncPhase('checking');
    setProgress(30);

    setTimeout(() => {
      setSyncPhase('downloading');
      setProgress(75);
    }, 800);

    setTimeout(() => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setLastCheckTime(`${hh}:${mm}`);
      setPackSynced(true);
      setProgress(100);
      setSyncPhase('done');

      setTimeout(() => {
        setSyncPhase('idle');
      }, 2200);
    }, 1800);
  };

  const handleClearCache = () => {
    Alert.alert(t.clearCacheConfirmTitle, t.clearCacheConfirmDesc, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.confirm,
        style: 'destructive',
        onPress: () => {
          setPackSynced(false);
          setProgress(0);
        },
      },
    ]);
  };

  const syncLabel =
    syncPhase === 'checking'
      ? t.syncChecking
      : syncPhase === 'downloading'
        ? t.syncDownloading
        : syncPhase === 'done'
          ? t.syncDone
          : packSynced
            ? t.syncButton
            : t.syncButtonDownload;

  return (
    <SafeAreaView className={`flex-1 bg-background ${isDark ? 'dark' : ''}`}>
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

      {/* Contenu principal */}
      <ScrollView
        className="flex-1 bg-background px-4"
        contentContainerClassName="pt-5 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Titre de page */}
        <View className="flex-row items-center justify-between mb-5">
          <View className="flex-1 pr-2">
            <Text className="text-2xl font-bold text-foreground">{t.title}</Text>
            <Text className="text-sm text-muted-foreground mt-0.5">
              {t.subtitle}
            </Text>
          </View>
          <View className="flex-row items-center gap-1.5 px-2.5 py-1 rounded-full bg-track">
            <View className="w-2 h-2 rounded-full bg-primary" />
            <Text className="text-[11px] font-semibold text-muted-foreground uppercase">
              {t.localBadge}
            </Text>
          </View>
        </View>

        {/* Section 1 : Région et langue */}
        <View className="mb-6">
          <View className="flex-row items-center gap-1.5 px-1 mb-2">
            <MaterialIcons name="public" size={18} color={iconColor} />
            <Text className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
              {t.regionSection}
            </Text>
          </View>

          <View className="bg-card rounded-xl border border-border overflow-hidden">
            {/* Pays */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => Alert.alert(t.countryValue, t.countryLockedMsg)}
              className="flex-row items-center justify-between px-4 py-3"
            >
              <View className="flex-row items-center gap-3 flex-1">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                  <Text className="text-xl">🇨🇲</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.countryLabel}
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    {t.countryValue}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-1.5">
                <View className="px-2 py-0.5 rounded-full bg-surface-muted">
                  <Text className="text-[11px] font-medium text-muted-foreground">
                    {t.fixedBadge}
                  </Text>
                </View>
                <MaterialIcons name="lock" size={20} color={mutedIconColor} />
              </View>
            </TouchableOpacity>

            <View className="h-[1px] bg-border" />

            {/* Langue */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setLangModalVisible(true)}
              className="flex-row items-center justify-between px-4 py-3"
            >
              <View className="flex-row items-center gap-3 flex-1">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                  <MaterialIcons name="translate" size={22} color={iconColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.languageLabel}
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    {t.languageSub}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-1">
                <View className="bg-primary-tint px-2 py-0.5 rounded">
                  <Text className="text-sm font-bold text-primary">
                    {t.currentLangName}
                  </Text>
                </View>
                <MaterialIcons name="chevron-right" size={22} color={mutedIconColor} />
              </View>
            </TouchableOpacity>

            {onToggleTheme && (
              <>
                <View className="h-[1px] bg-border" />
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onToggleTheme}
                  className="flex-row items-center justify-between px-4 py-3"
                >
                  <View className="flex-row items-center gap-3 flex-1">
                    <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                      <MaterialIcons
                        name={isDark ? 'dark-mode' : 'light-mode'}
                        size={22}
                        color={iconColor}
                      />
                    </View>
                    <Text className="text-base font-semibold text-card-foreground">
                      {t.themeLabel}
                    </Text>
                  </View>
                  <View className="bg-surface-muted px-2.5 py-1 rounded">
                    <Text className="text-xs font-semibold text-card-foreground">
                      {isDark ? t.themeDark : t.themeLight}
                    </Text>
                  </View>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {/* Section 2 : Notifications & Alertes */}
        <View className="mb-6">
          <View className="flex-row items-center gap-1.5 px-1 mb-2">
            <MaterialIcons name="notifications-active" size={18} color={iconColor} />
            <Text className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
              {t.notifSection}
            </Text>
          </View>

          <View className="bg-card rounded-xl border border-border p-4">
            <View className="flex-row items-start justify-between gap-3">
              <View className="flex-row items-start gap-3 flex-1">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center mt-0.5">
                  <MaterialIcons name="edit-notifications" size={22} color={iconColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.notifTitle}
                  </Text>
                  <Text className="text-sm text-muted-foreground mt-1 leading-5">
                    {t.notifDesc}
                  </Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#E5E9E6', true: '#0B6E4F' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View className="mt-3 px-3 py-2 rounded-lg bg-surface-muted flex-row items-center gap-2">
              <MaterialIcons name="verified-user" size={18} color={warningColor} />
              <Text className="text-xs font-medium text-muted-foreground flex-1">
                {t.notifCertified}
              </Text>
            </View>
          </View>
        </View>

        {/* Section 3 : Stockage & fiches hors-ligne */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between px-1 mb-2">
            <View className="flex-row items-center gap-1.5">
              <MaterialIcons name="cloud-download" size={18} color={iconColor} />
              <Text className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                {t.storageSection}
              </Text>
            </View>
            <Text className="text-xs font-semibold text-primary">
              {t.storageAutonomous}
            </Text>
          </View>

          <View className="bg-card rounded-xl border border-border overflow-hidden">
            <View className="p-4 gap-3">
              <View className="flex-row items-start justify-between gap-2">
                <View className="flex-1">
                  <Text className="text-lg font-bold text-card-foreground">
                    {t.packTitle}
                  </Text>
                  <Text className="text-sm text-muted-foreground mt-0.5">
                    {t.packDesc}
                  </Text>
                </View>
                <View className="px-2.5 py-1 rounded-full bg-warning-surface">
                  <Text className="text-xs font-bold text-warning">
                    {t.packSize}
                  </Text>
                </View>
              </View>

              {/* Barre de progression */}
              <View className="gap-1.5 pt-1">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-1">
                    <MaterialIcons
                      name={packSynced ? 'check-circle' : 'cloud-off'}
                      size={15}
                      color={packSynced ? iconColor : '#BA1A1A'}
                    />
                    <Text className="text-xs text-muted-foreground">
                      {packSynced ? t.packSynced : t.packNotSynced}
                    </Text>
                  </View>
                  <Text className="text-xs font-bold text-primary">
                    {packSynced ? t.packCountSynced : t.packCountEmpty}
                  </Text>
                </View>

                <View className="w-full h-2 rounded-full bg-track overflow-hidden">
                  <View
                    className="h-full rounded-full bg-primary-container"
                    style={{ width: `${progress}%` }}
                  />
                </View>
              </View>

              {/* Bouton Actualiser */}
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={syncPhase !== 'idle'}
                onPress={handleSyncPack}
                className="min-h-[48px] px-4 py-3 rounded-xl bg-primary flex-row items-center justify-center gap-2 mt-1"
              >
                {syncPhase === 'checking' || syncPhase === 'downloading' ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <MaterialIcons
                    name={syncPhase === 'done' ? 'check' : 'sync'}
                    size={20}
                    color="#FFFFFF"
                  />
                )}
                <Text className="text-base font-semibold text-primary-foreground">
                  {syncLabel}
                </Text>
              </TouchableOpacity>
            </View>

            <View className="h-[1px] bg-border" />

            {/* Wi-Fi uniquement */}
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-row items-center gap-3 flex-1 pr-2">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                  <MaterialIcons name="wifi" size={22} color={mutedIconColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.wifiTitle}
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    {t.wifiDesc}
                  </Text>
                </View>
              </View>
              <Switch
                value={wifiOnlyEnabled}
                onValueChange={setWifiOnlyEnabled}
                trackColor={{ false: '#E5E9E6', true: '#0B6E4F' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View className="h-[1px] bg-border" />

            {/* Vider le cache */}
            <View className="px-4 py-2.5 bg-surface-muted flex-row items-center justify-between">
              <Text className="text-sm text-muted-foreground">
                {t.lastCheck} {t.today}, {lastCheckTime}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleClearCache}
                className="flex-row items-center gap-1 py-1"
              >
                <MaterialIcons name="delete-sweep" size={16} color="#BA1A1A" />
                <Text className="text-xs font-semibold text-error">
                  {t.clearCache}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Section 4 : Informations institutionnelles */}
        <View className="mb-6">
          <View className="flex-row items-center gap-1.5 px-1 mb-2">
            <MaterialIcons name="account-balance" size={18} color={iconColor} />
            <Text className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
              {t.institutionalSection}
            </Text>
          </View>

          <View className="bg-card rounded-xl border border-border overflow-hidden">
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onOpenAbout}
              className="flex-row items-center justify-between px-4 py-3"
            >
              <View className="flex-row items-center gap-3 flex-1 pr-2">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                  <MaterialIcons name="info" size={22} color={iconColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.aboutTitle}
                  </Text>
                  <Text className="text-sm text-muted-foreground" numberOfLines={1}>
                    {t.aboutSub}
                  </Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={22} color={mutedIconColor} />
            </TouchableOpacity>

            <View className="h-[1px] bg-border" />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onOpenPrivacy}
              className="flex-row items-center justify-between px-4 py-3"
            >
              <View className="flex-row items-center gap-3 flex-1 pr-2">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                  <MaterialIcons name="security" size={22} color={iconColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.privacyTitle}
                  </Text>
                  <Text className="text-sm text-muted-foreground" numberOfLines={1}>
                    {t.privacySub}
                  </Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={22} color={mutedIconColor} />
            </TouchableOpacity>

            <View className="h-[1px] bg-border" />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onOpenReport}
              className="flex-row items-center justify-between px-4 py-3"
            >
              <View className="flex-row items-center gap-3 flex-1 pr-2">
                <View className="w-10 h-10 rounded-lg bg-surface-muted items-center justify-center">
                  <MaterialIcons name="flag" size={22} color={warningColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-card-foreground">
                    {t.reportTitle}
                  </Text>
                  <Text className="text-sm text-muted-foreground" numberOfLines={1}>
                    {t.reportSub}
                  </Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={22} color={mutedIconColor} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Pied de page identité civique */}
        <View className="items-center justify-center pt-2 pb-6 px-4">
          <View className="w-14 h-14 rounded-2xl bg-surface-muted p-2 mb-3 items-center justify-center">
            <Image
              source={{ uri: EMBLEM_URI }}
              className="w-10 h-10"
              resizeMode="contain"
            />
          </View>
          <Text className="text-sm font-bold text-foreground">{t.appName}</Text>
          <Text className="text-sm text-muted-foreground text-center mt-0.5 max-w-xs">
            {t.footerDesc}
          </Text>

          <View className="flex-row flex-wrap items-center justify-center gap-2 mt-3">
            <View className="px-2.5 py-1 rounded-full bg-surface-muted">
              <Text className="text-[11px] font-medium text-muted-foreground">
                {t.versionLabel}
              </Text>
            </View>
            <View className="px-2.5 py-1 rounded-full bg-primary-tint flex-row items-center gap-1">
              <MaterialIcons name="verified" size={13} color={iconColor} />
              <Text className="text-[11px] font-semibold text-primary">
                {t.legalBaseLabel}
              </Text>
            </View>
          </View>

          <Text className="text-[11px] text-subtle text-center mt-4 max-w-xs leading-4">
            {t.legalFootnote}
          </Text>
        </View>
      </ScrollView>

      {/* Barre de navigation inférieure */}
      <View className="bg-elevated border-t border-border flex-row items-center h-16 px-1">
        {(
          [
            { id: 'accueil', icon: 'home', label: s.nav.home },
            { id: 'mes-fiches', icon: 'folder-special', label: s.nav.saved, dot: true },
            { id: 'assistant', icon: 'support-agent', label: s.nav.assistant },
            { id: 'parametres', icon: 'settings', label: s.nav.settings },
          ] as const
        ).map((tab) => {
          const active = tab.id === 'parametres';
          return (
            <TouchableOpacity
              key={tab.id}
              activeOpacity={0.7}
              onPress={() => onNavigateTab?.(tab.id)}
              className="flex-1 items-center justify-center py-1"
            >
              <View className="relative">
                <MaterialIcons
                  name={tab.icon}
                  size={24}
                  color={active ? iconColor : mutedIconColor}
                />
                {'dot' in tab && tab.dot && (
                  <View className="absolute -top-0.5 -right-1.5 w-2 h-2 rounded-full bg-warning-border" />
                )}
              </View>
              <Text
                className={`text-xs mt-0.5 ${
                  active ? 'text-primary font-semibold' : 'text-muted-foreground'
                }`}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Modale de sélection de langue (FR / EN) */}
      <Modal
        visible={langModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLangModalVisible(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-popover rounded-t-3xl p-5 gap-3">
            <View className="flex-row items-center justify-between mb-1">
              <View className="flex-1 pr-2">
                <Text className="text-lg font-bold text-popover-foreground">
                  {t.languageModalTitle}
                </Text>
                <Text className="text-xs text-muted-foreground mt-0.5">
                  {t.languageModalDesc}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setLangModalVisible(false)}>
                <MaterialIcons name="close" size={24} color={mutedIconColor} />
              </TouchableOpacity>
            </View>

            {(
              [
                { code: 'fr' as Locale, flag: '🇫🇷', label: 'Français' },
                { code: 'en' as Locale, flag: '🇬🇧', label: 'English' },
              ] as const
            ).map((opt) => {
              const selected = language === opt.code;
              return (
                <TouchableOpacity
                  key={opt.code}
                  activeOpacity={0.8}
                  onPress={() => {
                    setLanguage(opt.code);
                    setLangModalVisible(false);
                  }}
                  className={`flex-row items-center justify-between p-4 rounded-xl border ${
                    selected
                      ? 'border-primary bg-primary-tint'
                      : 'border-border bg-surface-muted'
                  }`}
                >
                  <View className="flex-row items-center gap-3">
                    <Text className="text-2xl">{opt.flag}</Text>
                    <Text className="text-base font-semibold text-foreground">
                      {opt.label}
                    </Text>
                  </View>
                  <MaterialIcons
                    name={selected ? 'radio-button-checked' : 'radio-button-unchecked'}
                    size={22}
                    color={selected ? iconColor : mutedIconColor}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
