import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import { useContactsStore } from '@/entities/contact/model/useContactsStore'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { Button } from '@/shared/ui/kit/Button'
import { Icon } from '@/shared/ui/kit/Icon'
import { ListItem } from '@/shared/ui/kit/ListItem'
import { color, space } from '@/shared/ui/kit/theme'

type ContactsListProps = {
  onClose: () => void
}

export const ContactsList = ({ onClose }: ContactsListProps) => {
  const { t, tError } = useUiI18n()
  const currentUserPublicId = useSessionStore(state => state.user?.public_id)
  const { contacts, ownerPublicId, isLoading, error, loadContacts } = useContactsStore(
    useShallow(state => ({
      contacts: state.contacts,
      ownerPublicId: state.ownerPublicId,
      isLoading: state.isLoading,
      error: state.error,
      loadContacts: state.loadContacts
    }))
  )

  useEffect(() => {
    if (currentUserPublicId !== undefined) loadContacts(currentUserPublicId)
  }, [currentUserPublicId, loadContacts])

  const renderContacts = () => {
    if (ownerPublicId !== currentUserPublicId || isLoading) {
      return <div className={styles.hint}>{t(UiI18nKeys.LoadingContacts)}</div>
    }
    if (error !== null) {
      return (
        <div className={styles.status}>
          <div className={styles.error}>{tError(error)}</div>
          <Button onClick={() => {
            if (currentUserPublicId !== undefined) loadContacts(currentUserPublicId)
          }}>
            {t(UiI18nKeys.Retry)}
          </Button>
        </div>
      )
    }
    if (contacts.length === 0) return <div className={styles.hint}>{t(UiI18nKeys.NoContacts)}</div>

    return contacts.map(contact => (
      <ListItem
        key={contact.public_id}
        title={contact.display_name}
        description={`ID ${contact.public_id}`}
        icon={<Icon name="user" />}
      />
    ))
  }

  return (
    <div className={styles.root}>
      <Button variant="ghost" onClick={onClose}>{t(UiI18nKeys.Back)}</Button>
      <div className={styles.title}>{t(UiI18nKeys.Contacts)}</div>
      {renderContacts()}
    </div>
  )
}

const styles = {
  root: style({ display: 'flex', flexDirection: 'column', gap: space.md, minWidth: 0, padding: space.sm }),
  title: style({ fontWeight: 500, overflowWrap: 'anywhere' }),
  status: style({ display: 'flex', flexDirection: 'column', gap: space.sm }),
  hint: style({ color: color.textMuted, overflowWrap: 'anywhere' }),
  error: style({ color: color.danger, overflowWrap: 'anywhere' })
}
