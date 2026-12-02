import { useEffect } from 'react'
import { classes, style } from 'typestyle'
import { Button } from './Button'
import { color, radius, space } from './theme'
import type { ToastMessage } from './toast'

export type ToastLabels = {
  error: string
  success: string
  close: string
}

type ToastProps = ToastMessage & {
  onClose: (id: string) => void
  labels?: ToastLabels
}

export const Toast = ({ id, message, variant, onClose, labels = { error: 'Error', success: 'Done', close: 'Close' } }: ToastProps) => {
  useEffect(() => {
    const timer = window.setTimeout(() => onClose(id), 6000)
    return () => window.clearTimeout(timer)
  }, [id, onClose])

  return (
    <div className={classes(styles.root, styles[variant])}>
      <div className={styles.content}>
        <div className={classes(styles.title, styles[variant])}>{labels[variant]}</div>
        <div className={styles.message}>{typeof message === 'function' ? message() : message}</div>
      </div>
      <Button variant="ghost" onClick={() => onClose(id)}>
        {labels.close}
      </Button>
    </div>
  )
}

const styles = {
  root: style({
    display: 'flex',
    alignItems: 'flex-start',
    gap: space.sm,
    padding: space.lg,
    border: '1px solid',
    borderRadius: radius.md,
    background: color.surface,
    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.16)',
    pointerEvents: 'auto'
  }),
  content: style({
    flex: 1,
    minWidth: 0
  }),
  title: style({
    marginBottom: space.xs,
    fontWeight: 500
  }),
  message: style({
    color: color.text,
    overflowWrap: 'anywhere'
  }),
  error: style({
    borderColor: color.danger,
    color: color.danger
  }),
  success: style({
    borderColor: color.accent,
    color: color.accent
  })
}
