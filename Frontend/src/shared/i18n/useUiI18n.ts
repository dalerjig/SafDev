import { useShallow } from 'zustand/react/shallow'
import { errorI18n } from './ErrorI18n'
import type { ErrorI18nKeys } from './ErrorI18n'
import { uiI18n } from './UiI18n'
import type { UiI18nKeys } from './UiI18n'
import { useLanguageStore } from './useLanguageStore'

export const useUiI18n = () => {
  const { language, toggleLanguage } = useLanguageStore(
    useShallow(state => ({ language: state.language, toggleLanguage: state.toggleLanguage }))
  )

  return {
    language,
    toggleLanguage,
    t: (key: UiI18nKeys) => uiI18n(key, language),
    tError: (key: ErrorI18nKeys) => errorI18n(key, language)
  }
}
