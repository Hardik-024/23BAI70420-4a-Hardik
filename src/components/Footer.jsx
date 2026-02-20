import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-card)',
      borderTop: '1px solid var(--border)',
      padding: '3rem 2rem 2rem',
      marginTop: '4rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--accent)', marginBottom: '0.75rem' }}>NEXUS</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              Redefining mobile technology with the NEXUS X1 series.
            </p>
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>EXPLORE</p>
            {[['/', 'Home'], ['/specs', 'Specifications'], ['/cart', 'Cart'], ['/favorites', 'Favorites']].map(([to, label]) => (
              <div key={to} style={{ marginBottom: '0.4rem' }}>
                <Link to={to} style={{ color: 'var(--text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}>{label}</Link>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>MODELS</p>
            {['NEXUS X1', 'NEXUS X1 Pro', 'NEXUS X1 Ultra', 'NEXUS X1 Fold'].map(m => (
              <div key={m} style={{ marginBottom: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{m}</div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>© 2025 NEXUS TECH. ALL RIGHTS RESERVED.</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>EXPERIMENT 4 — REACT PROJECT</p>
        </div>
      </div>
    </footer>
  )
}
