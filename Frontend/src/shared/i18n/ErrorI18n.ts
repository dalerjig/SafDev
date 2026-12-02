import { Language, t8 } from './i18n'
import type { I18nRegistry } from './i18n'
import { useLanguageStore } from './useLanguageStore'

export enum ErrorI18nKeys {
  SessionRestoreFailed,
  SearchFailed,
  ServerUnavailable,
  UserNotFound,
  SignInAgain,
  ServerTimeout,
  ConnectionFailed,
  InvalidCredentials,
  LoginValidation,
  TooManyAttempts,
  LoginFailed,
  LogoutFailed,
  RegistrationFailed,
  RegistrationValidation,
  TooManyRequests,
  ContactsLoadFailed,
  ContactAddFailed,
  SelfContact,
  ContactAlreadyExists,
  InvalidPublicId
}

const { ru, en } = Language

const ErrorI18nRegistry = {
  [ErrorI18nKeys.SessionRestoreFailed]: {
    [ru]: 'Не удалось проверить вход. Проверьте подключение и попробуйте снова.',
    [en]: 'Unable to check your session. Check your connection and try again.'
  },
  [ErrorI18nKeys.SearchFailed]: {
    [ru]: 'Не удалось найти пользователя. Попробуйте ещё раз.',
    [en]: 'Unable to find the user. Please try again.'
  },
  [ErrorI18nKeys.ServerUnavailable]: {
    [ru]: 'Не удалось связаться с сервером.',
    [en]: 'Unable to reach the server.'
  },
  [ErrorI18nKeys.UserNotFound]: {
    [ru]: 'Пользователь не найден.',
    [en]: 'User not found.'
  },
  [ErrorI18nKeys.SignInAgain]: {
    [ru]: 'Войдите в аккаунт заново.',
    [en]: 'Please log in again.'
  },
  [ErrorI18nKeys.ServerTimeout]: {
    [ru]: 'Сервер не ответил вовремя. Попробуйте позже.',
    [en]: 'The server did not respond in time. Please try again later.'
  },
  [ErrorI18nKeys.ConnectionFailed]: {
    [ru]: 'Не удалось связаться с сервером. Проверьте подключение.',
    [en]: 'Unable to reach the server. Check your connection.'
  },
  [ErrorI18nKeys.InvalidCredentials]: {
    [ru]: 'Неверный ID или пароль.',
    [en]: 'Incorrect ID or password.'
  },
  [ErrorI18nKeys.LoginValidation]: {
    [ru]: 'Проверьте шестизначный ID и пароль от 10 до 128 символов.',
    [en]: 'Enter a six-digit ID and a password of 10–128 characters.'
  },
  [ErrorI18nKeys.TooManyAttempts]: {
    [ru]: 'Слишком много попыток. Попробуйте позже.',
    [en]: 'Too many attempts. Please try again later.'
  },
  [ErrorI18nKeys.LoginFailed]: {
    [ru]: 'Не удалось войти. Попробуйте позже.',
    [en]: 'Unable to log in. Please try again later.'
  },
  [ErrorI18nKeys.LogoutFailed]: {
    [ru]: 'Не удалось выйти. Попробуйте ещё раз.',
    [en]: 'Unable to log out. Please try again.'
  },
  [ErrorI18nKeys.RegistrationFailed]: {
    [ru]: 'Не удалось завершить регистрацию. Попробуйте позже.',
    [en]: 'Unable to complete registration. Please try again later.'
  },
  [ErrorI18nKeys.RegistrationValidation]: {
    [ru]: 'Проверьте псевдоним и пароль: имя от 1 до 64 символов, пароль от 10 до 128.',
    [en]: 'Check your display name and password: name 1–64 characters, password 10–128 characters.'
  },
  [ErrorI18nKeys.TooManyRequests]: {
    [ru]: 'Слишком много запросов. Попробуйте позже.',
    [en]: 'Too many requests. Please try again later.'
  },
  [ErrorI18nKeys.ContactsLoadFailed]: {
    [ru]: 'Не удалось загрузить контакты. Попробуйте ещё раз.',
    [en]: 'Unable to load contacts. Please try again.'
  },
  [ErrorI18nKeys.ContactAddFailed]: {
    [ru]: 'Не удалось добавить контакт. Попробуйте ещё раз.',
    [en]: 'Unable to add the contact. Please try again.'
  },
  [ErrorI18nKeys.SelfContact]: {
    [ru]: 'Нельзя добавить самого себя в контакты.',
    [en]: 'You cannot add yourself to contacts.'
  },
  [ErrorI18nKeys.ContactAlreadyExists]: {
    [ru]: 'Пользователь уже в контактах.',
    [en]: 'This user is already in your contacts.'
  },
  [ErrorI18nKeys.InvalidPublicId]: {
    [ru]: 'Введите шестизначный публичный ID.',
    [en]: 'Enter a six-digit public ID.'
  }
} satisfies I18nRegistry<ErrorI18nKeys>

export const errorI18n = (key: ErrorI18nKeys, language = useLanguageStore.getState().language): string =>
  t8(ErrorI18nRegistry, key, language)
