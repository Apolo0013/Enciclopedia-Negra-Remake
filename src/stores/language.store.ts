import { create } from "zustand"
import type { Language } from "../shared/i18n/type"

type LanguageStore = {
    language: Language,
    setLanguage: (language: Language) => void
}

export const useLanguageStore = create<LanguageStore>(set => {
    return {
        language: "PT-BR",
        setLanguage: (language) => set({language})
    }
})