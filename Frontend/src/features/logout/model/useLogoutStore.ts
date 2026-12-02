import { useContactsStore } from '@/entities/contact/model/useContactsStore'
import { ErrorI18nKeys, errorI18n } from '@/shared/i18n/ErrorI18n'
import { create } from 'zustand'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { toast } from '@/shared/ui/kit/toast'
import { logoutUser } from '../services/auth'

type LogoutState = {
  isLoading: boolean
  error: ErrorI18nKeys | null
  logout: () => Promise<void>
}

const useLogoutStore = create<LogoutState>()((set, get) => ({
  isLoading: false,
  error: null,
  logout: async () => {
    if (get().isLoading) return

    set({ isLoading: true, error: null })

    try {
      await logoutUser()
      useContactsStore.getState().reset()
      useSessionStore.getState().clearSession()
    } catch {
      const errorKey = ErrorI18nKeys.LogoutFailed
      set({ error: errorKey })
      toast.error(() => errorI18n(errorKey))
    } finally {
      set({ isLoading: false })
    }
  }
}))

export default useLogoutStore
