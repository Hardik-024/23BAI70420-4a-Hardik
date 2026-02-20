import React from 'react'

export default function FilterBar({ filter, setFilter, search, setSearch }) {
  const filters = ['ALL', 'BASE', 'PRO', 'ULTRA', 'FOLD']

  return (
    <div style={{
      display: 'flex', gap: '1rem', alignItems: 'center',
      flexWrap: 'wrap', marginBottom: '2.5rem',
    }}>
      <input
        type="text"
        placeholder="Search models..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: '10px 16px',
          color: 'var(--text)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          outline: 'none',
          minWidth: 180,
        }}
      />
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? 'var(--accent)' : 'var(--bg-card)',
            color: filter === f ? '#0a0a0f' : 'var(--text-muted)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            padding: '8px 16px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            transition: 'all 0.2s',
          }}>{f}</button>
        ))}
      </div>
    </div>
  )
}
