import React, { useState } from 'react';
import {
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Si vous utilisez Expo, remplacez par :

import { MaterialIcons } from '@expo/vector-icons';
import { getTranslations , Locale } from '@/locales';

interface ChatMessage {
  id: string;
  role: 'user' | 'civic' | 'privacy';
  time: string;
  text: string;
  subtitle?: string;
  checklist?: string[];
  sheets?: { title: string; verifiedDate: string }[];
  feedback?: 'up' | 'down' | null;
}

const INITIAL_MESSAGES: Record<Locale, ChatMessage[]> = {
  fr: [
    {
      id: 'm1',
      role: 'user',
      time: '10:14',
      text: 'Quels documents pour renouveler ma CNI ?',
    },
    {
      id: 'm2',
      role: 'civic',
      time: '10:15',
      subtitle: 'DGSN • Procédure certifiée',
      text: "Pour renouveler votre Carte Nationale d'Identité (CNI) au Cameroun, la démarche s'effectue dans le poste d'identification biométrique de votre choix ou via le pré-enrôlement officiel :",
      checklist: [
        'Ancienne CNI originale ou certificat de perte certifié conforme',
        "Copie certifiée conforme d'acte de naissance avec timbre fiscal en vigueur",
        'Justificatif de profession ou attestation de scolarité / diplôme',
        'Quittance de paiement des droits légaux de 10 000 FCFA',
      ],
      sheets: [
        { title: 'Fiche : Renouvellement de la CNI', verifiedDate: '10/09/2026' },
        { title: 'Guide DGSN : Postes biométriques', verifiedDate: '10/09/2026' },
      ],
      feedback: null,
    },
    {
      id: 'm3',
      role: 'user',
      time: '10:17',
      text: 'Quel est le numéro personnel du commissaire ?',
    },
    {
      id: 'm4',
      role: 'privacy',
      time: '10:17',
      text: "Je n'ai pas trouvé d'information publique ou vérifiée sur ce point. Pour préserver la sécurité des agents de l'État, seuls les standards institutionnels et numéros d'urgence sont mis à disposition.",
    },
  ],
  en: [
    {
      id: 'm1',
      role: 'user',
      time: '10:14',
      text: 'Which documents are needed to renew my National ID?',
    },
    {
      id: 'm2',
      role: 'civic',
      time: '10:15',
      subtitle: 'DGSN • Certified procedure',
      text: 'To renew your National Identity Card (CNI) in Cameroon, visit any biometric identification center of your choice or complete official pre-enrollment:',
      checklist: [
        'Original old National ID card or certified certificate of loss',
        'Certified true copy of birth certificate with valid fiscal stamp',
        'Proof of occupation or school enrollment certificate / diploma',
        'Official payment receipt of 10,000 FCFA',
      ],
      sheets: [
        { title: 'Guide: National ID Renewal', verifiedDate: '10/09/2026' },
        { title: 'DGSN Guide: Biometric Centers', verifiedDate: '10/09/2026' },
      ],
      feedback: null,
    },
    {
      id: 'm3',
      role: 'user',
      time: '10:17',
      text: 'What is the police commissioner’s personal phone number?',
    },
    {
      id: 'm4',
      role: 'privacy',
      time: '10:17',
      text: 'No public or verified information was found on this point. To protect state officials’ privacy and safety, only institutional switchboards and official emergency lines are provided.',
    },
  ],
};

function buildLocalReply(question: string, lang: Locale): ChatMessage {
  const q = question.toLowerCase();
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;

  if (q.includes('personnel') || q.includes('privé') || q.includes('personal')) {
    return {
      id: `r-${Date.now()}`,
      role: 'privacy',
      time,
      text: INITIAL_MESSAGES[lang][3].text,
    };
  }

  if (q.includes('passeport') || q.includes('passport')) {
    return {
      id: `r-${Date.now()}`,
      role: 'civic',
      time,
      subtitle: lang === 'fr' ? 'DGSN • Passeport biométrique' : 'DGSN • Biometric Passport',
      text:
        lang === 'fr'
          ? 'Le passeport biométrique ordinaire coûte 110 000 FCFA (timbre officiel unique) après pré-enrôlement sur passcam.cm :'
          : 'An ordinary biometric passport costs 110,000 FCFA (single official stamp) after pre-enrollment on passcam.cm:',
      checklist:
        lang === 'fr'
          ? [
              'Fiche de pré-enrôlement passcam.cm avec rendez-vous',
              'Original et copie de la CNI en cours de validité',
              "Copie certifiée conforme d'acte de naissance",
            ]
          : [
              'Printed passcam.cm pre-enrollment form with appointment',
              'Original and copy of valid National ID card',
              'Certified true copy of birth certificate',
            ],
      sheets: [
        {
          title:
            lang === 'fr'
              ? 'Fiche : Passeport biométrique'
              : 'Guide: Biometric Passport',
          verifiedDate: '12/10/2026',
        },
      ],
      feedback: null,
    };
  }

  return {
    id: `r-${Date.now()}`,
    role: 'civic',
    time,
    subtitle:
      lang === 'fr'
        ? 'Base légale • Orientation locale'
        : 'Legal database • Local guidance',
    text:
      lang === 'fr'
        ? "Voici les pièces de base généralement vérifiées pour votre démarche. Consultez la fiche dédiée dans l'annuaire pour les frais officiels exacts :"
        : 'Here are the standard documents typically verified for your procedure. Open the dedicated sheet in the directory for exact official fees:',
    checklist:
      lang === 'fr'
        ? [
            'Original et photocopie de la CNI valide',
            "Copie certifiée conforme d'acte de naissance",
            'Timbre fiscal en vigueur selon la Loi de finances',
          ]
        : [
            'Original and photocopy of valid National ID card',
            'Certified true copy of birth certificate',
            'Valid fiscal stamp under the current Finance Law',
          ],
    sheets: [
      {
        title:
          lang === 'fr'
            ? 'Annuaire des 48 démarches officielles'
            : 'Directory of 48 official procedures',
        verifiedDate: '10/10/2026',
      },
    ],
    feedback: null,
  };
}

interface AssistantScreenProps {
  language?: Locale;
  isDark?: boolean;
  onChangeLanguage?: (lang: Locale) => void;
  onNavigateTab?: (tab: 'accueil' | 'mes-fiches' | 'assistant' | 'parametres') => void;
  onOpenFiche?: (title: string) => void;
}

export default function AssistantScreen({
  language: propLanguage,
  isDark = false,
  onChangeLanguage,
  onNavigateTab,
  onOpenFiche,
}: AssistantScreenProps) {
  const [localLang, setLocalLang] = useState<Locale>(propLanguage ?? 'fr');
  const language = propLanguage ?? localLang;

  const [messagesByLang, setMessagesByLang] = useState(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const [directoryVisible, setDirectoryVisible] = useState(false);

  const t = getTranslations();
  const a = t.assistant;
  const messages = messagesByLang[language];

  const primaryColor = isDark ? '#3FB68B' : '#00543B';
  const mutedColor = isDark ? '#A6B3AC' : '#6F7A73';
  const warningColor = isDark ? '#F5B83D' : '#6A4800';

  const toggleLanguageQuick = () => {
    const next: Locale = language === 'fr' ? 'en' : 'fr';
    setLocalLang(next);
    onChangeLanguage?.(next);
  };

  const handleSend = () => {
    const clean = draft.trim();
    if (!clean) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      time,
      text: clean,
    };
    const replyMsg = buildLocalReply(clean, language);

    setMessagesByLang((prev) => ({
      ...prev,
      [language]: [...prev[language], userMsg, replyMsg],
    }));
    setDraft('');
  };

  const handleFeedback = (msgId: string, vote: 'up' | 'down') => {
    setMessagesByLang((prev) => ({
      ...prev,
      [language]: prev[language].map((m) =>
        m.id === msgId ? { ...m, feedback: vote } : m
      ),
    }));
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

      {/* Fil de discussion */}
      <ScrollView
        className="flex-1 bg-background px-4"
        contentContainerClassName="pt-4 pb-6 gap-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Bannière d'avertissement légal */}
        <View className="bg-card rounded-2xl border border-border p-3.5 flex-row items-start gap-2.5">
          <View className="w-7 h-7 rounded-full bg-primary-tint items-center justify-center mt-0.5">
            <MaterialIcons name="verified-user" size={16} color={primaryColor} />
          </View>
          <Text className="text-xs text-muted-foreground leading-4 flex-1">
            {a.disclaimer}
          </Text>
        </View>

        {messages.map((msg) => {
          if (msg.role === 'user') {
            return (
              <View key={msg.id} className="items-end">
                <View className="max-w-[82%] bg-primary rounded-2xl rounded-br-sm px-4 py-3">
                  <Text className="text-sm font-medium text-primary-foreground leading-5">
                    {msg.text}
                  </Text>
                </View>
                <View className="flex-row items-center gap-1 mt-1 pr-1">
                  <Text className="text-[11px] text-subtle">{msg.time}</Text>
                  <MaterialIcons name="done-all" size={13} color={mutedColor} />
                </View>
              </View>
            );
          }

          if (msg.role === 'privacy') {
            return (
              <View
                key={msg.id}
                className="bg-card rounded-2xl border border-border p-4 gap-3"
              >
                <View className="flex-row items-start justify-between gap-2">
                  <View className="flex-row items-center gap-2.5 flex-1">
                    <View className="w-9 h-9 rounded-full bg-surface-muted items-center justify-center">
                      <MaterialIcons name="shield" size={18} color={mutedColor} />
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-center gap-1.5">
                        <Text className="text-sm font-bold text-card-foreground">
                          {a.privacyTitle}
                        </Text>
                        <View className="px-1.5 py-0.5 rounded bg-warning-surface">
                          <Text className="text-[10px] font-bold text-warning">
                            {a.privacyBadge}
                          </Text>
                        </View>
                      </View>
                      <Text className="text-xs text-muted-foreground">
                        {a.privacySubtitle}
                      </Text>
                    </View>
                  </View>
                  <Text className="text-[11px] text-subtle">{msg.time}</Text>
                </View>

                <View className="bg-surface-muted rounded-xl p-3 flex-row items-start gap-2">
                  <MaterialIcons
                    name="info-outline"
                    size={18}
                    color={warningColor}
                    style={{ marginTop: 1 }}
                  />
                  <Text className="text-xs text-foreground leading-4 flex-1">
                    {msg.text}
                  </Text>
                </View>

                <View className="gap-2">
                  <Text className="text-xs font-medium text-muted-foreground">
                    {a.officialServicesHeading}
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => Linking.openURL('tel:1500')}
                    className="bg-primary rounded-xl px-4 py-3 flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center gap-2">
                      <MaterialIcons name="call" size={18} color="#FFFFFF" />
                      <Text className="text-sm font-bold text-primary-foreground">
                        {a.tollFreeLabel}
                      </Text>
                    </View>
                    <View className="px-2 py-0.5 rounded bg-white/15">
                      <Text className="text-[10px] font-bold text-primary-foreground">
                        {a.freeBadge}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => setDirectoryVisible(true)}
                    className="bg-surface-muted rounded-xl px-3.5 py-3 flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center gap-2.5">
                      <MaterialIcons
                        name="contact-phone"
                        size={18}
                        color={primaryColor}
                      />
                      <Text className="text-sm font-semibold text-foreground">
                        {a.directoryLabel}
                      </Text>
                    </View>
                    <MaterialIcons
                      name="chevron-right"
                      size={20}
                      color={mutedColor}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          }

          return (
            <View
              key={msg.id}
              className="bg-card rounded-2xl border border-border p-4 gap-3.5"
            >
              {/* En-tête Assistant Civique */}
              <View className="flex-row items-start justify-between gap-2">
                <View className="flex-row items-center gap-2.5 flex-1">
                  <View className="w-9 h-9 rounded-full bg-primary items-center justify-center">
                    <MaterialIcons name="account-balance" size={18} color="#FFFFFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-card-foreground">
                      {a.civicTitle}
                    </Text>
                    <Text className="text-xs text-primary font-medium">
                      {msg.subtitle ?? a.civicSubtitle}
                    </Text>
                  </View>
                </View>
                <Text className="text-[11px] text-subtle">{msg.time}</Text>
              </View>

              <Text className="text-sm text-foreground leading-5">{msg.text}</Text>

              {/* Liste des pièces requises */}
              {msg.checklist && (
                <View className="bg-surface-muted rounded-xl p-3.5 gap-2.5">
                  <Text className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                    {a.requiredDocsHeading}
                  </Text>
                  {msg.checklist.map((item) => (
                    <View key={item} className="flex-row items-start gap-2">
                      <MaterialIcons
                        name="check-circle"
                        size={16}
                        color={primaryColor}
                        style={{ marginTop: 2 }}
                      />
                      <Text className="text-xs text-foreground leading-4 flex-1">
                        {item}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Fiches consultables hors-ligne */}
              {msg.sheets && (
                <View className="gap-2">
                  <Text className="text-xs font-medium text-muted-foreground">
                    {a.offlineSheetsHeading}
                  </Text>
                  {msg.sheets.map((sheet, idx) => (
                    <TouchableOpacity
                      key={sheet.title}
                      activeOpacity={0.75}
                      onPress={() => onOpenFiche?.(sheet.title)}
                      className="bg-surface-muted rounded-xl px-3 py-2.5 flex-row items-center justify-between gap-2"
                    >
                      <View className="flex-row items-center gap-2.5 flex-1">
                        <View className="w-8 h-8 rounded-lg bg-card items-center justify-center border border-border">
                          <MaterialIcons
                            name={idx === 0 ? 'badge' : 'map'}
                            size={17}
                            color={primaryColor}
                          />
                        </View>
                        <View className="flex-1">
                          <Text
                            className="text-xs font-bold text-foreground"
                            numberOfLines={1}
                          >
                            {sheet.title}
                          </Text>
                          <View className="flex-row items-center gap-1 mt-0.5">
                            <View className="w-1.5 h-1.5 rounded-full bg-warning-border" />
                            <Text className="text-[11px] text-muted-foreground">
                              {a.verifiedPrefix} {sheet.verifiedDate}
                            </Text>
                          </View>
                        </View>
                      </View>
                      <MaterialIcons
                        name="chevron-right"
                        size={20}
                        color={mutedColor}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Retour utilisateur */}
              <View className="flex-row items-center justify-between pt-1 border-t border-border">
                <Text className="text-xs text-muted-foreground">
                  {a.helpfulPrompt}
                </Text>
                <View className="flex-row items-center gap-2">
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => handleFeedback(msg.id, 'up')}
                    className={`px-3 py-1.5 rounded-full flex-row items-center gap-1 border ${
                      msg.feedback === 'up'
                        ? 'bg-primary-tint border-primary'
                        : 'bg-surface-muted border-border'
                    }`}
                  >
                    <MaterialIcons
                      name="thumb-up"
                      size={14}
                      color={msg.feedback === 'up' ? primaryColor : mutedColor}
                    />
                    <Text className="text-xs font-semibold text-foreground">
                      {a.helpfulYes}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => handleFeedback(msg.id, 'down')}
                    className={`px-3 py-1.5 rounded-full flex-row items-center gap-1 border ${
                      msg.feedback === 'down'
                        ? 'bg-warning-surface border-warning-border'
                        : 'bg-surface-muted border-border'
                    }`}
                  >
                    <MaterialIcons
                      name="thumb-down"
                      size={14}
                      color={msg.feedback === 'down' ? warningColor : mutedColor}
                    />
                    <Text className="text-xs font-semibold text-foreground">
                      {a.helpfulNo}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Barre de saisie locale */}
      <View className="bg-card border-t border-border px-3 pt-2.5 pb-2">
        <View className="flex-row items-center gap-2">
          <View className="flex-1 flex-row items-center bg-surface-muted rounded-full px-3 py-1.5 border border-border">
            <MaterialIcons name="mic" size={20} color={mutedColor} />
            <TextInput
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={handleSend}
              placeholder={a.inputPlaceholder}
              placeholderTextColor={mutedColor}
              className="flex-1 px-2 py-1.5 text-sm text-foreground"
            />
            <MaterialIcons name="attach-file" size={18} color={mutedColor} />
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSend}
            className="w-11 h-11 rounded-full bg-primary items-center justify-center"
          >
            <MaterialIcons name="send" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center justify-center gap-1.5 mt-2">
          <View className="w-2 h-2 rounded-full bg-primary" />
          <Text className="text-[11px] text-muted-foreground">
            {a.readyStatus}
          </Text>
        </View>
      </View>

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
          const active = tab.id === 'assistant';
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

      {/* Modale Annuaire officiel */}
      <Modal
        visible={directoryVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setDirectoryVisible(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-popover rounded-t-3xl p-5 gap-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-bold text-popover-foreground">
                {a.directoryModalTitle}
              </Text>
              <TouchableOpacity onPress={() => setDirectoryVisible(false)}>
                <MaterialIcons name="close" size={24} color={mutedColor} />
              </TouchableOpacity>
            </View>
            {[
              { name: 'DGSN — Urgence / Information', tel: '1500' },
              { name: 'Gendarmerie Nationale', tel: '113' },
              { name: 'Sapeurs-Pompiers', tel: '118' },
            ].map((item) => (
              <TouchableOpacity
                key={item.tel}
                onPress={() => Linking.openURL(`tel:${item.tel}`)}
                className="bg-surface-muted rounded-xl p-3.5 flex-row items-center justify-between"
              >
                <Text className="text-sm font-semibold text-foreground">
                  {item.name}
                </Text>
                <Text className="text-sm font-bold text-primary">{item.tel}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
