import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useNavigate } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import { RegisterForm } from '@/features/register/ui/RegisterForm'
import useRegisterStore from '@/features/register/model/useRegisterStore'
import useLoginStore from '@/features/login/model/useLoginStore'
import { Button } from '@/shared/ui/kit/Button'
import { Flow } from '@/shared/ui/kit/Flow'
import { ScreenCard } from '@/shared/ui/kit/ScreenCard'
import { color, space } from '@/shared/ui/kit/theme'

export const RegisterPage = () => {
  const { t } = useUiI18n()
  const navigate = useNavigate()
  const { user, isLoading } = useRegisterStore(
    useShallow(state => ({ user: state.user, isLoading: state.isLoading }))
  )

  const showLogin = () => {
    const publicId = user?.public_id
    useRegisterStore.getState().reset()
    useLoginStore.getState().reset()
    if (publicId !== undefined) useLoginStore.getState().setPublicId(String(publicId))
    navigate('/login')
  }

  return (
    <ScreenCard>
      <Flow mode="vertical" gap={space.xl}>
        <div className={styles.brand}>SafDev</div>
        <Flow mode="vertical" gap={space.sm}>
          <div className={styles.title}>{t(UiI18nKeys.CreateAccount)}</div>
          <div className={styles.description}>{t(UiI18nKeys.RegistrationDescription)}</div>
        </Flow>
        <RegisterForm />
        <div className={styles.note}>{t(UiI18nKeys.PublicIdCreated)}</div>
        <Button variant="ghost" disabled={isLoading} onClick={showLogin}>
          {user ? t(UiI18nKeys.GoToLogin) : t(UiI18nKeys.AlreadyHaveAccount)}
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
  }),
  note: style({
    color: color.textSubtle,
    fontSize: 12,
    lineHeight: 1.6,
    textAlign: 'center'
  })
}
