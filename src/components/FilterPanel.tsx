'use client'

import { useRef, useEffect } from 'react'
import { Category } from '@/lib/types'

const CATEGORIES: Category[] = ['food & drink', 'views', 'nightlife', 'hidden gem', 'event', 'shopping']

const CATEGORY_LABELS: Record<string, string> = {
  'food & drink': 'Food & Drink',
  'views': 'Views',
  'nightlife': 'Nightlife',
  'hidden gem': 'Hidden Gems',
  'event': 'Events',
  'shopping': 'Shopping',
}

export interface FilterState {
  categories: Category[]
}

interface FilterPanelProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  onClose: () => void
}

export default function FilterPanel({ filters, onChange, onClose }: FilterPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [onClose])

  function toggleCategory(cat: Category) {
    const active = filters.categories.includes(cat)
    onChange({
      categories: active
        ? filters.categories.filter(c => c !== cat)
        : [...filters.categories, cat],
    })
  }

  function clearAll() {
    onChange({ categories: [] })
  }

  const hasFilters = filters.categories.length > 0

  return (
    <div
      ref={panelRef}
      style={{
        position: 'absolute',
        top: 72,
        left: 72,
        zIndex: 1000,
        width: 280,
        background: '#111111',
        border: '1px solid rgba(245,199,0,0.2)',
        borderRadius: 16,
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
        animation: 'filterIn 0.15s ease-out',
      }}
    >
      <style>{`
        @keyframes filterIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF' }}>Filter spots</span>
        {hasFilters && (
          <button
            onClick={clearAll}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 12,
              fontFamily: 'Inter, sans-serif',
              fontWeight: 500,
              color: '#F5C700',
              padding: 0,
            }}
          >
            Clear all
          </button>
        )}
      </div>

      <div style={{ padding: '14px 16px' }}>
        <p style={{ fontSize: 10, fontWeight: 600, color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          Category
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map(cat => {
            const active = filters.categories.includes(cat)
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 20,
                  border: active ? '1px solid #F5C700' : '1px solid rgba(255,255,255,0.15)',
                  background: active ? 'rgba(245,199,0,0.12)' : 'transparent',
                  color: active ? '#F5C700' : 'rgba(255,255,255,0.6)',
                  fontSize: 13,
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
