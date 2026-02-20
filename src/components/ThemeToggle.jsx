import React from 'react'
import { useApp } from '../context/AppContext'

export default function ThemeToggle() {
  const { state, dispatch } = useApp()
  return (
    <div
      onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        background: 'var(--bg-card2)', border: '1px solid var(--border)',
        borderRadius: 30, padding: '8px 16px', cursor: 'pointer',
        fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
        color: 'var(--text-muted)', letterSpacing: '0.1em',
        transition: 'all 0.2s',
      }}
    >
      <span style={{ fontSize: '1rem' }}>{state.theme === 'dark' ? '☀️' : '🌙'}</span>
      <span>{state.theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}</span>
    </div>
  )
}
