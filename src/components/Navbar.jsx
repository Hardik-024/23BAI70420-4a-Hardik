import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { state, dispatch } = useApp()
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/specs', label: 'Specs' },
    { to: '/cart', label: `Cart (${state.cart.length})` },
    { to: '/favorites', label: `Favorites (${state.favorites.length})` },
  ]

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 1000,
      background: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 2rem',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        <Link to="/" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.8rem',
          letterSpacing: '0.12em',
          color: 'var(--accent)',
        }}>NEXUS</Link>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              letterSpacing: '0.08em',
              color: location.pathname === link.to ? 'var(--accent)' : 'var(--text-muted)',
              transition: 'color 0.2s',
              paddingBottom: 2,
              borderBottom: location.pathname === link.to ? '2px solid var(--accent)' : '2px solid transparent',
            }}>{link.label}</Link>
          ))}

          <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })} style={{
            background: 'var(--bg-card2)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '6px 14px',
            color: 'var(--text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
            transition: 'all 0.2s',
          }}>
            {state.theme === 'dark' ? '☀ LIGHT' : '☾ DARK'}
          </button>
        </div>
      </div>
    </nav>
  )
}
