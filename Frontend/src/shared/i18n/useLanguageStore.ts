import { create } from 'zustand'
import { Language } from './i18n'

type LanguageState = {
  language: Language
  toggleLanguage: () => void
}

export const useLanguageStore = create<LanguageState>()(set => ({
  language: Language.ru,
  toggleLanguage: () => set(state => ({ language: state.language === Language.ru ? Language.en : Language.ru }))
}))
