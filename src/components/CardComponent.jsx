import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function CardComponent({ phone }) {
  const { state, dispatch } = useApp()
  const [hovered, setHovered] = useState(false)

  const isFav = state.favorites.find(f => f.id === phone.id)
  const inCart = state.cart.find(c => c.id === phone.id)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--bg-card2)' : 'var(--bg-card)',
        border: `1px solid ${hovered ? phone.color + '55' : 'var(--border)'}`,
        borderRadius: 20,
        padding: '2rem',
        transition: 'all 0.3s ease',
        transform: hovered ? 'translateY(-6px)' : 'none',
        boxShadow: hovered ? `0 20px 60px ${phone.color}18` : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Badge */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        background: phone.color,
        color: '#0a0a0f',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        letterSpacing: '0.1em',
        padding: '3px 10px',
        borderRadius: 4,
        fontWeight: 600,
      }}>{phone.badge}</div>

      {/* Phone visual */}
      <div style={{
        height: 220,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
      }}>
        <div style={{
          width: 100,
          height: 190,
          background: phone.gradient,
          borderRadius: phone.id === 4 ? '16px 16px 16px 16px' : 20,
          border: `2px solid ${phone.color}44`,
          position: 'relative',
          boxShadow: `0 0 40px ${phone.color}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.3s',
          transform: hovered ? 'rotate(-3deg) scale(1.05)' : 'none',
        }}>
          <div style={{
            width: 70, height: 130,
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              color: phone.color,
              textAlign: 'center',
              letterSpacing: '0.1em',
            }}>NEXUS</div>
          </div>
          {/* camera bump */}
          <div style={{
            position: 'absolute', top: 12, right: -4,
            width: 10, height: 40,
            background: phone.gradient,
            borderRadius: '0 6px 6px 0',
            border: `1px solid ${phone.color}33`,
          }} />
        </div>
      </div>

      <div style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', letterSpacing: '0.05em', color: 'var(--text)' }}>
          {phone.name}
        </h2>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>{phone.tagline}</p>

      {/* key specs preview */}
      <div style={{ marginBottom: '1.25rem' }}>
        {[
          ['Display', phone.specs.display.split(',')[0]],
          ['Chip', phone.specs.processor.split(',')[0]],
          ['Camera', phone.specs.camera.split('+')[0].trim() + ' Main'],
          ['Battery', phone.specs.battery.split(',')[0]],
        ].map(([label, val]) => (
          <div key={label} style={{
            display: 'flex', justifyContent: 'space-between',
            padding: '6px 0',
            borderBottom: '1px solid var(--border)',
            fontSize: '0.8rem',
          }}>
            <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{label}</span>
            <span style={{ color: 'var(--text)', fontWeight: 500, textAlign: 'right', maxWidth: '60%' }}>{val}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>STARTING AT</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: phone.color }}>
            ₹{phone.price.toLocaleString('en-IN')}
          </div>
        </div>
        <button
          onClick={() => dispatch({ type: isFav ? 'REMOVE_FAVORITE' : 'ADD_FAVORITE', payload: isFav ? phone.id : phone })}
          style={{
            background: isFav ? phone.color : 'transparent',
            border: `1px solid ${phone.color}`,
            borderRadius: 8, padding: '8px 14px',
            color: isFav ? '#0a0a0f' : phone.color,
            fontSize: '1rem',
            transition: 'all 0.2s',
          }}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? '♥' : '♡'}
        </button>
      </div>

      <button
        onClick={() => dispatch({ type: 'ADD_TO_CART', payload: phone })}
        style={{
          width: '100%',
          background: inCart ? 'var(--bg-card2)' : phone.color,
          color: inCart ? phone.color : '#0a0a0f',
          border: inCart ? `1px solid ${phone.color}` : 'none',
          borderRadius: 10,
          padding: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          letterSpacing: '0.1em',
          fontWeight: 600,
          transition: 'all 0.2s',
        }}
      >
        {inCart ? '✓ IN CART' : 'ADD TO CART'}
      </button>
    </div>
  )
}
