import type { ReactNode } from 'react'
import { style } from 'typestyle'
import { color } from '@/shared/ui/kit/theme'

type ChatLayoutProps = {
  children: ReactNode
}

export const ChatLayout = ({ children }: ChatLayoutProps) => {
  return (
    <div className={styles.page}>
      <div className={styles.root}>{children}</div>
    </div>
  )
}

const styles = {
  page: style({
    display: 'grid',
    minHeight: '100dvh',
    minWidth: 0,
    background: color.page
  }),
  root: style({
    display: 'grid',
    gridTemplateColumns: '340px minmax(0, 1fr)',
    width: '100%',
    height: '100dvh',
    minHeight: 0,
    minWidth: 0,
    overflow: 'hidden',
    background: color.panel,
    $nest: {
      '@media (max-width: 1000px)': { gridTemplateColumns: '280px minmax(0, 1fr)' },
      '@media (max-width: 700px)': { gridTemplateColumns: 'minmax(120px, 36%) minmax(0, 1fr)' }
    }
  })
}
