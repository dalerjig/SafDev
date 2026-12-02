import type { ReactNode } from 'react'
import { isValidPublicId } from '@/shared/utils/isValidPublicId'
import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import { Button } from '@/shared/ui/kit/Button'
import { Icon } from '@/shared/ui/kit/Icon'
import { Input } from '@/shared/ui/kit/Input'
import { ListItem } from '@/shared/ui/kit/ListItem'
import { color, space } from '@/shared/ui/kit/theme'
import { useContactSearchStore } from '../model/useContactSearchStore'

type ContactSearchProps = {
  onClose: () => void
  actions?: ReactNode
}

export const ContactSearch = ({ onClose, actions }: ContactSearchProps) => {
  const { t, tError } = useUiI18n()
  const { publicId, user, isLoading, error, setPublicId, search, reset } = useContactSearchStore(
    useShallow(state => ({
      publicId: state.publicId,
      user: state.user,
      isLoading: state.isLoading,
      error: state.error,
      setPublicId: state.setPublicId,
      search: state.search,
      reset: state.reset
    }))
  )

  return (
    <div className={styles.root}>
      <Button
        variant="ghost"
        onClick={() => {
          reset()
          onClose()
        }}
      >
        {t(UiI18nKeys.Back)}
      </Button>
      <div className={styles.title}>{t(UiI18nKeys.AddContact)}</div>
      <Input
        placeholder={t(UiI18nKeys.PublicId)}
        inputMode="numeric"
        maxLength={6}
        value={publicId}
        disabled={isLoading}
        onChange={event => setPublicId(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
            event.preventDefault()
            search()
          }
        }}
      />
      <Button disabled={isLoading || !isValidPublicId(publicId)} onClick={() => search()}>
        {isLoading ? t(UiI18nKeys.Searching) : t(UiI18nKeys.Find)}
      </Button>
      {error !== null && <div className={styles.error}>{tError(error)}</div>}
      {user && <ListItem title={user.display_name} description={`ID ${user.public_id}`} icon={<Icon name="user" />} />}
      {user && actions}
    </div>
  )
}

const styles = {
  root: style({
    display: 'flex',
    flexDirection: 'column',
    gap: space.md,
    minWidth: 0,
    padding: space.sm
  }),
  title: style({ fontWeight: 500, overflowWrap: 'anywhere' }),
  error: style({ color: color.danger, overflowWrap: 'anywhere' })
}
