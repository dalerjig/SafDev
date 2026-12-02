import { create } from 'zustand'
import type { ThemeMode } from '@/shared/ui/kit/theme'

type ThemeState = {
  mode: ThemeMode
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>()(set => ({
  mode: 'light',
  toggleTheme: () => set(state => ({ mode: state.mode === 'light' ? 'dark' : 'light' }))
}))
