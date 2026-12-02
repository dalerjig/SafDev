import { ErrorI18nKeys, errorI18n } from '@/shared/i18n/ErrorI18n'
import { isAxiosError } from 'axios'
import { create } from 'zustand'
import { toast } from '@/shared/ui/kit/toast'
import { registerUser } from '../services/auth'
import type { RegisterRequest, RegisterResponse } from '../services/auth'

type RegisterState = {
  displayName: string
  password: string
  isLoading: boolean
  error: ErrorI18nKeys | null
  user: RegisterResponse | null
  setDisplayName: (value: string) => void
  setPassword: (value: string) => void
  register: () => Promise<RegisterResponse | null>
  clearError: () => void
  reset: () => void
}

const useRegisterStore = create<RegisterState>()((set, get) => ({
  displayName: '',
  password: '',
  isLoading: false,
  error: null,
  user: null,
  setDisplayName: value => set({ displayName: value, error: null }),
  setPassword: value => set({ password: value, error: null }),
  register: async () => {
    const { displayName, password, isLoading } = get()
    if (isLoading || !displayName.trim() || displayName.trim().length > 64 || password.length < 10 || password.length > 128) {
      return null
    }

    set({ isLoading: true, error: null, user: null })
    const data: RegisterRequest = { display_name: displayName.trim(), password }

    try {
      const user = await registerUser(data)
      set({ user, password: '' })
      return user
    } catch (error) {
      const errorKey = getRegisterError(error)
      set({ error: errorKey })
      toast.error(() => errorI18n(errorKey))
      return null
    } finally {
      set({ isLoading: false })
    }
  },
  clearError: () => set({ error: null }),
  reset: () => set({ displayName: '', password: '', isLoading: false, error: null, user: null })
}))

export default useRegisterStore

const getRegisterError = (error: unknown): ErrorI18nKeys => {
  if (!isAxiosError(error)) return ErrorI18nKeys.RegistrationFailed
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return ErrorI18nKeys.ServerTimeout
  }
  if (!error.response) return ErrorI18nKeys.ConnectionFailed
  if (error.response.status === 422) {
    return ErrorI18nKeys.RegistrationValidation
  }
  if (error.response.status === 429) return ErrorI18nKeys.TooManyRequests

  return ErrorI18nKeys.RegistrationFailed
}
