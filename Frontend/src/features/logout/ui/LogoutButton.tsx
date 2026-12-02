import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import { Button } from '@/shared/ui/kit/Button'
import useLogoutStore from '../model/useLogoutStore'

export const LogoutButton = () => {
  const { t } = useUiI18n()
  const { isLoading, logout } = useLogoutStore(
    useShallow(state => ({ isLoading: state.isLoading, logout: state.logout }))
  )

  return (
    <Button className={styles.root} variant="ghost" disabled={isLoading} onClick={() => void logout()}>
      {isLoading ? t(UiI18nKeys.LoggingOut) : t(UiI18nKeys.Logout)}
    </Button>
  )
}

const styles = {
  root: style({ width: '100%' })
}
