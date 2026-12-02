import { isAxiosError } from 'axios'
import { create } from 'zustand'
import { createContact } from '@/entities/contact/services/contacts'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { ErrorI18nKeys, errorI18n } from '@/shared/i18n/ErrorI18n'
import { UiI18nKeys, uiI18n } from '@/shared/i18n/UiI18n'
import { toast } from '@/shared/ui/kit/toast'
import { isValidPublicId } from '@/shared/utils/isValidPublicId'

type AddContactState = {
  publicId: number | null
  ownerPublicId: number | null
  isLoading: boolean
  isAdded: boolean
  error: ErrorI18nKeys | null
  addContact: (publicId: number) => Promise<void>
}

export const useAddContactStore = create<AddContactState>()((set, get) => ({
  publicId: null,
  ownerPublicId: null,
  isLoading: false,
  isAdded: false,
  error: null,
  addContact: async publicId => {
    const ownerPublicId = useSessionStore.getState().user?.public_id
    if (ownerPublicId === undefined || get().isLoading || !isValidPublicId(String(publicId))) return
    if (get().ownerPublicId === ownerPublicId && get().publicId === publicId && get().isAdded) return

    set({ publicId, ownerPublicId, isLoading: true, isAdded: false, error: null })

    try {
      await createContact(publicId)
      if (useSessionStore.getState().user?.public_id !== ownerPublicId) return
      set({ isAdded: true })
      toast.success(() => uiI18n(UiI18nKeys.ContactAdded))
    } catch (error) {
      if (useSessionStore.getState().user?.public_id !== ownerPublicId) return
      let errorKey: ErrorI18nKeys = ErrorI18nKeys.ContactAddFailed
      if (isAxiosError(error)) {
        if (!error.response) errorKey = ErrorI18nKeys.ConnectionFailed
        if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') errorKey = ErrorI18nKeys.ServerTimeout
        if (error.response?.status === 400) errorKey = ErrorI18nKeys.SelfContact
        if (error.response?.status === 401) errorKey = ErrorI18nKeys.SignInAgain
        if (error.response?.status === 404) errorKey = ErrorI18nKeys.UserNotFound
        if (error.response?.status === 409) errorKey = ErrorI18nKeys.ContactAlreadyExists
        if (error.response?.status === 422) errorKey = ErrorI18nKeys.InvalidPublicId
        if (error.response?.status === 429) errorKey = ErrorI18nKeys.TooManyRequests
      }
      set({ error: errorKey })
      toast.error(() => errorI18n(errorKey))
    } finally {
      set({ isLoading: false })
    }
  }
}))
