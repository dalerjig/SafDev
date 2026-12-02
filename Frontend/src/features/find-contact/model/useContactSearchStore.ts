import { isValidPublicId } from '@/shared/utils/isValidPublicId'
import { ErrorI18nKeys } from '@/shared/i18n/ErrorI18n'
import { isAxiosError } from 'axios'
import { create } from 'zustand'
import { findUser } from '../services/users'
import type { FoundUser } from '../services/users'

type ContactSearchState = {
  publicId: string
  user: FoundUser | null
  isLoading: boolean
  error: ErrorI18nKeys | null
  setPublicId: (value: string) => void
  search: () => Promise<void>
  reset: () => void
}

export const useContactSearchStore = create<ContactSearchState>()((set, get) => ({
  publicId: '',
  user: null,
  isLoading: false,
  error: null,
  setPublicId: value => set({ publicId: value.replace(/\D/g, '').slice(0, 6), user: null, error: null }),
  search: async () => {
    const { publicId, isLoading } = get()
    if (isLoading || !isValidPublicId(publicId)) return

    set({ isLoading: true, user: null, error: null })

    try {
      const user = await findUser(Number(publicId))
      if (get().publicId !== publicId) return
      set({ user })
    } catch (error) {
      if (get().publicId !== publicId) return
      let errorKey: ErrorI18nKeys = ErrorI18nKeys.SearchFailed
      if (isAxiosError(error)) {
        if (!error.response) errorKey = ErrorI18nKeys.ServerUnavailable
        if (error.response?.status === 404) errorKey = ErrorI18nKeys.UserNotFound
        if (error.response?.status === 401) errorKey = ErrorI18nKeys.SignInAgain
      }
      set({ error: errorKey })
    } finally {
      set({ isLoading: false })
    }
  },
  reset: () => set({ publicId: '', user: null, error: null })
}))
