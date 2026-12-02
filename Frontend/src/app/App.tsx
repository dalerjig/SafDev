import { UiI18nKeys } from '@/shared/i18n/UiI18n'
import { useUiI18n } from '@/shared/i18n/useUiI18n'
import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import useSessionStore from '@/entities/session/model/useSessionStore'
import { useThemeStore } from '@/shared/model/useThemeStore'
import { ChatPage } from '@/pages/chat/ui/ChatPage'
import { LoginPage } from '@/pages/login/ui/LoginPage'
import { RegisterPage } from '@/pages/register/ui/RegisterPage'
import { Button } from '@/shared/ui/kit/Button'
import { Flow } from '@/shared/ui/kit/Flow'
import { ScreenCard } from '@/shared/ui/kit/ScreenCard'
import { UiProvider } from '@/shared/ui/kit/UiProvider'
import { ToastProvider } from '@/shared/ui/kit/ToastProvider'
import { Navigate, Route, Routes } from 'react-router'

export const App = () => {
  const { t, tError, language } = useUiI18n()
  const themeMode = useThemeStore(state => state.mode)
  const { user, status, error, restoreSession } = useSessionStore(
    useShallow(state => ({
      user: state.user,
      status: state.status,
      error: state.error,
      restoreSession: state.restoreSession
    }))
  )

  useEffect(() => {
    void restoreSession()
  }, [restoreSession])

  const renderScreen = () => {
    if (status === 'idle' || status === 'checking') {
      return <ScreenCard>{t(UiI18nKeys.CheckingSession)}</ScreenCard>
    }

    if (status === 'error') {
      return (
        <ScreenCard>
          <Flow mode="vertical" gap={16}>
            <div>{error !== null && tError(error)}</div>
            <Button onClick={() => void restoreSession()}>{t(UiI18nKeys.Retry)}</Button>
          </Flow>
        </ScreenCard>
      )
    }
    return (
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/chat" replace /> : <LoginPage />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/chat" replace /> : <RegisterPage />}
        />
        <Route path="/chat" element={user ? <ChatPage key={user.public_id} /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to={user ? '/chat' : '/login'} replace />} />
      </Routes>
    )
  }

  return (
    <UiProvider locale={language} mode={themeMode}>
      <ToastProvider labels={{ error: t(UiI18nKeys.Error), success: t(UiI18nKeys.Done), close: t(UiI18nKeys.Close) }}>
        {renderScreen()}
      </ToastProvider>
    </UiProvider>
  )
}
