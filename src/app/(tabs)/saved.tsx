import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Si vous utilisez Expo, remplacez par :
import { MaterialIcons } from '@expo/vector-icons';
import { getTranslations , Locale } from '@/locales';

type FicheFilter = 'all' | 'updates' | 'uptodate';

interface SavedFicheItem {
  id: string;
  agencyTag: string;
  sizeLabel: string;
  title: { fr: string; en: string };
  summary: { fr: string; en: string };
  certifiedBadge?: { fr: string; en: string };
  hasUpdate: boolean;
  updateTitle?: { fr: string; en: string };
  updateMeta?: { fr: string; en: string };
  documents: { fr: string[]; en: string[] };
  fee: { fr: string; en: string };
}

const INITIAL_FICHES: SavedFicheItem[] = [
  {
    id: 'cni',
    agencyTag: 'DGSN • Sûreté Nationale',
    sizeLabel: '850 Ko',
    title: {
      fr: "Carte Nationale d'Identité (CNI)",
      en: 'National Identity Card (CNI)',
    },
    summary: {
      fr: 'Première délivrance ou renouvellement...',
      en: 'First issuance or renewal...',
    },
    certifiedBadge: {
      fr: 'Certifié DGSN 2026',
      en: 'DGSN Certified 2026',
    },
    hasUpdate: false,
    fee: { fr: '10 000 FCFA (enrôlement biométrique)', en: '10,000 FCFA (biometric enrollment)' },
    documents: {
      fr: [
        "Copie certifiée conforme d'acte de naissance",
        'Certificat de nationalité camerounaise',
        'Justificatif de profession ou certificat de scolarité',
        'Certificat de perte (en cas de renouvellement pour perte)',
      ],
      en: [
        'Certified true copy of birth certificate',
        'Certificate of Cameroonian nationality',
        'Proof of occupation or school enrollment certificate',
        'Certificate of loss (if renewing due to loss)',
      ],
    },
  },
  {
    id: 'passeport',
    agencyTag: 'DGSN • Voyage & Titres',
    sizeLabel: '1.2 Mo',
    title: {
      fr: 'Passeport biométrique ordinaire',
      en: 'Ordinary Biometric Passport',
    },
    summary: {
      fr: 'Enrôlement 48h, pièces requises et timbr...',
      en: '48h enrollment, required documents & stamps...',
    },
    hasUpdate: true,
    updateTitle: {
      fr: "Nouveaux centres d'enrôlement",
      en: 'New enrollment centers',
    },
    updateMeta: {
      fr: 'Publié le 12/10/2026 (+45 Ko)',
      en: 'Published 12/10/2026 (+45 KB)',
    },
    fee: { fr: '110 000 FCFA (timbre officiel)', en: '110,000 FCFA (official stamp)' },
    documents: {
      fr: [
        'Fiche de pré-enrôlement passcam.cm',
        'Original et copie de la CNI valide',
        "Copie certifiée conforme d'acte de naissance",
      ],
      en: [
        'passcam.cm pre-enrollment receipt',
        'Original and copy of valid National ID',
        'Certified true copy of birth certificate',
      ],
    },
  },
  {
    id: 'acte-naissance',
    agencyTag: 'BUNEC • État Civil',
    sizeLabel: '420 Ko',
    title: {
      fr: 'Déclaration & Acte de naissance',
      en: 'Birth Declaration & Certificate',
    },
    summary: {
      fr: 'Délais légaux des 90 jours et jugement...',
      en: '90-day legal window & court judgment...',
    },
    certifiedBadge: {
      fr: 'Certifié BUNEC',
      en: 'BUNEC Certified',
    },
    hasUpdate: false,
    fee: { fr: 'Gratuit dans les 90 jours', en: 'Free within 90 days' },
    documents: {
      fr: [
        'Déclaration de naissance hospitalière',
        'Photocopies des CNI des deux parents',
        'Acte de mariage (si applicable)',
      ],
      en: [
        'Hospital birth notification',
        'Photocopies of both parents’ National IDs',
        'Marriage certificate (if applicable)',
      ],
    },
  },
  {
    id: 'casier-b3',
    agencyTag: 'MINJUSTICE • Tribunal Première Instance',
    sizeLabel: '610 Ko',
    title: {
      fr: 'Extrait de Casier Judiciaire (Bulletin N°3)',
      en: 'Criminal Record Extract (Bulletin No. 3)',
    },
    summary: {
      fr: 'Demande au Greffe du TPI du lieu de...',
      en: 'Application at the Court of First Instance...',
    },
    hasUpdate: true,
    updateTitle: {
      fr: 'Ajustement tarifaire du timbre',
      en: 'Fiscal stamp rate adjustment',
    },
    updateMeta: {
      fr: 'Modification loi de finances (+12 Ko)',
      en: 'Finance law update (+12 KB)',
    },
    fee: { fr: '2 500 FCFA (timbre 1 500 + greffe)', en: '2,500 FCFA (1,500 stamp + registry)' },
    documents: {
      fr: [
        "Copie d'acte de naissance",
        'Photocopie de la CNI ou passeport',
        'Timbre fiscal de 1 500 FCFA',
      ],
      en: [
        'Copy of birth certificate',
        'Photocopy of National ID or passport',
        '1,500 FCFA fiscal stamp',
      ],
    },
  },
];

