import React from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section style={{
      minHeight: '90vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '4rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* background grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(224,255,79,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(224,255,79,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(224,255,79,0.06) 0%, transparent 70%)',
        zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
          letterSpacing: '0.2em', color: 'var(--accent)',
          marginBottom: '1.5rem',
          animation: 'fadeUp 0.4s ease both',
        }}>INTRODUCING THE NEXUS X1 SERIES</div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          lineHeight: 0.9,
          letterSpacing: '-0.02em',
          color: 'var(--text)',
          marginBottom: '1.5rem',
          animation: 'fadeUp 0.5s ease 0.1s both',
        }}>
          THE NEXT<br/>
          <span style={{ color: 'var(--accent)' }}>DIMENSION</span>
        </h1>

        <p style={{
          fontSize: '1.1rem',
          color: 'var(--text-muted)',
          maxWidth: 520,
          lineHeight: 1.7,
          marginBottom: '2.5rem',
          animation: 'fadeUp 0.5s ease 0.2s both',
        }}>
          Four groundbreaking models. One revolutionary vision.
          Experience performance that defies expectation.
        </p>

        <div style={{
          display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap',
          animation: 'fadeUp 0.5s ease 0.3s both',
        }}>
          <a href="#models" style={{
            background: 'var(--accent)',
            color: '#0a0a0f',
            padding: '14px 32px',
            borderRadius: 8,
            fontWeight: 600,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            transition: 'all 0.2s',
          }}>EXPLORE MODELS</a>
          <Link to="/specs" style={{
            background: 'transparent',
            color: 'var(--text)',
            padding: '14px 32px',
            borderRadius: 8,
            fontWeight: 600,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            border: '1px solid var(--border)',
            transition: 'all 0.2s',
          }}>VIEW SPECS</Link>
        </div>
      </div>
    </section>
  )
}
