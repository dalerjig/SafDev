import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useNavigate } from 'react-router'
import { style } from 'typestyle'
import { LoginForm } from '@/features/login/ui/LoginForm'
import useLoginStore from '@/features/login/model/useLoginStore'
import useRegisterStore from '@/features/register/model/useRegisterStore'
import { Button } from '@/shared/ui/kit/Button'
import { Flow } from '@/shared/ui/kit/Flow'
import { ScreenCard } from '@/shared/ui/kit/ScreenCard'
import { color, space } from '@/shared/ui/kit/theme'

export const LoginPage = () => {
  const { t } = useUiI18n()
  const navigate = useNavigate()
  const isLoading = useLoginStore(state => state.isLoading)

  const showRegister = () => {
    useLoginStore.getState().reset()
    useRegisterStore.getState().reset()
    navigate('/register')
  }

  return (
    <ScreenCard>
      <Flow mode="vertical" gap={space.xl}>
        <div className={styles.brand}>SafDev</div>
        <Flow mode="vertical" gap={space.sm}>
          <div className={styles.title}>{t(UiI18nKeys.WelcomeBack)}</div>
          <div className={styles.description}>{t(UiI18nKeys.LoginDescription)}</div>
        </Flow>
        <LoginForm />
        <Button variant="ghost" disabled={isLoading} onClick={showRegister}>
          {t(UiI18nKeys.CreateAccount)}
        </Button>
      </Flow>
    </ScreenCard>
  )
}

const styles = {
  brand: style({
    color: color.accent,
    fontSize: 24,
    fontWeight: 500
  }),
  title: style({
    color: color.text,
    fontSize: 24,
    fontWeight: 500,
    lineHeight: 1.25
  }),
  description: style({
    color: color.textMuted,
    fontSize: 14,
    lineHeight: 1.6
  })
}
