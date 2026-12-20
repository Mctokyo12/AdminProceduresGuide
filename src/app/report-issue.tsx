import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Si vous utilisez Expo, remplacez par :
// import { MaterialIcons } from '@expo/vector-icons';
// import { Language, translations } from './translations';
import { getTranslations , Locale } from '@/locales';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from '../../.expo/types/router';


interface SignalerModalProps {
  visible: boolean;
  language?: Locale;
  isDark?: boolean;
  procedureTitle?: string;
  onClose: () => void;
  onSubmitReport?: (payload: { description: string; contact: string }) => void;
}

export default function SignalerModal({
  visible,
  language = 'fr',
  isDark = false,
  procedureTitle,
  onClose,
  onSubmitReport,
}: SignalerModalProps) {
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = getTranslations();
  const s = t.signal;
  const primaryColor = isDark ? '#3FB68B' : '#00543B';
  const mutedColor = isDark ? '#A6B3AC' : '#6F7A73';

  const handleSubmit = () => {
    if (!description.trim()) return;
    onSubmitReport?.({
      description: description.trim(),
      contact: contact.trim(),
    });
    setSubmitted(true);
    setDescription('');
    setContact('');
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    // <View
    //   visible={visible}
    //   transparent
    //   animationType="slide"
    //   onRequestClose={handleClose}
    // >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className={`flex-1 bg-black/50 justify-end ${isDark ? 'dark' : ''}`}
      >
        <View className="bg-card rounded-t-3xl px-5 pt-3 pb-6 border-t border-border max-h-[88%]">
          {/* Poignée supérieure */}
          <View className="w-10 h-1 rounded-full bg-border self-center mb-3" />

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* En-tête Signalement */}
            <View className="flex-row items-start justify-between gap-2 mb-4">
              <View className="flex-1">
                <View className="flex-row flex-wrap items-center gap-2">
                  <View className="px-2 py-0.5 rounded bg-warning-surface">
                    <Text className="text-[10px] font-bold text-warning uppercase">
                      {s.badge}
                    </Text>
                  </View>
                  <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                    {s.procedurePrefix} {procedureTitle ?? s.defaultProcedure}
                  </Text>
                </View>
                <Text className="text-xl font-bold text-card-foreground mt-1.5">
                  {s.title}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleClose}
                className="w-9 h-9 rounded-full bg-surface-muted items-center justify-center"
              >
                <MaterialIcons name="close" size={20} color={mutedColor} />
              </TouchableOpacity>
            </View>

            {/* Encart d'information civique */}
            <View className="bg-primary-tint rounded-xl border border-primary/20 p-3.5 flex-row items-start gap-2.5 mb-4">
              <MaterialIcons
                name="info-outline"
                size={20}
                color={primaryColor}
                style={{ marginTop: 1 }}
              />
              <Text className="text-xs text-foreground leading-4 flex-1">
                {s.infoBanner}
              </Text>
            </View>

            {/* Champ Description du problème */}
            <View className="mb-4">
              <View className="flex-row items-center justify-between mb-1.5">
                <Text className="text-sm font-bold text-card-foreground">
                  {s.descriptionLabel}{' '}
                  <Text className="text-error">*</Text>
                </Text>
                <Text className="text-xs text-muted-foreground">
                  {s.descriptionHint}
                </Text>
              </View>

              <TextInput
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                placeholder={s.descriptionPlaceholder}
                placeholderTextColor={mutedColor}
                className="min-h-[96px] rounded-xl bg-background border border-input px-3.5 py-3 text-sm text-foreground"
              />
            </View>

            {/* Champ Contact facultatif */}
            <View className="mb-5">
              <Text className="text-sm font-bold text-card-foreground mb-1.5">
                {s.contactLabel}{' '}
                <Text className="font-normal text-muted-foreground">
                  {s.contactOptional}
                </Text>
              </Text>
              <TextInput
                value={contact}
                onChangeText={setContact}
                placeholder={s.contactPlaceholder}
                placeholderTextColor={mutedColor}
                keyboardType="email-address"
                autoCapitalize="none"
                className="rounded-xl bg-background border border-input px-3.5 py-3 text-sm text-foreground"
              />
            </View>

            {/* Bouton principal Envoyer */}
            <TouchableOpacity
              activeOpacity={0.85}
              disabled={!description.trim()}
              onPress={handleSubmit}
              className={`py-3.5 rounded-xl bg-primary flex-row items-center justify-center gap-2 mb-2.5 ${
                !description.trim() ? 'opacity-60' : ''
              }`}
            >
              <MaterialIcons name="send" size={18} color="#FFFFFF" />
              <Text className="text-sm font-bold text-primary-foreground">
                {s.submitBtn}
              </Text>
            </TouchableOpacity>

            {/* Bouton secondaire Annuler */}
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={()=>router.back()}
              className="py-3 rounded-xl bg-card border border-border items-center justify-center mb-4"
            >
              <Text className="text-sm font-semibold text-foreground">
                {s.cancelBtn}
              </Text>
            </TouchableOpacity>

            {/* Bannière de confirmation après envoi */}
            {submitted && (
              <View className="bg-primary-tint rounded-xl border border-primary/30 p-3.5 flex-row items-start gap-2.5">
                <MaterialIcons
                  name="check-circle-outline"
                  size={20}
                  color={primaryColor}
                  style={{ marginTop: 1 }}
                />
                <View className="flex-1">
                  <Text className="text-xs font-bold text-foreground">
                    {s.successTitle}
                  </Text>
                  <Text className="text-xs text-muted-foreground mt-0.5 leading-4">
                    {s.successDesc}
                  </Text>
                </View>
              </View>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    // </View>
  );
}
