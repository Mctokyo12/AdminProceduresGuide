import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Si vous utilisez Expo, remplacez par :
// import { MaterialIcons } from '@expo/vector-icons';

import { getTranslations , Locale } from '@/locales';

type SearchCategory = 'all' | 'identite' | 'etat-civil' | 'justice';

interface SearchResultItem {
  id: string;
  category: Exclude<SearchCategory, 'all'>;
  agencyBadge: string;
  statusTag?: { fr: string; en: string; amber?: boolean };
  title: { fr: string; en: string };
  summary: { fr: string; en: string };
  feeLine: { fr: string; en: string };
  detailLine: { fr: string; en: string };
  verifiedDate: string;
  footerRight: { fr: string; en: string; icon?: string };
}

const SEARCH_ITEMS: SearchResultItem[] = [
  {
    id: 'passeport-biometrique',
    category: 'identite',
    agencyBadge: 'DGSN • Sûreté Nationale',
    statusTag: { fr: 'En ligne & Centre', en: 'Online & Center' },
    title: {
      fr: 'Passeport biométrique ordinaire',
      en: 'Ordinary Biometric Passport',
    },
    summary: {
      fr: 'Première délivrance ou renouvellement du passeport ordinaire camerounais (validité 5 ans).',
      en: 'First issuance or renewal of the ordinary Cameroonian passport (valid 5 years).',
    },
    feeLine: { fr: '110 000 FCFA', en: '110,000 FCFA' },
    detailLine: { fr: 'Délivrance en 48h', en: 'Issued in 48h' },
    verifiedDate: '12/09/2026',
    footerRight: { fr: 'Prioritaire', en: 'Priority', icon: 'bolt' },
  },
  {
    id: 'passeport-service',
    category: 'identite',
    agencyBadge: 'MINREX • Relations Extérieures',
    title: {
      fr: 'Passeport de service ou diplomatique',
      en: 'Service or Diplomatic Passport',
    },
    summary: {
      fr: "Procédure spécifique réservée aux agents de l'État en mission officielle.",
      en: 'Dedicated procedure reserved for State officials on official mission.',
    },
    feeLine: {
      fr: 'Gratuit sous couvert ministériel',
      en: 'Free under ministerial cover',
    },
    detailLine: { fr: 'MINREX', en: 'MINREX' },
    verifiedDate: '12/09/2026',
    footerRight: { fr: 'Sur ordre de mission', en: 'Mission order required' },
  },
  {
    id: 'passeport-duplicata',
    category: 'justice',
    agencyBadge: 'DGSN • MINJUSTICE',
    statusTag: { fr: 'Procédure mixte', en: 'Mixed procedure', amber: true },
    title: {
      fr: 'Duplicata de passeport (perte ou vol)',
      en: 'Passport Duplicate (Loss or Theft)',
    },
    summary: {
      fr: 'Démarches et pièces justificatives obligatoires en cas de perte de passeport.',
      en: 'Mandatory steps and supporting documents in case of a lost or stolen passport.',
    },
    feeLine: { fr: '110 000 FCFA', en: '110,000 FCFA' },
    detailLine: {
      fr: 'Déclaration de perte (TPI)',
      en: 'Certificate of loss (Court)',
    },
    verifiedDate: '12/09/2026',
    footerRight: { fr: '3 justificatifs', en: '3 documents', icon: 'description' },
  },
  {
    id: 'laissez-passer',
    category: 'identite',
    agencyBadge: 'Postes Diplomatiques & DGSN',
    title: {
      fr: "Laissez-passer consulaire d'urgence",
      en: 'Emergency Consular Laissez-Passer',
    },
    summary: {
      fr: 'Titre de voyage d’urgence pour ressortissants camerounais en situation exceptionnelle.',
      en: 'Emergency travel document for Cameroonian citizens in exceptional situations.',
    },
    feeLine: {
      fr: 'Tarif consulaire réglementé',
      en: 'Regulated consular fee',
    },
    detailLine: { fr: 'Ambassades & DGSN', en: 'Embassies & DGSN' },
    verifiedDate: '12/09/2026',
    footerRight: { fr: 'Validité 30 jours', en: 'Valid 30 days' },
  },
];

