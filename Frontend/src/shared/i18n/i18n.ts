export enum Language {
  ru = 'ru',
  en = 'en'
}

export type I18nRegistry<Key extends PropertyKey> = Record<Key, Record<Language, string>>

export const t8 = <Key extends PropertyKey>(
  registry: I18nRegistry<Key>,
  key: Key,
  language: Language
): string => registry[key][language]
