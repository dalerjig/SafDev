import { isValidPublicId } from '@/shared/utils/isValidPublicId'
import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import type { KeyboardEvent } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import { Button } from '@/shared/ui/kit/Button'
import { Flow } from '@/shared/ui/kit/Flow'
import { Input } from '@/shared/ui/kit/Input'
import { color, space } from '@/shared/ui/kit/theme'
import useLoginStore from '../model/useLoginStore'

export const LoginForm = () => {
  const { t, tError } = useUiI18n()
  const { publicId, password, isLoading, error, setPublicId, setPassword, login } = useLoginStore(
    useShallow(state => ({
      publicId: state.publicId,
      password: state.password,
      isLoading: state.isLoading,
      error: state.error,
      setPublicId: state.setPublicId,
      setPassword: state.setPassword,
      login: state.login
    }))
  )
  const canSubmit = isValidPublicId(publicId) && password.length >= 10 && password.length <= 128

  const handleLogin = () => {
    if (canSubmit && !isLoading) void login()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      handleLogin()
    }
  }

  return (
    <Flow mode="vertical" gap={space.xl}>
      <Flow mode="vertical" gap={space.sm}>
        <div className={styles.caption}>{t(UiI18nKeys.PublicId)}</div>
        <Input
          name="public_id"
          placeholder={t(UiI18nKeys.PublicIdExample)}
          inputMode="numeric"
          autoComplete="username"
          maxLength={6}
          value={publicId}
          disabled={isLoading}
          onChange={event => setPublicId(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </Flow>
      <Flow mode="vertical" gap={space.sm}>
        <div className={styles.caption}>{t(UiI18nKeys.Password)}</div>
        <Input
          name="password"
          type="password"
          placeholder={t(UiI18nKeys.EnterPassword)}
          autoComplete="current-password"
          maxLength={128}
          value={password}
          disabled={isLoading}
          onChange={event => setPassword(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </Flow>
      {error !== null && <div className={styles.error}>{tError(error)}</div>}
      <Button className={styles.submit} disabled={!canSubmit || isLoading} onClick={handleLogin}>
        {isLoading ? t(UiI18nKeys.LoggingIn) : t(UiI18nKeys.Login)}
      </Button>
    </Flow>
  )
}

const styles = {
  caption: style({ fontSize: 14, fontWeight: 500, color: color.text }),
  error: style({ color: color.danger, overflowWrap: 'anywhere' }),
  submit: style({ width: '100%', height: 48 })
}
