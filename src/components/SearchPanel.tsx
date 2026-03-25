'use client'

import { useState, useRef, useEffect } from 'react'

interface SearchPanelProps {
  onClose: () => void
}

const CATEGORIES = ['Food & Drink', 'Views', 'Nightlife', 'Hidden Gems', 'Events', 'Shopping']

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1002,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(17,17,17,0.97)',
        backdropFilter: 'blur(12px)',
        animation: 'fadeIn 0.2s ease-out',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Search header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Search input row */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(245,199,0,0.3)',
            borderRadius: 24,
            padding: '9px 16px',
          }}
        >
          {/* Magnifier icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="6.5" cy="6.5" r="4.5" stroke="#F5C700" strokeWidth="1.5" />
            <path d="M10.5 10.5L14 14" stroke="#F5C700" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search spots, neighborhoods…"
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              fontSize: 15,
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              color: '#FFFFFF',
              caretColor: '#F5C700',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: 16, lineHeight: 1, padding: 0 }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Cancel */}
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
            fontSize: 14,
            fontWeight: 500,
            color: '#F5C700',
            padding: '4px 0',
            flexShrink: 0,
          }}
        >
          Cancel
        </button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 16px', animation: 'slideUp 0.25s ease-out' }}>
        {query === '' ? (
          <>
            {/* Browse by category */}
            <p style={{ fontSize: 11, fontWeight: 600, color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
              Browse by category
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12,
                    padding: '14px 16px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 14,
                    fontWeight: 500,
                    color: '#FFFFFF',
                    transition: 'background 0.15s, border-color 0.15s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,199,0,0.1)'
                    ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(245,199,0,0.3)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)'
                    ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p style={{ fontSize: 14, color: '#888', marginTop: 8 }}>
            No results for <span style={{ color: '#FFFFFF' }}>"{query}"</span> yet — spots are coming soon.
          </p>
        )}
      </div>
    </div>
  )
}
