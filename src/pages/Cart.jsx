import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Cart() {
  const { state, dispatch } = useApp()
  const { cart } = state

  // useMemo: compute total, savings, item count
  const cartSummary = useMemo(() => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)
    const avgPrice = cart.length > 0 ? Math.round(total / itemCount) : 0
    const mostExpensive = cart.length > 0 ? cart.reduce((a, b) => a.price > b.price ? a : b) : null
    return { total, itemCount, avgPrice, mostExpensive }
  }, [cart])

  if (cart.length === 0) {
    return (
      <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', color: 'var(--border)', marginBottom: '1.5rem' }}>EMPTY</div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Your cart is empty. Explore our models and add something.</p>
        <Link to="/" style={{
          background: 'var(--accent)', color: '#0a0a0f',
          padding: '14px 32px', borderRadius: 10,
          fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
          letterSpacing: '0.08em', fontWeight: 600,
        }}>BROWSE PHONES</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>SHOPPING CART</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>YOUR ORDER</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>

        {/* Cart items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.map(item => (
            <div key={item.id} style={{
              background: 'var(--bg-card)',
              border: `1px solid ${item.color}33`,
              borderRadius: 16,
              padding: '1.5rem',
              display: 'flex',
              gap: '1.5rem',
              alignItems: 'center',
            }}>
              {/* Phone mini visual */}
              <div style={{
                width: 60, height: 100, flexShrink: 0,
                background: item.gradient,
                borderRadius: 12,
                border: `2px solid ${item.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 20px ${item.color}15`,
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: item.color }}>NEXUS</div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.25rem' }}>{item.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{item.tagline}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: item.color }}>
                  ₹{item.price.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Qty controls */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-card2)', borderRadius: 8, padding: '4px' }}>
                  <button onClick={() => item.qty === 1 ? dispatch({ type: 'REMOVE_FROM_CART', payload: item.id }) : dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty - 1 } })} style={{
                    width: 30, height: 30, background: 'var(--bg)', border: 'none', borderRadius: 6,
                    color: 'var(--text)', fontSize: '1.1rem', cursor: 'pointer',
                  }}>−</button>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--text)', minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty + 1 } })} style={{
                    width: 30, height: 30, background: item.color, border: 'none', borderRadius: 6,
                    color: '#0a0a0f', fontSize: '1.1rem', cursor: 'pointer',
                  }}>+</button>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  ₹{(item.price * item.qty).toLocaleString('en-IN')}
                </div>
                <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })} style={{
                  background: 'transparent', border: 'none', color: '#ff6b6b',
                  fontFamily: 'var(--font-mono)', fontSize: '0.65rem', cursor: 'pointer', letterSpacing: '0.05em',
                }}>REMOVE</button>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          padding: '2rem',
          position: 'sticky',
          top: 80,
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>SUMMARY</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {[
              ['ITEMS', cartSummary.itemCount],
              ['MODELS', cart.length],
              ['AVG PRICE', `₹${cartSummary.avgPrice.toLocaleString('en-IN')}`],
            ].map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>{label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text)' }}>{val}</span>
              </div>
            ))}
          </div>

          {cartSummary.mostExpensive && (
            <div style={{ background: `${cartSummary.mostExpensive.color}10`, border: `1px solid ${cartSummary.mostExpensive.color}33`, borderRadius: 10, padding: '0.75rem 1rem', marginBottom: '1.5rem', fontSize: '0.8rem' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>PREMIUM PICK</div>
              <div style={{ color: cartSummary.mostExpensive.color }}>{cartSummary.mostExpensive.name}</div>
            </div>
          )}

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>TOTAL</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--accent)' }}>
                ₹{cartSummary.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button style={{
            width: '100%', background: 'var(--accent)', color: '#0a0a0f',
            border: 'none', borderRadius: 12, padding: '16px',
            fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
            letterSpacing: '0.1em', fontWeight: 600, cursor: 'pointer',
            marginBottom: '0.75rem',
          }}>PROCEED TO CHECKOUT</button>

          <button onClick={() => dispatch({ type: 'CLEAR_FAVORITES' })} style={{
            width: '100%', background: 'transparent', color: 'var(--text-muted)',
            border: '1px solid var(--border)', borderRadius: 12, padding: '12px',
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', cursor: 'pointer',
          }}>
            <Link to="/" style={{ color: 'inherit' }}>CONTINUE SHOPPING</Link>
          </button>
        </div>
      </div>
    </div>
  )
}
