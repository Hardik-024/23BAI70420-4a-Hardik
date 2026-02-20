import React, { useMemo, useState } from 'react'
import HeroSection from '../components/HeroSection'
import CardComponent from '../components/CardComponent'
import FilterBar from '../components/FilterBar'
import { phones } from '../data/phones'

export default function Home() {
  const [filter, setFilter] = useState('ALL')
  const [search, setSearch] = useState('')

  // useMemo: filter + search the phones list
  const filteredPhones = useMemo(() => {
    return phones.filter(phone => {
      const matchesFilter =
        filter === 'ALL' ||
        (filter === 'BASE' && phone.name === 'NEXUS X1') ||
        (filter === 'PRO' && phone.name.includes('Pro')) ||
        (filter === 'ULTRA' && phone.name.includes('Ultra')) ||
        (filter === 'FOLD' && phone.name.includes('Fold'))

      const matchesSearch =
        phone.name.toLowerCase().includes(search.toLowerCase()) ||
        phone.tagline.toLowerCase().includes(search.toLowerCase())

      return matchesFilter && matchesSearch
    })
  }, [filter, search])

  return (
    <div>
      <HeroSection />

      <section id="models" style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
              THE LINEUP
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', letterSpacing: '0.02em' }}>
              CHOOSE YOUR NEXUS
            </h2>
          </div>

          <FilterBar
            filter={filter} setFilter={setFilter}
            search={search} setSearch={setSearch}
          />

          {filteredPhones.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              NO MODELS FOUND
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}>
              {filteredPhones.map((phone, i) => (
                <div key={phone.id} style={{ animation: `fadeUp 0.5s ease ${i * 0.1}s both` }}>
                  <CardComponent phone={phone} />
                </div>
              ))}
            </div>
          )}

          {/* Stats bar using useMemo */}
          <ModelStats />
        </div>
      </section>
    </div>
  )
}

function ModelStats() {
  // useMemo: compute price stats
  const stats = useMemo(() => {
    const prices = phones.map(p => p.price)
    return {
      count: phones.length,
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
      avgPrice: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    }
  }, [])

  const items = [
    { label: 'MODELS', value: stats.count },
    { label: 'STARTING', value: `₹${stats.minPrice.toLocaleString('en-IN')}` },
    { label: 'UP TO', value: `₹${stats.maxPrice.toLocaleString('en-IN')}` },
    { label: 'AVG PRICE', value: `₹${stats.avgPrice.toLocaleString('en-IN')}` },
  ]

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '1px', marginTop: '4rem',
      background: 'var(--border)',
      borderRadius: 16, overflow: 'hidden',
      border: '1px solid var(--border)',
    }}>
      {items.map(item => (
        <div key={item.label} style={{
          background: 'var(--bg-card)', padding: '2rem',
          textAlign: 'center',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--accent)' }}>{item.value}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.12em', marginTop: '0.25rem' }}>{item.label}</div>
        </div>
      ))}
    </div>
  )
}
