import { isValidPublicId } from '@/shared/utils/isValidPublicId'
import { ErrorI18nKeys, errorI18n } from '@/shared/i18n/ErrorI18n'
import { isAxiosError } from 'axios'
import { create } from 'zustand'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { toast } from '@/shared/ui/kit/toast'
import { loginUser } from '../services/auth'

type LoginState = {
  publicId: string
  password: string
  isLoading: boolean
  error: ErrorI18nKeys | null
  setPublicId: (value: string) => void
  setPassword: (value: string) => void
  login: () => Promise<void>
  reset: () => void
}

const useLoginStore = create<LoginState>()((set, get) => ({
  publicId: '',
  password: '',
  isLoading: false,
  error: null,
  setPublicId: value => set({ publicId: value.replace(/\D/g, '').slice(0, 6), error: null }),
  setPassword: value => set({ password: value, error: null }),
  login: async () => {
    const { publicId, password, isLoading } = get()
    if (isLoading || !isValidPublicId(publicId) || password.length < 10 || password.length > 128) return

    set({ isLoading: true, error: null })

    try {
      const user = await loginUser({ public_id: Number(publicId), password })
      set({ password: '' })
      useSessionStore.getState().setUser(user)
    } catch (error) {
      const errorKey = getLoginError(error)
      set({ error: errorKey })
      toast.error(() => errorI18n(errorKey))
    } finally {
      set({ isLoading: false })
    }
  },
  reset: () => set({ publicId: '', password: '', isLoading: false, error: null })
}))

export default useLoginStore

const getLoginError = (error: unknown): ErrorI18nKeys => {
  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return ErrorI18nKeys.ServerTimeout
    }
    if (!error.response) return ErrorI18nKeys.ConnectionFailed
    if (error.response.status === 401) return ErrorI18nKeys.InvalidCredentials
    if (error.response.status === 422) return ErrorI18nKeys.LoginValidation
    if (error.response.status === 429) return ErrorI18nKeys.TooManyAttempts
  }

  return ErrorI18nKeys.LoginFailed
}