interface RechercheScreenProps {
  initialQuery?: string;
  language?: Locale;
  isDark?: boolean;
  onBack?: () => void;
  onChangeLanguage?: (lang: Locale) => void;
  onSelectResult?: (itemId: string) => void;
  onOpenAssistant?: () => void;
  onNavigateTab?: (tab: 'accueil' | 'mes-fiches' | 'assistant' | 'parametres') => void;
}

export default function RechercheScreen({
  initialQuery = 'passeport',
  language: propLanguage,
  isDark = false,
  onBack,
  onChangeLanguage,
  onSelectResult,
  onOpenAssistant,
  onNavigateTab,
}: RechercheScreenProps) {
  const [localLang, setLocalLang] = useState<Locale>(propLanguage ?? 'fr');
  const language = propLanguage ?? localLang;

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<SearchCategory>('all');

  const t = getTranslations();
  const r = t.recherche;
  const primaryColor = isDark ? '#3FB68B' : '#00543B';
  const mutedColor = isDark ? '#A6B3AC' : '#6F7A73';
  const warningColor = isDark ? '#F5B83D' : '#7F5700';

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEARCH_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const text = `${item.title[language]} ${item.summary[language]} ${item.agencyBadge}`.toLowerCase();
      return text.includes(q);
    });
  }, [category, language, query]);

  const toggleLanguageQuick = () => {
    const next: Locale = language === 'fr' ? 'en' : 'fr';
    setLocalLang(next);
    onChangeLanguage?.(next);
  };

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
          onPress={toggleLanguageQuick}
          className="px-2.5 h-9 rounded-full bg-primary flex-row items-center gap-1"
        >
          <MaterialIcons name="translate" size={16} color="#FFFFFF" />
          <Text className="text-xs font-bold text-header-foreground uppercase">
            {language}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 bg-background px-4"
        contentContainerClassName="pt-4 pb-24 gap-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Champ de recherche */}
        <View className="bg-card rounded-full border border-border px-3 py-1.5 flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => (onBack ? onBack() : onNavigateTab?.('accueil'))}
            className="p-1"
          >
            <MaterialIcons name="arrow-back" size={20} color={primaryColor} />
          </TouchableOpacity>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={r.placeholder}
            placeholderTextColor={mutedColor}
            className="flex-1 text-base text-foreground py-2"
          />

          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              className="w-7 h-7 rounded-full bg-surface-muted items-center justify-center"
            >
              <MaterialIcons name="close" size={16} color={mutedColor} />
            </TouchableOpacity>
          )}
        </View>

        {/* Compteur de résultats */}
        <View className="flex-row items-center justify-between px-0.5">
          <Text className="text-sm text-foreground">
            <Text className="font-bold">{results.length} </Text>
            {query.trim()
              ? `${results.length <= 1 ? r.resultFor : r.resultsFor} « ${query.trim()} »`
              : r.allResults}
          </Text>
          <View className="px-2.5 py-1 rounded-full bg-card border border-border flex-row items-center gap-1">
            <MaterialIcons
              name="check-circle-outline"
              size={14}
              color={primaryColor}
            />
            <Text className="text-[11px] font-medium text-muted-foreground">
              {r.upToDateBadge}
            </Text>
          </View>
        </View>

        {/* Filtres par catégorie */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pr-2"
        >
          {(
            [
              { id: 'all', label: r.filterAll, count: results.length },
              { id: 'identite', label: r.filterIdentity },
              { id: 'etat-civil', label: r.filterCivil },
              { id: 'justice', label: r.filterJustice },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                activeOpacity={0.8}
                onPress={() => setCategory(tab.id)}
                className={`px-3.5 py-2 rounded-full flex-row items-center gap-2 border ${
                  active
                    ? 'bg-primary border-primary'
                    : 'bg-card border-border'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    active ? 'text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  {tab.label}
                </Text>
                {'count' in tab && (
                  <View
                    className={`px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-white/20' : 'bg-surface-muted'
                    }`}
                  >
                    <Text
                      className={`text-[11px] font-bold ${
                        active ? 'text-primary-foreground' : 'text-foreground'
                      }`}
                    >
                      {tab.count}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Liste des résultats */}
        <View className="gap-3.5">
          {results.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => onSelectResult?.(item.id)}
              className="bg-card rounded-2xl border border-border p-4 gap-3"
            >
              <View className="flex-row items-start justify-between gap-2">
                <View className="flex-row flex-wrap items-center gap-2 flex-1">
                  <View className="px-2.5 py-1 rounded-full bg-primary-tint">
                    <Text className="text-[11px] font-bold text-primary">
                      {item.agencyBadge}
                    </Text>
                  </View>
                  {item.statusTag && (
                    <View className="flex-row items-center gap-1">
                      <View
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.statusTag.amber ? 'bg-warning-border' : 'bg-primary'
                        }`}
                      />
                      <Text className="text-[11px] text-muted-foreground">
                        {item.statusTag[language]}
                      </Text>
                    </View>
                  )}
                </View>
                <View className="w-8 h-8 rounded-full bg-surface-muted items-center justify-center">
                  <MaterialIcons name="chevron-right" size={18} color={mutedColor} />
                </View>
              </View>

              <View>
                <Text className="text-base font-bold text-card-foreground">
                  {item.title[language]}
                </Text>
                <Text className="text-xs text-muted-foreground mt-1 leading-4">
                  {item.summary[language]}
                </Text>
              </View>

              {/* Encart tarif & délai */}
              <View className="bg-surface-muted rounded-xl px-3 py-2.5 gap-1">
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="payments" size={15} color={primaryColor} />
                  <Text className="text-xs font-bold text-foreground">
                    {item.feeLine[language]}
                  </Text>
                </View>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="schedule" size={14} color={mutedColor} />
                  <Text className="text-xs text-muted-foreground">
                    {item.detailLine[language]}
                  </Text>
                </View>
              </View>

              {/* Pied de carte */}
              <View className="flex-row items-center justify-between">
                <View className="px-2.5 py-1 rounded-full bg-warning-surface flex-row items-center gap-1">
                  <MaterialIcons name="verified" size={13} color={warningColor} />
                  <Text className="text-[11px] font-semibold text-warning">
                    {r.verifiedOn} {item.verifiedDate}
                  </Text>
                </View>
                <View className="flex-row items-center gap-1">
                  {item.footerRight.icon && (
                    <MaterialIcons
                      name={item.footerRight.icon}
                      size={14}
                      color={mutedColor}
                    />
                  )}
                  <Text className="text-xs text-muted-foreground font-medium">
                    {item.footerRight[language]}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Encart Vous ne trouvez pas ? */}
        <View className="bg-surface-muted rounded-2xl p-4 gap-3">
          <View className="flex-row items-start gap-3">
            <View className="w-10 h-10 rounded-full bg-primary-tint items-center justify-center">
              <MaterialIcons name="support-agent" size={20} color={primaryColor} />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center gap-1.5">
                <Text className="text-base font-bold text-foreground">
                  {r.notFoundTitle}
                </Text>
                <View className="w-2 h-2 rounded-full bg-warning-border" />
              </View>
              <Text className="text-xs text-muted-foreground mt-1 leading-4">
                {r.notFoundDesc}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              onOpenAssistant ? onOpenAssistant() : onNavigateTab?.('assistant')
            }
            className="py-3 rounded-xl bg-primary flex-row items-center justify-center gap-2"
          >
            <MaterialIcons name="chat" size={17} color="#FFFFFF" />
            <Text className="text-sm font-bold text-primary-foreground">
              {r.chatCta}
            </Text>
          </TouchableOpacity>

          <View className="flex-row items-center justify-center gap-1">
            <MaterialIcons
              name="check-circle-outline"
              size={14}
              color={primaryColor}
            />
            <Text className="text-xs text-muted-foreground">
              {r.instantFree}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Barre de navigation inférieure */}
      <View className="bg-elevated border-t border-border flex-row items-center h-16 px-1">
        {(
          [
            { id: 'accueil', icon: 'home', label: t.nav.home },
            { id: 'mes-fiches', icon: 'folder-special', label: t.nav.saved, dot: true },
            { id: 'assistant', icon: 'support-agent', label: t.nav.assistant },
            { id: 'parametres', icon: 'settings', label: t.nav.settings },
          ] as const
        ).map((tab) => {
          const active = tab.id === 'accueil';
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
                  color={active ? primaryColor : mutedColor}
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
    </SafeAreaView>
  );
}
