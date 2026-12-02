import { isAxiosError } from 'axios'
import { create } from 'zustand'
import { ErrorI18nKeys } from '@/shared/i18n/ErrorI18n'
import { getContacts } from '../services/contacts'
import type { ContactUser } from '../services/contacts'

type ContactsState = {
  contacts: ContactUser[]
  ownerPublicId: number | null
  isLoading: boolean
  error: ErrorI18nKeys | null
  loadContacts: (ownerPublicId: number) => Promise<void>
  reset: () => void
}

export const useContactsStore = create<ContactsState>()((set, get) => ({
  contacts: [],
  ownerPublicId: null,
  isLoading: false,
  error: null,
  loadContacts: async ownerPublicId => {
    if (get().isLoading && get().ownerPublicId === ownerPublicId) return

    set({ contacts: [], ownerPublicId, isLoading: true, error: null })

    try {
      const contacts = await getContacts()
      if (get().ownerPublicId !== ownerPublicId) return
      set({ contacts })
    } catch (error) {
      if (get().ownerPublicId !== ownerPublicId) return
      let errorKey: ErrorI18nKeys = ErrorI18nKeys.ContactsLoadFailed
      if (isAxiosError(error)) {
        if (!error.response) errorKey = ErrorI18nKeys.ConnectionFailed
        if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') errorKey = ErrorI18nKeys.ServerTimeout
        if (error.response?.status === 401) errorKey = ErrorI18nKeys.SignInAgain
        if (error.response?.status === 429) errorKey = ErrorI18nKeys.TooManyRequests
      }
      set({ error: errorKey })
    } finally {
      if (get().ownerPublicId === ownerPublicId) set({ isLoading: false })
    }
  },
  reset: () => set({ contacts: [], ownerPublicId: null, isLoading: false, error: null })
}))
