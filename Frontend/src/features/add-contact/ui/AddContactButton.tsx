import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { Button } from '@/shared/ui/kit/Button'
import { color, space } from '@/shared/ui/kit/theme'
import { useAddContactStore } from '../model/useAddContactStore'

type AddContactButtonProps = {
  publicId: number
}

export const AddContactButton = ({ publicId }: AddContactButtonProps) => {
  const { t, tError } = useUiI18n()
  const currentUserPublicId = useSessionStore(state => state.user?.public_id)
  const { targetPublicId, ownerPublicId, isLoading, isAdded, error, addContact } = useAddContactStore(
    useShallow(state => ({
      targetPublicId: state.publicId,
      ownerPublicId: state.ownerPublicId,
      isLoading: state.isLoading,
      isAdded: state.isAdded,
      error: state.error,
      addContact: state.addContact
    }))
  )
  const isCurrentContact = targetPublicId === publicId && ownerPublicId === currentUserPublicId
  const added = isCurrentContact && isAdded

  return (
    <div className={styles.root}>
      <Button disabled={isLoading || added} onClick={() => addContact(publicId)}>
        {isCurrentContact && isLoading
          ? t(UiI18nKeys.AddingContact)
          : added ? t(UiI18nKeys.ContactAdded) : t(UiI18nKeys.AddContact)}
      </Button>
      {isCurrentContact && error !== null && <div className={styles.error}>{tError(error)}</div>}
    </div>
  )
}

const styles = {
  root: style({ display: 'flex', flexDirection: 'column', gap: space.sm, minWidth: 0 }),
  error: style({ color: color.danger, overflowWrap: 'anywhere' })
}
