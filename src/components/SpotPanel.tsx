'use client'

import { Spot } from '@/lib/types'
import { formatViews, formatSaves } from '@/lib/spots'

const CATEGORY_COLORS: Record<string, string> = {
  'food & drink': '#C1440E',
  'views': '#2E4057',
  'hidden gem': '#6B3FA0',
  'event': '#F5C700',
  'nightlife': '#1A1A2E',
  'shopping': '#888888',
}

interface SpotPanelProps {
  spot: Spot
  onClose: () => void
}

export default function SpotPanel({ spot, onClose }: SpotPanelProps) {
  const catColor = CATEGORY_COLORS[spot.category] ?? '#111111'

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(420px, calc(100vw - 48px))',
        background: '#FFFFFF',
        borderRadius: 16,
        boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
        zIndex: 1000,
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
        animation: 'slideUp 0.25s ease-out',
      }}
    >
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(16px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      {/* Color bar */}
      <div style={{ height: 4, background: spot.isNew ? '#F5C700' : catColor }} />

      <div style={{ padding: '16px 20px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#888',
                }}
              >
                {spot.category}
              </span>
              {spot.isNew && (
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    background: '#F5C700',
                    color: '#111',
                    padding: '2px 6px',
                    borderRadius: 4,
                  }}
                >
                  just found
                </span>
              )}
            </div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#111', lineHeight: 1.2 }}>
              {spot.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              border: 'none',
              background: '#F7F5F0',
              borderRadius: 8,
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: 16,
              color: '#888',
              flexShrink: 0,
              marginLeft: 12,
            }}
          >
            ✕
          </button>
        </div>

        {/* Neighborhood */}
        <div style={{ marginBottom: 12 }}>
          <span style={{ fontSize: 12, color: '#888' }}>📍 {spot.neighborhood}</span>
        </div>

        {/* Description */}
        <p style={{ margin: '0 0 16px', fontSize: 14, color: '#444', lineHeight: 1.5 }}>
          {spot.description}
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
            background: '#F7F5F0',
            borderRadius: 10,
            padding: '12px 16px',
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: '#888', marginBottom: 2 }}>VIEWS</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: '#111' }}>{formatViews(spot.views)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#888', marginBottom: 2 }}>SAVES</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: '#111' }}>{formatSaves(spot.saves)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
