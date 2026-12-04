import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';

const storageKey = 'demarchescm.settings.preferences';

export type SettingsPreferences = {
  notificationsEnabled: boolean;
  wifiOnly: boolean;
};

const defaultPreferences: SettingsPreferences = {
  notificationsEnabled: true,
  wifiOnly: true,
};

function isSettingsPreferences(value: unknown): value is SettingsPreferences {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return 'notificationsEnabled' in value
    && typeof value.notificationsEnabled === 'boolean'
    && 'wifiOnly' in value
    && typeof value.wifiOnly === 'boolean';
}

export function useSettingsPreferences() {
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [loadError, setLoadError] = useState<unknown>(null);
  const preferencesRef = useRef(defaultPreferences);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());
  const hasLocalUpdate = useRef(false);

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(storageKey)
      .then((storedValue) => {
        if (!storedValue) {
          return;
        }

        const parsed: unknown = JSON.parse(storedValue);
        if (!isSettingsPreferences(parsed)) {
          throw new Error('Stored settings preferences are invalid.');
        }

        if (active && !hasLocalUpdate.current) {
          preferencesRef.current = parsed;
          setPreferences(parsed);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(error);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const updatePreference = useCallback((
    key: keyof SettingsPreferences,
    value: boolean,
  ) => {
    const previous = preferencesRef.current;
    const next = { ...previous, [key]: value };
    hasLocalUpdate.current = true;
    preferencesRef.current = next;
    setPreferences(next);

    const pendingWrite = writeQueue.current
      .catch(() => undefined)
      .then(() => AsyncStorage.setItem(storageKey, JSON.stringify(next)));
    writeQueue.current = pendingWrite;

    return pendingWrite.catch((error: unknown) => {
      if (preferencesRef.current === next) {
        preferencesRef.current = previous;
        setPreferences(previous);
      }
      throw error;
    });
  }, []);

  return { preferences, updatePreference, loadError };
}
