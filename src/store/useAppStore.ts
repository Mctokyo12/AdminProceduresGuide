import {create} from 'zustand'
import {persist , createJSONStorage } from "zustand/middleware"
import AsyncStorage from '@react-native-async-storage/async-storage' 

import { AppSettings } from '@/types'

export const useAppStore = create<AppSettings>()(
    persist(
        (set)=>({
            language: "fr",
            theme: "light",
            pays: null,
            onboardingDone: false,
            hasHydrated: false,
            changeLangue: (language) => set({language}),
            completeOnboarding: (language , pays)=> set({language , pays , onboardingDone: true}) ,
            setHasHydrated : (v)=> set({hasHydrated: v})
        }),
        {
            name: "app-settings",
            storage: createJSONStorage(()=> AsyncStorage),
            partialize: (s)=>({
                language: s.language,
                pays: s.pays,
                onboardingDone: s.onboardingDone,
            }),
            onRehydrateStorage: ()=>(state)=> state?.setHasHydrated(true),
        }
    )
)