import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import type { KeyboardEvent } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { style } from 'typestyle'
import { Button } from '@/shared/ui/kit/Button'
import { Flow } from '@/shared/ui/kit/Flow'
import { Input } from '@/shared/ui/kit/Input'
import { color, radius, space } from '@/shared/ui/kit/theme'
import useRegisterStore from '../model/useRegisterStore'

export const RegisterForm = () => {
  const { t, tError } = useUiI18n()
  const { displayName, password, isLoading, error, user, setDisplayName, setPassword, register } = useRegisterStore(
    useShallow(state => ({
      displayName: state.displayName,
      password: state.password,
      isLoading: state.isLoading,
      error: state.error,
      user: state.user,
      setDisplayName: state.setDisplayName,
      setPassword: state.setPassword,
      register: state.register
    }))
  )
  const canSubmit = displayName.trim().length > 0 && password.length >= 10 && password.length <= 128

  const handleRegister = () => {
    if (canSubmit && !isLoading) void register()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      handleRegister()
    }
  }

  return (
    <Flow mode="vertical" gap={space.xl}>
      <Flow mode="vertical" gap={space.sm}>
        <div className={styles.caption}>{t(UiI18nKeys.DisplayName)}</div>
        <Input
          name="display_name"
          placeholder={t(UiI18nKeys.DisplayNamePlaceholder)}
          autoComplete="nickname"
          minLength={1}
          maxLength={64}
          value={displayName}
          disabled={isLoading}
          onChange={event => setDisplayName(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </Flow>
      <Flow mode="vertical" gap={space.sm}>
        <div className={styles.caption}>{t(UiI18nKeys.Password)}</div>
        <Input
          name="password"
          type="password"
          placeholder={t(UiI18nKeys.CreatePassword)}
          autoComplete="new-password"
          minLength={10}
          maxLength={128}
          value={password}
          disabled={isLoading}
          onChange={event => setPassword(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className={styles.hint}>{t(UiI18nKeys.PasswordLengthHint)}</div>
      </Flow>
      {error !== null && <div className={styles.error}>{tError(error)}</div>}
      {user && <div className={styles.result}>{t(UiI18nKeys.AccountCreated)} {user.public_id}</div>}
      <Button className={styles.submit} disabled={!canSubmit || isLoading} onClick={handleRegister}>
        {isLoading ? t(UiI18nKeys.Registering) : t(UiI18nKeys.Register)}
      </Button>
    </Flow>
  )
}

const styles = {
  caption: style({
    fontSize: 14,
    fontWeight: 500,
    color: color.text
  }),
  hint: style({
    fontSize: 12,
    color: color.textSubtle
  }),
  error: style({
    color: color.danger,
    overflowWrap: 'anywhere'
  }),
  result: style({
    padding: space.md,
    borderRadius: radius.sm,
    background: color.selected,
    color: color.text
  }),
  submit: style({
    width: '100%',
    height: 48
  })
}
