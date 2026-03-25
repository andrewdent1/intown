'use client'

import dynamic from 'next/dynamic'
import { useState, useRef, useEffect } from 'react'
import SearchPanel from '@/components/SearchPanel'
import FilterPanel, { FilterState } from '@/components/FilterPanel'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

const NAV_ITEMS = [
  { label: 'Add a spot', href: '/add' },
  { label: 'Explore', href: '/' },
  { label: 'Your account', href: '/account' },
]

export default function ExplorePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({ categories: [] })
  const menuRef = useRef<HTMLDivElement>(null)
  const cityRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) {
        setCityOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <main style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Top nav */}
      <nav
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1001,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          background: 'rgba(17,17,17,0.92)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(245,199,0,0.15)',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 1C6.69 1 4 3.69 4 7c0 4.5 6 12 6 12s6-7.5 6-12c0-3.31-2.69-6-6-6z" fill="#F5C700" />
            <circle cx="10" cy="7" r="2.5" fill="#111111" />
          </svg>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 500, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
            intown
          </span>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

          {/* City selector */}
          <div ref={cityRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setCityOpen(o => !o)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(245,199,0,0.12)',
                border: '1px solid rgba(245,199,0,0.3)',
                borderRadius: 20,
                padding: '5px 12px',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 12, color: '#F5C700', fontWeight: 500, fontFamily: 'Inter, sans-serif' }}>New York City</span>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 3.5L5 6.5L8 3.5" stroke="#F5C700" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>

            {cityOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 12px)',
                  right: 0,
                  minWidth: 190,
                  background: '#111111',
                  border: '1px solid rgba(245,199,0,0.2)',
                  borderRadius: 12,
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  animation: 'dropIn 0.15s ease-out',
                }}
              >
                {/* New York City — active */}
                <div
                  onClick={() => setCityOpen(false)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '13px 18px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 14,
                    fontWeight: 500,
                    color: '#F5C700',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                    cursor: 'pointer',
                  }}
                >
                  New York City
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="#F5C700" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Los Angeles — coming soon */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '13px 18px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.3)',
                    borderBottom: '1px solid rgba(255,255,255,0.07)',
                    cursor: 'default',
                  }}
                >
                  Los Angeles
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em' }}>SOON</span>
                </div>

                {/* Chicago — coming soon */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '13px 18px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.3)',
                    cursor: 'default',
                  }}
                >
                  Chicago
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em' }}>SOON</span>
                </div>
              </div>
            )}
          </div>

          {/* Hamburger menu */}
          <div ref={menuRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setMenuOpen(o => !o)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 5,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px 6px',
              }}
              aria-label="Open menu"
            >
              <span style={{ display: 'block', width: 20, height: 2, background: menuOpen ? '#F5C700' : '#FFFFFF', borderRadius: 2, transition: 'background 0.2s' }} />
              <span style={{ display: 'block', width: 20, height: 2, background: menuOpen ? '#F5C700' : '#FFFFFF', borderRadius: 2, transition: 'background 0.2s' }} />
              <span style={{ display: 'block', width: 20, height: 2, background: menuOpen ? '#F5C700' : '#FFFFFF', borderRadius: 2, transition: 'background 0.2s' }} />
            </button>

            {menuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 12px)',
                  right: 0,
                  minWidth: 180,
                  background: '#111111',
                  border: '1px solid rgba(245,199,0,0.2)',
                  borderRadius: 12,
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  animation: 'dropIn 0.15s ease-out',
                }}
              >
                {NAV_ITEMS.map((item, i) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: 'block',
                      padding: '13px 18px',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 14,
                      fontWeight: 500,
                      color: '#FFFFFF',
                      textDecoration: 'none',
                      borderBottom: i < NAV_ITEMS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                      transition: 'background 0.15s, color 0.15s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(245,199,0,0.1)'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = '#F5C700'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = '#FFFFFF'
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

        </div>
      </nav>

      {/* Map */}
      <div style={{ position: 'absolute', inset: 0, paddingTop: 56 }}>
        <MapView />
      </div>

      {/* Search + filter buttons */}
      <div style={{ position: 'absolute', top: 72, left: 16, zIndex: 1000, display: 'flex', gap: 10 }}>
        {/* Search */}
        <button
          onClick={() => setSearchOpen(true)}
          aria-label="Search"
          style={{
            width: 44, height: 44, borderRadius: '50%',
            background: '#111111',
            border: '1px solid rgba(245,199,0,0.3)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="7.5" cy="7.5" r="5" stroke="#F5C700" strokeWidth="1.6" />
            <path d="M11.5 11.5L16 16" stroke="#F5C700" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {/* Filter */}
        <button
          onClick={() => setFilterOpen(o => !o)}
          aria-label="Filter"
          style={{
            width: 44, height: 44, borderRadius: '50%',
            background: filterOpen || filters.categories.length > 0 ? 'rgba(245,199,0,0.12)' : '#111111',
            border: filterOpen || filters.categories.length > 0 ? '1px solid #F5C700' : '1px solid rgba(245,199,0,0.3)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 4h14M5 9h8M8 14h2" stroke="#F5C700" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {(filters.categories.length > 0) && (
            <span style={{
              position: 'absolute', top: 2, right: 2,
              width: 8, height: 8, borderRadius: '50%',
              background: '#F5C700', border: '1.5px solid #111111',
            }} />
          )}
        </button>
      </div>

      {/* Filter panel */}
      {filterOpen && (
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          onClose={() => setFilterOpen(false)}
        />
      )}

      {/* Search panel */}
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
    </main>
  )
}
