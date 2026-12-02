import { AddContactButton } from '@/features/add-contact/ui/AddContactButton'
import { ContactsList } from '@/features/view-contacts/ui/ContactsList'
import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useState } from 'react'
import { Input } from '@/shared/ui/kit/Input'
import { color, space } from '@/shared/ui/kit/theme'
import type { ChatContact } from '@/entities/chat/model/types'
import { useContactSearchStore } from '@/features/find-contact/model/useContactSearchStore'
import { ContactSearch } from '@/features/find-contact/ui/ContactSearch'
import { style } from 'typestyle'
import { ChatItem } from './ChatItem'
import { ChatMenu } from './ChatMenu'

type ChatListProps = {
  users: ChatContact[]
  selectedUserId: string
  onSelectUser: (userId: string) => void
}

export const ChatList = ({ users, selectedUserId, onSelectUser }: ChatListProps) => {
  const { t } = useUiI18n()
  const [view, setView] = useState<'chats' | 'find-contact' | 'contacts'>('chats')
  const foundUser = useContactSearchStore(state => state.user)

  const showContactSearch = () => {
    useContactSearchStore.getState().reset()
    setView('find-contact')
  }

  return (
    <div className={styles.root}>
      <div className={styles.search}>
        <ChatMenu onAddContact={showContactSearch} onShowContacts={() => setView('contacts')} />
        <Input placeholder={t(UiI18nKeys.SearchChats)} />
      </div>
      <div className={styles.list}>
        {view === 'find-contact' ? (
          <ContactSearch
            onClose={() => setView('chats')}
            actions={foundUser && <AddContactButton publicId={foundUser.public_id} />}
          />
        ) : view === 'contacts' ? (
          <ContactsList onClose={() => setView('chats')} />
        ) : (
          users.map(user => (
            <ChatItem
              key={user.id}
              name={user.name}
              lastMessage={user.lastMessage}
              initials={user.initials}
              unreadCount={user.unreadCount}
              selected={user.id === selectedUserId}
              onSelect={() => onSelectUser(user.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}

const styles = {
  root: style({
    display: 'grid',
    gridTemplateRows: 'auto minmax(0, 1fr)',
    minWidth: 0,
    minHeight: 0,
    background: color.panel,
    borderRight: `1px solid ${color.border}`
  }),
  search: style({
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr)',
    alignItems: 'center',
    gap: space.sm,
    padding: `${space.xl}px ${space.lg}px`,
    borderBottom: `1px solid ${color.border}`,
    $nest: { '@media (max-width: 700px)': { padding: space.sm } }
  }),
  list: style({
    display: 'flex',
    flexDirection: 'column',
    gap: space.xs,
    minHeight: 0,
    minWidth: 0,
    overflowY: 'auto',
    padding: space.sm
  })
}
