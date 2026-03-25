'use client'

import { Spot } from '@/lib/types'
import { timeAgo } from '@/lib/spots'

interface LiveFeedBarProps {
  recentSpots: Spot[]
  onSpotClick: (spot: Spot) => void
}

export default function LiveFeedBar({ recentSpots, onSpotClick }: LiveFeedBarProps) {
  const latest = recentSpots.slice(0, 5)

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        right: 16,
        width: 260,
        zIndex: 1000,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Live indicator */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: '#111111',
          color: '#F5C700',
          padding: '6px 12px',
          borderRadius: '8px 8px 0 0',
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            background: '#F5C700',
            borderRadius: '50%',
            animation: 'livePulse 1.2s ease-in-out infinite',
            flexShrink: 0,
          }}
        />
        Live — NYC
        <style>{`
          @keyframes livePulse {
            0%,100% { opacity:1; }
            50% { opacity:0.3; }
          }
        `}</style>
      </div>

      {/* Feed items */}
      <div
        style={{
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(8px)',
          borderRadius: '0 0 8px 8px',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}
      >
        {latest.length === 0 && (
          <div style={{ padding: '14px 14px', fontSize: 12, color: '#888' }}>Scanning for viral spots…</div>
        )}
        {latest.map((spot, i) => (
          <div
            key={spot.id}
            onClick={() => onSpotClick(spot)}
            style={{
              padding: '10px 14px',
              borderBottom: i < latest.length - 1 ? '1px solid #F7F5F0' : 'none',
              cursor: 'pointer',
              transition: 'background 0.15s',
              background: spot.isNew ? 'rgba(245,199,0,0.08)' : 'transparent',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#F7F5F0' }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = spot.isNew ? 'rgba(245,199,0,0.08)' : 'transparent' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
              <span style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {spot.neighborhood}
              </span>
              <span style={{ fontSize: 10, color: '#888' }}>{timeAgo(spot.addedAt)}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#111', lineHeight: 1.3 }}>
              {spot.isNew && <span style={{ color: '#F5C700', marginRight: 4 }}>●</span>}
              {spot.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
