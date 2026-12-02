import { Language, t8 } from './i18n'
import type { I18nRegistry } from './i18n'
import { useLanguageStore } from './useLanguageStore'

export enum UiI18nKeys {
  Search,
  AddContact,
  Logout,
  CheckingSession,
  Retry,
  Back,
  PublicId,
  Searching,
  Find,
  Password,
  PublicIdExample,
  EnterPassword,
  LoggingIn,
  Login,
  LoggingOut,
  DisplayName,
  DisplayNamePlaceholder,
  CreatePassword,
  PasswordLengthHint,
  AccountCreated,
  Registering,
  Register,
  WelcomeBack,
  LoginDescription,
  CreateAccount,
  RegistrationDescription,
  PublicIdCreated,
  GoToLogin,
  AlreadyHaveAccount,
  Error,
  Done,
  Close,
  SearchChats,
  Menu,
  DarkTheme,
  LightTheme,
  SwitchLanguage,
  ContactInfo,
  SearchMessages,
  ContactDetails,
  MessagePlaceholder,
  Send,
  Contacts,
  LoadingContacts,
  NoContacts,
  AddingContact,
  ContactAdded
}

const { ru, en } = Language

const UiI18nRegistry = {
  [UiI18nKeys.Search]: {
    [ru]: 'Поиск',
    [en]: 'Search'
  },
  [UiI18nKeys.AddContact]: {
    [ru]: 'Добавить контакт',
    [en]: 'Add contact'
  },
  [UiI18nKeys.Logout]: {
    [ru]: 'Выйти',
    [en]: 'Log out'
  },
  [UiI18nKeys.CheckingSession]: {
    [ru]: 'Проверяем вход...',
    [en]: 'Checking session...'
  },
  [UiI18nKeys.Retry]: {
    [ru]: 'Повторить',
    [en]: 'Retry'
  },
  [UiI18nKeys.Back]: {
    [ru]: 'Назад',
    [en]: 'Back'
  },
  [UiI18nKeys.PublicId]: {
    [ru]: 'Публичный ID',
    [en]: 'Public ID'
  },
  [UiI18nKeys.Searching]: {
    [ru]: 'Ищем…',
    [en]: 'Searching…'
  },
  [UiI18nKeys.Find]: {
    [ru]: 'Найти',
    [en]: 'Find'
  },
  [UiI18nKeys.Password]: {
    [ru]: 'Пароль',
    [en]: 'Password'
  },
  [UiI18nKeys.PublicIdExample]: {
    [ru]: 'Например, 123456',
    [en]: 'For example, 123456'
  },
  [UiI18nKeys.EnterPassword]: {
    [ru]: 'Введите пароль',
    [en]: 'Enter your password'
  },
  [UiI18nKeys.LoggingIn]: {
    [ru]: 'Входим...',
    [en]: 'Logging in...'
  },
  [UiI18nKeys.Login]: {
    [ru]: 'Войти',
    [en]: 'Log in'
  },
  [UiI18nKeys.LoggingOut]: {
    [ru]: 'Выходим…',
    [en]: 'Logging out…'
  },
  [UiI18nKeys.DisplayName]: {
    [ru]: 'Псевдоним',
    [en]: 'Display name'
  },
  [UiI18nKeys.DisplayNamePlaceholder]: {
    [ru]: 'Как к вам обращаться',
    [en]: 'What should we call you?'
  },
  [UiI18nKeys.CreatePassword]: {
    [ru]: 'Придумайте пароль',
    [en]: 'Create a password'
  },
  [UiI18nKeys.PasswordLengthHint]: {
    [ru]: 'От 10 до 128 символов',
    [en]: '10–128 characters'
  },
  [UiI18nKeys.AccountCreated]: {
    [ru]: 'Аккаунт создан. Ваш ID:',
    [en]: 'Account created. Your ID:'
  },
  [UiI18nKeys.Registering]: {
    [ru]: 'Регистрируем...',
    [en]: 'Registering...'
  },
  [UiI18nKeys.Register]: {
    [ru]: 'Зарегистрироваться',
    [en]: 'Register'
  },
  [UiI18nKeys.WelcomeBack]: {
    [ru]: 'С возвращением',
    [en]: 'Welcome back'
  },
  [UiI18nKeys.LoginDescription]: {
    [ru]: 'Войдите по публичному ID и паролю.',
    [en]: 'Log in with your public ID and password.'
  },
  [UiI18nKeys.CreateAccount]: {
    [ru]: 'Создать аккаунт',
    [en]: 'Create account'
  },
  [UiI18nKeys.RegistrationDescription]: {
    [ru]: 'Общайтесь с близкими и оставайтесь на связи.',
    [en]: 'Chat with people you care about and stay in touch.'
  },
  [UiI18nKeys.PublicIdCreated]: {
    [ru]: 'Ваш публичный ID будет создан автоматически после регистрации.',
    [en]: 'Your public ID will be generated automatically when you register.'
  },
  [UiI18nKeys.GoToLogin]: {
    [ru]: 'Перейти ко входу',
    [en]: 'Go to login'
  },
  [UiI18nKeys.AlreadyHaveAccount]: {
    [ru]: 'Уже есть аккаунт? Войти',
    [en]: 'Already have an account? Log in'
  },
  [UiI18nKeys.Error]: {
    [ru]: 'Ошибка',
    [en]: 'Error'
  },
  [UiI18nKeys.Done]: {
    [ru]: 'Готово',
    [en]: 'Done'
  },
  [UiI18nKeys.Close]: {
    [ru]: 'Закрыть',
    [en]: 'Close'
  },
  [UiI18nKeys.SearchChats]: {
    [ru]: 'Поиск контактов и диалогов',
    [en]: 'Search contacts and chats'
  },
  [UiI18nKeys.Menu]: {
    [ru]: 'Меню',
    [en]: 'Menu'
  },
  [UiI18nKeys.DarkTheme]: {
    [ru]: 'Тёмная тема',
    [en]: 'Dark theme'
  },
  [UiI18nKeys.LightTheme]: {
    [ru]: 'Светлая тема',
    [en]: 'Light theme'
  },
  [UiI18nKeys.SwitchLanguage]: {
    [ru]: 'Язык: Русский → English',
    [en]: 'Language: English → Русский'
  },
  [UiI18nKeys.ContactInfo]: {
    [ru]: 'Контакт · ID',
    [en]: 'Contact · ID'
  },
  [UiI18nKeys.SearchMessages]: {
    [ru]: 'Поиск по переписке',
    [en]: 'Search messages'
  },
  [UiI18nKeys.ContactDetails]: {
    [ru]: 'Информация о контакте',
    [en]: 'Contact details'
  },
  [UiI18nKeys.MessagePlaceholder]: {
    [ru]: 'Написать сообщение',
    [en]: 'Write a message'
  },
  [UiI18nKeys.Send]: {
    [ru]: 'Отправить',
    [en]: 'Send'
  },
  [UiI18nKeys.Contacts]: {
    [ru]: 'Контакты',
    [en]: 'Contacts'
  },
  [UiI18nKeys.LoadingContacts]: {
    [ru]: 'Загружаем контакты…',
    [en]: 'Loading contacts…'
  },
  [UiI18nKeys.NoContacts]: {
    [ru]: 'Пока нет контактов',
    [en]: 'No contacts yet'
  },
  [UiI18nKeys.AddingContact]: {
    [ru]: 'Добавляем…',
    [en]: 'Adding…'
  },
  [UiI18nKeys.ContactAdded]: {
    [ru]: 'Контакт добавлен',
    [en]: 'Contact added'
  }
} satisfies I18nRegistry<UiI18nKeys>

export const uiI18n = (key: UiI18nKeys, language = useLanguageStore.getState().language): string =>
  t8(UiI18nRegistry, key, language)