interface MesFichesScreenProps {
  language?: Locale;
  isDark?: boolean;
  onChangeLanguage?: (lang: Locale) => void;
  onNavigateTab?: (tab: 'accueil' | 'mes-fiches' | 'assistant' | 'parametres') => void;
}

export default function MesFichesScreen({
  language: propLanguage,
  isDark = false,
  onChangeLanguage,
  onNavigateTab,
}: MesFichesScreenProps) {
  const [localLang, setLocalLang] = useState<Locale>(propLanguage ?? 'fr');
  const language = propLanguage ?? localLang;

  const [fiches, setFiches] = useState<SavedFicheItem[]>(INITIAL_FICHES);
  const [filter, setFilter] = useState<FicheFilter>('all');
  const [syncing, setSyncing] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [lastSyncLabel, setLastSyncLabel] = useState('09/10/2026 · 08:30');
  const [selectedFiche, setSelectedFiche] = useState<SavedFicheItem | null>(null);

  const t = getTranslations();
  const f = t.fiches;
  const primaryColor = isDark ? '#3FB68B' : '#00543B';
  const mutedColor = isDark ? '#A6B3AC' : '#6F7A73';
  const warningColor = isDark ? '#F5B83D' : '#6A4800';

  const updatesCount = useMemo(
    () => fiches.filter((item) => item.hasUpdate).length,
    [fiches]
  );

  const filteredFiches = useMemo(() => {
    if (filter === 'updates') return fiches.filter((item) => item.hasUpdate);
    if (filter === 'uptodate') return fiches.filter((item) => !item.hasUpdate);
    return fiches;
  }, [fiches, filter]);

  const toggleLanguageQuick = () => {
    const next: Locale = language === 'fr' ? 'en' : 'fr';
    setLocalLang(next);
    onChangeLanguage?.(next);
  };

  const handleSyncAll = () => {
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => {
      setFiches((prev) => prev.map((item) => ({ ...item, hasUpdate: false })));
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setLastSyncLabel(`${t.today} · ${hh}:${mm}`);
      setSyncing(false);
    }, 1200);
  };

  const handleUpdateOne = (id: string) => {
    setUpdatingId(id);
    setTimeout(() => {
      setFiches((prev) =>
        prev.map((item) => (item.id === id ? { ...item, hasUpdate: false } : item))
      );
      setUpdatingId(null);
    }, 900);
  };

  const handleDelete = (id: string) => {
    Alert.alert(f.deleteTitle, f.deleteMessage, [
      { text: t.cancel, style: 'cancel' },
      {
        text: f.deleteConfirm,
        style: 'destructive',
        onPress: () => setFiches((prev) => prev.filter((item) => item.id !== id)),
      },
    ]);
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
        contentContainerClassName="pt-5 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Titre & badge nombre de fiches */}
        <View className="flex-row items-start justify-between mb-4">
          <View className="flex-1 pr-2">
            <Text className="text-2xl font-bold text-foreground">{f.title}</Text>
            <Text className="text-sm text-muted-foreground mt-0.5">
              {f.subtitle}
            </Text>
          </View>
          <View className="flex-row items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint">
            <MaterialIcons name="cloud-queue" size={15} color={primaryColor} />
            <Text className="text-xs font-bold text-primary">
              {fiches.length}{' '}
              {fiches.length <= 1 ? f.countUnitSingular : f.countUnit}
            </Text>
          </View>
        </View>

        {/* Encart Mode hors-ligne actif */}
        <View className="bg-surface-muted rounded-xl p-4 mb-4 flex-row items-start gap-3">
          <MaterialIcons
            name="cloud-off"
            size={20}
            color={mutedColor}
            style={{ marginTop: 2 }}
          />
          <View className="flex-1">
            <View className="flex-row items-center justify-between gap-2">
              <Text className="text-sm font-bold text-foreground">
                {f.offlineTitle}
              </Text>
              <View className="px-2 py-0.5 rounded bg-card border border-border">
                <Text className="text-[10px] font-bold text-muted-foreground uppercase">
                  {f.offlineBadge}
                </Text>
              </View>
            </View>
            <Text className="text-xs text-muted-foreground mt-1 leading-4">
              {f.offlineDesc}
            </Text>
          </View>
        </View>

        {/* Carte Mémoire locale */}
        <View className="bg-card rounded-xl border border-border p-4 mb-5 gap-3">
          <View className="flex-row items-center justify-between gap-2">
            <View className="flex-row items-center gap-3 flex-1">
              <View className="w-10 h-10 rounded-lg bg-primary-tint items-center justify-center">
                <MaterialIcons name="sd-storage" size={20} color={primaryColor} />
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-card-foreground">
                  {f.memoryTitle}
                </Text>
                <Text className="text-xs text-muted-foreground">
                  4.2 {f.memoryUsedSuffix}
                </Text>
              </View>
            </View>
            <View className="px-2.5 py-1.5 rounded-lg bg-surface-muted">
              <Text className="text-[11px] font-bold text-muted-foreground text-right">
                {f.memoryScope}
              </Text>
            </View>
          </View>

          <View className="w-full h-1.5 rounded-full bg-track overflow-hidden">
            <View className="h-full rounded-full bg-primary-container w-1/4" />
          </View>

          <View className="flex-row items-center justify-between gap-2 pt-1">
            <View className="flex-row items-center gap-1.5 flex-1">
              <MaterialIcons name="history" size={16} color={mutedColor} />
              <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                {f.lastSyncPrefix} {lastSyncLabel}
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.85}
              disabled={syncing}
              onPress={handleSyncAll}
              className="px-4 py-2 rounded-xl bg-primary flex-row items-center gap-1.5"
            >
              {syncing ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <MaterialIcons name="sync" size={16} color="#FFFFFF" />
              )}
              <Text className="text-xs font-bold text-primary-foreground">
                {syncing ? f.syncingBtn : f.syncBtn}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Onglets de filtre */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-4"
          contentContainerClassName="gap-2 pr-2"
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilter('all')}
            className={`px-3.5 py-2 rounded-full flex-row items-center gap-2 border ${
              filter === 'all'
                ? 'bg-primary border-primary'
                : 'bg-card border-border'
            }`}
          >
            <Text
              className={`text-xs font-bold ${
                filter === 'all' ? 'text-primary-foreground' : 'text-foreground'
              }`}
            >
              {f.filterAll}
            </Text>
            <View
              className={`px-1.5 py-0.5 rounded-full ${
                filter === 'all' ? 'bg-white/20' : 'bg-surface-muted'
              }`}
            >
              <Text
                className={`text-[11px] font-bold ${
                  filter === 'all' ? 'text-primary-foreground' : 'text-foreground'
                }`}
              >
                {fiches.length}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilter('updates')}
            className={`px-3.5 py-2 rounded-full flex-row items-center gap-2 border ${
              filter === 'updates'
                ? 'bg-primary border-primary'
                : 'bg-card border-border'
            }`}
          >
            <View className="w-2 h-2 rounded-full bg-warning-border" />
            <Text
              className={`text-xs font-bold ${
                filter === 'updates' ? 'text-primary-foreground' : 'text-foreground'
              }`}
            >
              {f.filterUpdates}
            </Text>
            <View
              className={`px-1.5 py-0.5 rounded-full ${
                filter === 'updates' ? 'bg-white/20' : 'bg-surface-muted'
              }`}
            >
              <Text
                className={`text-[11px] font-bold ${
                  filter === 'updates'
                    ? 'text-primary-foreground'
                    : 'text-foreground'
                }`}
              >
                {updatesCount}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilter('uptodate')}
            className={`px-3.5 py-2 rounded-full flex-row items-center gap-1.5 border ${
              filter === 'uptodate'
                ? 'bg-primary border-primary'
                : 'bg-card border-border'
            }`}
          >
            <MaterialIcons
              name="check-circle-outline"
              size={15}
              color={filter === 'uptodate' ? '#FFFFFF' : primaryColor}
            />
            <Text
              className={`text-xs font-bold ${
                filter === 'uptodate'
                  ? 'text-primary-foreground'
                  : 'text-foreground'
              }`}
            >
              {f.filterUpToDate}
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Liste des fiches enregistrées */}
        {filteredFiches.length === 0 ? (
          <View className="bg-card rounded-xl border border-border p-6 items-center">
            <MaterialIcons name="folder-open" size={32} color={mutedColor} />
            <Text className="text-base font-bold text-foreground mt-2">
              {f.emptyTitle}
            </Text>
            <Text className="text-xs text-muted-foreground text-center mt-1">
              {f.emptyDesc}
            </Text>
          </View>
        ) : (
          <View className="gap-3.5 mb-5">
            {filteredFiches.map((item) => (
              <View
                key={item.id}
                className={`bg-card rounded-xl border overflow-hidden ${
                  item.hasUpdate
                    ? 'border-warning-border border-l-4'
                    : 'border-border'
                }`}
              >
                <View className="p-4 gap-3">
                  {/* Ligne supérieure : organisme + taille + corbeille */}
                  <View className="flex-row items-start justify-between gap-2">
                    <View className="flex-row flex-wrap items-center gap-2 flex-1">
                      <View className="px-2.5 py-1 rounded-full bg-primary-tint">
                        <Text className="text-[11px] font-bold text-primary">
                          {item.agencyTag}
                        </Text>
                      </View>
                      <Text className="text-xs text-muted-foreground">
                        • {item.sizeLabel}
                      </Text>
                    </View>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleDelete(item.id)}
                      className="p-1"
                    >
                      <MaterialIcons
                        name="delete-outline"
                        size={20}
                        color={mutedColor}
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Titre et résumé */}
                  <View>
                    <Text className="text-lg font-bold text-card-foreground leading-6">
                      {item.title[language]}
                    </Text>
                    <Text
                      className="text-sm text-muted-foreground mt-0.5"
                      numberOfLines={1}
                    >
                      {item.summary[language]}
                    </Text>
                  </View>

                  {/* Encart de mise à jour disponible (ambre) */}
                  {item.hasUpdate && item.updateTitle && (
                    <View className="bg-warning-surface rounded-xl p-3 flex-row items-center justify-between gap-2">
                      <View className="flex-row items-start gap-2.5 flex-1">
                        <MaterialIcons
                          name="update"
                          size={20}
                          color={warningColor}
                          style={{ marginTop: 2 }}
                        />
                        <View className="flex-1">
                          <Text
                            className="text-xs font-bold text-foreground"
                            numberOfLines={1}
                          >
                            {item.updateTitle[language]}
                          </Text>
                          <Text className="text-[11px] text-warning mt-0.5">
                            {item.updateMeta?.[language]}
                          </Text>
                        </View>
                      </View>

                      <TouchableOpacity
                        activeOpacity={0.85}
                        disabled={updatingId === item.id}
                        onPress={() => handleUpdateOne(item.id)}
                        className="px-3 py-2 rounded-lg bg-warning-border flex-row items-center gap-1"
                      >
                        <MaterialIcons name="download" size={15} color="#181D1B" />
                        <Text className="text-xs font-bold text-[#181D1B]">
                          {updatingId === item.id
                            ? f.updatingAction
                            : f.updateAction}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {/* Pied de carte */}
                  <View className="flex-row items-center justify-between gap-2 pt-1">
                    {item.certifiedBadge && !item.hasUpdate ? (
                      <View className="px-2.5 py-1 rounded-full bg-primary-tint flex-row items-center gap-1">
                        <MaterialIcons
                          name="verified"
                          size={14}
                          color={primaryColor}
                        />
                        <Text className="text-xs font-semibold text-primary">
                          {item.certifiedBadge[language]}
                        </Text>
                      </View>
                    ) : (
                      <View className="flex-row items-center gap-1">
                        <MaterialIcons
                          name="check-circle-outline"
                          size={15}
                          color={mutedColor}
                        />
                        <Text className="text-xs text-muted-foreground">
                          {f.availableOffline}
                        </Text>
                      </View>
                    )}

                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => setSelectedFiche(item)}
                      className="px-3.5 py-2 rounded-lg bg-surface-muted flex-row items-center gap-1"
                    >
                      <Text className="text-xs font-bold text-primary">
                        {f.consultBtn}
                      </Text>
                      <MaterialIcons
                        name="arrow-forward"
                        size={15}
                        color={primaryColor}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Conseil aux usagers */}
        <View className="bg-surface-muted rounded-xl p-4 flex-row items-start gap-3">
          <View className="w-9 h-9 rounded-full bg-primary-tint items-center justify-center">
            <MaterialIcons name="verified-user" size={18} color={primaryColor} />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-bold text-foreground">
              {f.adviceTitle}
            </Text>
            <Text className="text-xs text-muted-foreground mt-1 leading-4">
              {f.adviceText}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Barre de navigation inférieure */}
      <View className="bg-elevated border-t border-border flex-row items-center h-16 px-1">
        {(
          [
            { id: 'accueil', icon: 'home', label: t.nav.home },
            { id: 'mes-fiches', icon: 'folder-special', label: t.nav.saved, dot: fiches.length > 0 },
            { id: 'assistant', icon: 'support-agent', label: t.nav.assistant },
            { id: 'parametres', icon: 'settings', label: t.nav.settings },
          ] as const
        ).map((tab) => {
          const active = tab.id === 'mes-fiches';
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

      {/* Modale détail de la fiche */}
      <Modal
        visible={Boolean(selectedFiche)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedFiche(null)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-popover rounded-t-3xl p-5 max-h-[80%]">
            {selectedFiche && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View className="flex-row items-start justify-between gap-2 mb-3">
                  <View className="flex-1">
                    <Text className="text-xs font-bold text-primary">
                      {selectedFiche.agencyTag}
                    </Text>
                    <Text className="text-xl font-bold text-popover-foreground mt-0.5">
                      {selectedFiche.title[language]}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => setSelectedFiche(null)}>
                    <MaterialIcons name="close" size={24} color={mutedColor} />
                  </TouchableOpacity>
                </View>

                <View className="bg-surface-muted rounded-xl p-3 mb-4">
                  <Text className="text-sm font-bold text-primary">
                    {selectedFiche.fee[language]}
                  </Text>
                </View>

                <View className="gap-2 mb-5">
                  {selectedFiche.documents[language].map((doc) => (
                    <View key={doc} className="flex-row items-start gap-2">
                      <MaterialIcons
                        name="check-circle"
                        size={18}
                        color={primaryColor}
                      />
                      <Text className="text-sm text-foreground flex-1">{doc}</Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => setSelectedFiche(null)}
                  className="py-3 rounded-xl bg-primary items-center"
                >
                  <Text className="text-sm font-bold text-primary-foreground">
                    {t.close}
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
