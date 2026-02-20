import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ThemeToggle from '../components/ThemeToggle'

export default function Favorites() {
  const { state, dispatch } = useApp()
  const { favorites } = state

  // useMemo: derived analytics from favorites
  const favStats = useMemo(() => {
    if (favorites.length === 0) return null
    const prices = favorites.map(f => f.price)
    return {
      total: prices.reduce((a, b) => a + b, 0),
      highest: Math.max(...prices),
      lowest: Math.min(...prices),
      count: favorites.length,
    }
  }, [favorites])

  if (favorites.length === 0) {
    return (
      <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', color: 'var(--border)', marginBottom: '1.5rem' }}>♡</div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', letterSpacing: '0.1em' }}>
          NO FAVORITES YET
        </p>
        <Link to="/" style={{
          background: 'var(--accent)', color: '#0a0a0f',
          padding: '14px 32px', borderRadius: 10,
          fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
          letterSpacing: '0.08em', fontWeight: 600,
        }}>EXPLORE PHONES</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>SAVED PHONES</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>FAVORITES</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <ThemeToggle />
          <button onClick={() => dispatch({ type: 'CLEAR_FAVORITES' })} style={{
            background: 'transparent', border: '1px solid #ff6b6b',
            color: '#ff6b6b', borderRadius: 8, padding: '8px 16px',
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', cursor: 'pointer',
          }}>CLEAR ALL</button>
        </div>
      </div>

      {/* Stats */}
      {favStats && (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
          gap: '1px', background: 'var(--border)', borderRadius: 16,
          overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '2.5rem',
        }}>
          {[
            ['SAVED', favStats.count],
            ['COMBINED', `₹${favStats.total.toLocaleString('en-IN')}`],
            ['HIGHEST', `₹${favStats.highest.toLocaleString('en-IN')}`],
            ['LOWEST', `₹${favStats.lowest.toLocaleString('en-IN')}`],
          ].map(([label, val]) => (
            <div key={label} style={{ background: 'var(--bg-card)', padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--accent)' }}>{val}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.12em', marginTop: '0.25rem' }}>{label}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {favorites.map(phone => (
          <div key={phone.id} style={{
            background: 'var(--bg-card)',
            border: `1px solid ${phone.color}44`,
            borderRadius: 20, padding: '1.5rem',
            boxShadow: `0 10px 40px ${phone.color}10`,
          }}>
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{
                width: 60, height: 100, flexShrink: 0,
                background: phone.gradient,
                borderRadius: 14,
                border: `2px solid ${phone.color}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: phone.color }}>NEXUS</div>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text)' }}>{phone.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>{phone.tagline}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: phone.color }}>₹{phone.price.toLocaleString('en-IN')}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: phone })} style={{
                flex: 1, background: phone.color, color: '#0a0a0f',
                border: 'none', borderRadius: 8, padding: '10px',
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', cursor: 'pointer',
                fontWeight: 600,
              }}>
                {state.cart.find(c => c.id === phone.id) ? '✓ IN CART' : 'ADD TO CART'}
              </button>
              <button onClick={() => dispatch({ type: 'REMOVE_FAVORITE', payload: phone.id })} style={{
                background: 'transparent', border: '1px solid #ff6b6b44',
                borderRadius: 8, padding: '10px 14px',
                color: '#ff6b6b', fontSize: '1rem', cursor: 'pointer',
              }}>♥</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
