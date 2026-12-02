import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useEffect, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { LogoutButton } from '@/features/logout/ui/LogoutButton'
import { useThemeStore } from '@/shared/model/useThemeStore'
import { Button } from '@/shared/ui/kit/Button'
import { Icon } from '@/shared/ui/kit/Icon'
import { color, radius, space } from '@/shared/ui/kit/theme'

type ChatMenuProps = {
  onAddContact: () => void
  onShowContacts: () => void
}

export const ChatMenu = ({ onAddContact, onShowContacts }: ChatMenuProps) => {
  const { t, toggleLanguage } = useUiI18n()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const user = useSessionStore(state => state.user)
  const { mode, toggleTheme } = useThemeStore(
    useShallow(state => ({ mode: state.mode, toggleTheme: state.toggleTheme }))
  )

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setIsOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={rootRef} className={styles.root}>
      <Button variant="ghost" square icon={<Icon name="menu" />} title={t(UiI18nKeys.Menu)} onClick={() => setIsOpen(current => !current)} />
      {isOpen && (
        <div className={styles.menu}>
          {user && (
            <div className={styles.profile}>
              <div className={styles.name}>{user.display_name}</div>
              <div className={styles.id}>ID {user.public_id}</div>
            </div>
          )}
          <Button
            variant="ghost"
            className={styles.item}
            onClick={() => {
              setIsOpen(false)
              onAddContact()
            }}
          >
            {t(UiI18nKeys.AddContact)}
          </Button>
          <Button
            variant="ghost"
            className={styles.item}
            onClick={() => {
              setIsOpen(false)
              onShowContacts()
            }}
          >
            {t(UiI18nKeys.Contacts)}
          </Button>
          <Button variant="ghost" className={styles.item} onClick={toggleTheme}>
            {mode === 'light' ? t(UiI18nKeys.DarkTheme) : t(UiI18nKeys.LightTheme)}
          </Button>
          <Button variant="ghost" className={styles.item} onClick={toggleLanguage}>
            {t(UiI18nKeys.SwitchLanguage)}
          </Button>
          <LogoutButton />
        </div>
      )}
    </div>
  )
}

const styles = {
  root: style({ position: 'relative', flexShrink: 0 }),
  menu: style({
    position: 'absolute',
    top: 'calc(100% + 8px)',
    left: 0,
    zIndex: 20,
    display: 'flex',
    flexDirection: 'column',
    width: 260,
    maxWidth: 'calc(100vw - 32px)',
    padding: space.sm,
    border: `1px solid ${color.border}`,
    borderRadius: radius.md,
    background: color.surface,
    $nest: { '& > button': { justifyContent: 'flex-start' } }
  }),
  profile: style({ padding: space.md, borderBottom: `1px solid ${color.border}`, marginBottom: space.xs }),
  name: style({ fontWeight: 500, overflowWrap: 'anywhere' }),
  id: style({ fontSize: 12, color: color.textSubtle }),
  item: style({ width: '100%' })
}
