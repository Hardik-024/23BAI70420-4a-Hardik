import React, { useState, useMemo } from 'react'
import { phones } from '../data/phones'
import { useApp } from '../context/AppContext'

export default function Specs() {
  const [selected, setSelected] = useState(null)
  const [compareMode, setCompareMode] = useState(false)
  const { state, dispatch } = useApp()

  const activePhone = selected ?? phones[0]

  // useMemo: spec rows for the selected phone
  const specRows = useMemo(() => {
    if (!activePhone) return []
    return Object.entries(activePhone.specs).map(([key, val]) => ({
      key: key.toUpperCase(),
      val: Array.isArray(val) ? val.join(' / ') : val,
    }))
  }, [activePhone])

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
          FULL SPECIFICATIONS
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '0.75rem' }}>
          DEEP DIVE
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: 500 }}>
          Compare every detail across the NEXUS X1 series. Select a model to explore its full technical specifications.
        </p>
      </div>

      {/* Model selector tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {phones.map(phone => (
          <button key={phone.id} onClick={() => setSelected(phone)} style={{
            background: activePhone.id === phone.id ? phone.color : 'var(--bg-card)',
            color: activePhone.id === phone.id ? '#0a0a0f' : 'var(--text-muted)',
            border: `1px solid ${activePhone.id === phone.id ? phone.color : 'var(--border)'}`,
            borderRadius: 10,
            padding: '10px 20px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            letterSpacing: '0.06em',
            transition: 'all 0.2s',
            cursor: 'pointer',
          }}>{phone.name}</button>
        ))}
      </div>

      {/* Main spec panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>

        {/* Phone card */}
        <div style={{
          background: 'var(--bg-card)',
          border: `1px solid ${activePhone.color}44`,
          borderRadius: 20,
          padding: '2.5rem',
          textAlign: 'center',
          position: 'sticky',
          top: 80,
          boxShadow: `0 20px 60px ${activePhone.color}10`,
        }}>
          {/* Phone visual */}
          <div style={{
            width: 110, height: 200,
            background: activePhone.gradient,
            borderRadius: 22,
            border: `2px solid ${activePhone.color}55`,
            margin: '0 auto 1.5rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 50px ${activePhone.color}22`,
            position: 'relative',
          }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', color: activePhone.color, letterSpacing: '0.1em' }}>NEXUS</div>
            <div style={{
              position: 'absolute', top: 14, right: -5,
              width: 10, height: 50,
              background: activePhone.gradient,
              borderRadius: '0 6px 6px 0',
              border: `1px solid ${activePhone.color}33`,
            }} />
          </div>

          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--text)', letterSpacing: '0.05em' }}>{activePhone.name}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>{activePhone.tagline}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: activePhone.color, marginBottom: '1.5rem' }}>
            ₹{activePhone.price.toLocaleString('en-IN')}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
            <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: activePhone })} style={{
              background: activePhone.color, color: '#0a0a0f',
              border: 'none', borderRadius: 8, padding: '12px',
              fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.08em',
              fontWeight: 600, cursor: 'pointer',
            }}>
              {state.cart.find(c => c.id === activePhone.id) ? '✓ IN CART' : 'ADD TO CART'}
            </button>
            <button onClick={() => dispatch({ type: state.favorites.find(f => f.id === activePhone.id) ? 'REMOVE_FAVORITE' : 'ADD_FAVORITE', payload: state.favorites.find(f => f.id === activePhone.id) ? activePhone.id : activePhone })} style={{
              background: 'transparent', color: activePhone.color,
              border: `1px solid ${activePhone.color}55`, borderRadius: 8, padding: '10px',
              fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.08em',
              cursor: 'pointer',
            }}>
              {state.favorites.find(f => f.id === activePhone.id) ? '♥ FAVORITED' : '♡ FAVORITE'}
            </button>
          </div>

          {/* Color options */}
          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>AVAILABLE COLORS</div>
            {activePhone.specs.colors.map(c => (
              <div key={c} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>• {c}</div>
            ))}
          </div>
        </div>

        {/* Spec table */}
        <div>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '0.05em' }}>FULL SPECS</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', background: `${activePhone.color}15`, border: `1px solid ${activePhone.color}44`, padding: '4px 10px', borderRadius: 6, color: activePhone.color }}>
                {activePhone.badge}
              </div>
            </div>
            {specRows.filter(r => r.key !== 'COLORS').map((row, i) => (
              <div key={row.key} style={{
                display: 'grid', gridTemplateColumns: '180px 1fr',
                padding: '1rem 2rem',
                borderBottom: '1px solid var(--border)',
                background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)',
                gap: '1rem',
                alignItems: 'start',
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', paddingTop: '2px' }}>{row.key}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.5 }}>{row.val}</div>
              </div>
            ))}
          </div>

          {/* Quick compare all 4 */}
          <CompareTable />
        </div>
      </div>
    </div>
  )
}

function CompareTable() {
  const rows = [
    { label: 'Price', key: 'price', format: v => `₹${v.toLocaleString('en-IN')}` },
    { label: 'Display', key: 'display' },
    { label: 'Processor', key: 'processor' },
    { label: 'RAM', key: 'ram' },
    { label: 'Storage', key: 'storage' },
    { label: 'Battery', key: 'battery' },
    { label: 'Camera', key: 'camera' },
    { label: 'Water', key: 'water' },
  ]

  return (
    <div style={{ marginTop: '2rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '0.05em' }}>QUICK COMPARE</h3>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <thead>
            <tr>
              <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', width: 120 }}>SPEC</th>
              {phones.map(phone => (
                <th key={phone.id} style={{ padding: '1rem', textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: '1rem', color: phone.color, letterSpacing: '0.05em' }}>{phone.name.replace('NEXUS ', '')}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)' }}>
                <td style={{ padding: '0.8rem 1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>{row.label.toUpperCase()}</td>
                {phones.map(phone => {
                  const val = row.key === 'price' ? phone.price : phone.specs[row.key]
                  const formatted = row.format ? row.format(val) : (val?.split(',')[0] ?? val)
                  return (
                    <td key={phone.id} style={{ padding: '0.8rem 1rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text)' }}>{formatted}</td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
